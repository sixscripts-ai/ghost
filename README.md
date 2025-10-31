# Bookkeeping Customer Intake App

A simple and intuitive web application for managing customer intake and bookkeeping information. This app allows you to collect client details, upload important documents, and generate reports for your bookkeeping business.

## Features

- **Customer Intake Form**: Collect comprehensive client information including personal details, business information, and tax identifiers
- **Document Upload**: Upload and manage multiple documents per customer (receipts, tax forms, financial statements, etc.)
- **Customer Dashboard**: View all customers at a glance with search functionality
- **Customer Details**: View detailed information for each customer and their uploaded documents
- **Reports & Analytics**: Generate summary reports with customer statistics and business insights
- **Download Reports**: Export customer data as JSON for further analysis

## Tech Stack

### Frontend
- React 18
- React Router for navigation
- Tailwind CSS for styling
- Vite for fast development and building

### Backend
- Node.js with Express
- Multer for file upload handling
- JSON file-based storage (easily upgradeable to database)
- RESTful API design

## Project Structure

```
bookkeeping-intake-app/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx       # Customer list and overview
│   │   │   ├── IntakeForm.jsx      # New customer intake form
│   │   │   ├── CustomerDetails.jsx # Individual customer view
│   │   │   └── Reports.jsx         # Analytics and reports
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── server.js                   # Express API server
│   ├── data/                       # Customer data storage
│   ├── uploads/                    # Uploaded documents
│   └── package.json
└── package.json                    # Root package file
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd ghost
   ```

2. **Install all dependencies**:
   ```bash
   npm run install:all
   ```

   Or install manually:
   ```bash
   # Install root dependencies
   npm install

   # Install frontend dependencies
   cd frontend
   npm install

   # Install backend dependencies
   cd ../backend
   npm install
   cd ..
   ```

## Running the Application

### Development Mode

Run both frontend and backend concurrently:
```bash
npm run dev
```

Or run them separately:

**Frontend only** (http://localhost:3000):
```bash
npm run dev:frontend
```

**Backend only** (http://localhost:3001):
```bash
npm run dev:backend
```

### Production Build

Build the frontend for production:
```bash
npm run build
```

The built files will be in `frontend/dist/`

## Usage Guide

### Adding a New Customer

1. Navigate to the "New Customer" page from the navigation menu
2. Fill in the customer's personal information (name, email, phone)
3. Add business details (business name, type, tax ID, address)
4. Optionally add notes
5. Upload relevant documents (max 10 files, 10MB each)
6. Click "Create Customer"

### Viewing Customers

1. The Dashboard shows all customers in a table format
2. Use the search bar to filter customers by name, email, or business
3. Click "View Details" to see full customer information

### Managing Documents

1. Navigate to a customer's detail page
2. View all uploaded documents in a table
3. Click "Upload Documents" to add more files
4. Click "Download" to retrieve any document

### Generating Reports

1. Navigate to the "Reports" page
2. View summary statistics and analytics
3. See customers grouped by business type
4. View recent customer activity
5. Click "Download Report" to export data as JSON

### Deleting Customers

1. Navigate to a customer's detail page
2. Click "Delete Customer" button
3. Confirm the deletion (this cannot be undone)
4. All associated documents will also be deleted

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get single customer
- `POST /api/customers` - Create new customer (with file upload)
- `PUT /api/customers/:id` - Update customer (with file upload)
- `DELETE /api/customers/:id` - Delete customer

### Reports
- `GET /api/reports/summary` - Get summary statistics
- `GET /api/reports/download` - Download full report as JSON

### Health Check
- `GET /api/health` - Check API status

## Configuration

### Backend Configuration

The backend server runs on port 3001 by default. To change this, edit `backend/server.js`:

```javascript
const PORT = 3001; // Change to your preferred port
```

### Frontend Configuration

The frontend dev server runs on port 3000 and proxies API requests to the backend. To modify, edit `frontend/vite.config.js`:

```javascript
server: {
  port: 3000,  // Change frontend port
  proxy: {
    '/api': {
      target: 'http://localhost:3001',  // Backend URL
      changeOrigin: true
    }
  }
}
```

## Data Storage

Customer data is stored in `backend/data/customers.json`. Uploaded files are stored in `backend/uploads/`.

### Upgrading to a Database

To upgrade from file-based storage to a database:

1. Choose your database (PostgreSQL, MongoDB, MySQL, etc.)
2. Replace the `readDatabase()` and `writeDatabase()` functions in `backend/server.js`
3. Implement proper database connection and queries
4. Update the data model as needed

## Security Considerations

For production deployment, consider:

- Add authentication and authorization
- Implement HTTPS
- Add file type validation and virus scanning
- Set up proper CORS policies
- Use environment variables for configuration
- Implement rate limiting
- Add input validation and sanitization
- Set up database backups
- Implement proper error logging

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use, change the port numbers in the configuration files.

### File Upload Issues
Ensure the `backend/uploads` directory has proper write permissions.

### Dependencies Issues
Try deleting `node_modules` folders and `package-lock.json` files, then run `npm run install:all` again.

## Future Enhancements

- User authentication and multi-tenancy
- Email notifications
- PDF report generation
- Advanced analytics and charts
- Document preview functionality
- Audit logging
- Data export to CSV/Excel
- Integration with accounting software

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
