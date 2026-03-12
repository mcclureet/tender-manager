---
inclusion: auto
---

# Project Structure

## Root Layout

```
/
├── client/          # React frontend application
├── server/          # Node.js backend API
├── README.md        # Setup and usage documentation
└── *.csv, *.xlsx    # Sample data files
```

## Client Structure

```
client/
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.js     # Tender list view
│   │   ├── Footer.js        # App footer
│   │   ├── Header.js        # App header with branding
│   │   ├── ResponseForm.js  # (unused/legacy)
│   │   ├── SalesForm.js     # Opportunity profile form
│   │   ├── Sidebar.js       # Left navigation
│   │   ├── TenderDetails.js # Tender detail view
│   │   └── UploadForm.js    # File upload component
│   ├── App.js               # Main app component & routing
│   ├── App.css              # Global styles
│   ├── index.js             # React entry point
│   └── index.css            # Base styles
├── package.json
└── package-lock.json
```

## Server Structure

```
server/
├── uploads/                 # File upload directory (auto-created)
├── database.js              # SQLite schema & connection
├── documentProcessor.js     # AWS S3 + Bedrock integration
├── server.js                # Express app & API routes
├── tenders.db               # SQLite database file
├── .env                     # Environment variables (gitignored)
├── .env.example             # Environment template
├── package.json
└── package-lock.json
```

## Component Organization

Each React component follows the pattern:
- `ComponentName.js` - Component logic
- `ComponentName.css` - Component styles

## API Endpoints

Defined in `server/server.js`:
- `POST /api/upload` - Upload tender document
- `POST /api/sales-form` - Save sales form
- `GET /api/sales-form/:tenderId` - Get form by tender ID
- `GET /api/tenders` - List all tenders
- `GET /api/tenders-with-forms` - Tenders with form status
- `GET /api/extracted-data/:tenderId` - Get AI-extracted data

## State Management

- No Redux or external state library
- React useState/useEffect in App.js
- Props passed to child components
- In-memory cache for extracted data (`global.extractedDataCache`)

## Styling Approach

- Component-scoped CSS files
- No CSS preprocessors or CSS-in-JS
- BEM-like naming conventions in some components
- Responsive design with flexbox
