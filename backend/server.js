import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure directories exist
const ensureDirectories = async () => {
  const dirs = ['uploads', 'data'];
  for (const dir of dirs) {
    const dirPath = path.join(__dirname, dir);
    try {
      await fs.access(dirPath);
    } catch {
      await fs.mkdir(dirPath, { recursive: true });
    }
  }
};

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Database file path
const DB_PATH = path.join(__dirname, 'data', 'customers.json');

// Helper functions for database operations
const readDatabase = async () => {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return { customers: [] };
  }
};

const writeDatabase = async (data) => {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Bookkeeping API is running' });
});

// Get all customers
app.get('/api/customers', async (req, res) => {
  try {
    const db = await readDatabase();
    res.json(db.customers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

// Get single customer
app.get('/api/customers/:id', async (req, res) => {
  try {
    const db = await readDatabase();
    const customer = db.customers.find(c => c.id === req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customer' });
  }
});

// Create new customer
app.post('/api/customers', upload.array('documents', 10), async (req, res) => {
  try {
    const customerData = JSON.parse(req.body.customerData || '{}');

    const customer = {
      id: uuidv4(),
      ...customerData,
      documents: req.files?.map(file => ({
        id: uuidv4(),
        originalName: file.originalname,
        filename: file.filename,
        size: file.size,
        uploadedAt: new Date().toISOString()
      })) || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const db = await readDatabase();
    db.customers.push(customer);
    await writeDatabase(db);

    res.status(201).json(customer);
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({ error: 'Failed to create customer' });
  }
});

// Update customer
app.put('/api/customers/:id', upload.array('documents', 10), async (req, res) => {
  try {
    const customerData = JSON.parse(req.body.customerData || '{}');

    const db = await readDatabase();
    const index = db.customers.findIndex(c => c.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const existingDocuments = db.customers[index].documents || [];
    const newDocuments = req.files?.map(file => ({
      id: uuidv4(),
      originalName: file.originalname,
      filename: file.filename,
      size: file.size,
      uploadedAt: new Date().toISOString()
    })) || [];

    db.customers[index] = {
      ...db.customers[index],
      ...customerData,
      documents: [...existingDocuments, ...newDocuments],
      updatedAt: new Date().toISOString()
    };

    await writeDatabase(db);
    res.json(db.customers[index]);
  } catch (error) {
    console.error('Error updating customer:', error);
    res.status(500).json({ error: 'Failed to update customer' });
  }
});

// Delete customer
app.delete('/api/customers/:id', async (req, res) => {
  try {
    const db = await readDatabase();
    const index = db.customers.findIndex(c => c.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Delete associated files
    const customer = db.customers[index];
    if (customer.documents) {
      for (const doc of customer.documents) {
        try {
          await fs.unlink(path.join(__dirname, 'uploads', doc.filename));
        } catch (error) {
          console.error(`Failed to delete file ${doc.filename}:`, error);
        }
      }
    }

    db.customers.splice(index, 1);
    await writeDatabase(db);

    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete customer' });
  }
});

// Generate report
app.get('/api/reports/summary', async (req, res) => {
  try {
    const db = await readDatabase();

    const summary = {
      totalCustomers: db.customers.length,
      totalDocuments: db.customers.reduce((sum, c) => sum + (c.documents?.length || 0), 0),
      recentCustomers: db.customers
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
      customersByType: db.customers.reduce((acc, c) => {
        const type = c.businessType || 'Unknown';
        acc[type] = (acc[type] || 0) + 1;
        return acc;
      }, {}),
      generatedAt: new Date().toISOString()
    };

    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Download report as JSON
app.get('/api/reports/download', async (req, res) => {
  try {
    const db = await readDatabase();

    const report = {
      generatedAt: new Date().toISOString(),
      totalCustomers: db.customers.length,
      customers: db.customers.map(c => ({
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone,
        businessType: c.businessType,
        businessName: c.businessName,
        documentCount: c.documents?.length || 0,
        createdAt: c.createdAt
      }))
    };

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename=bookkeeping-report-${Date.now()}.json`);
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: 'Failed to download report' });
  }
});

// Initialize and start server
const startServer = async () => {
  await ensureDirectories();
  app.listen(PORT, () => {
    console.log(`🚀 Bookkeeping API server running on http://localhost:${PORT}`);
  });
};

startServer();
