---
inclusion: auto
---

# Technology Stack

## Architecture

Full-stack JavaScript application with client-server architecture:
- Frontend: React SPA (Single Page Application)
- Backend: Node.js + Express REST API
- Database: SQLite
- Cloud Services: AWS S3 (storage), AWS Bedrock (AI/ML)

## Frontend Stack

- React 18.2.0
- Create React App (react-scripts 5.0.1)
- Axios for HTTP requests
- CSS for styling (component-level CSS files)
- Proxy configuration to backend (localhost:5000)

## Backend Stack

- Node.js with Express 4.18.2
- Multer + multer-s3 for file uploads
- AWS SDK v3 (@aws-sdk/client-s3, @aws-sdk/client-bedrock-runtime)
- SQLite3 for database
- CORS enabled for cross-origin requests
- dotenv for environment configuration

## AWS Integration

- S3 bucket: `hackday-opportunity-pack`
- Bedrock model: `anthropic.claude-3-sonnet-20240229-v1:0`
- Region: us-west-2 (default)
- Authentication: AWS credential chain (env vars, credentials file, IAM role)

## Common Commands

### Development

```bash
# Install dependencies
cd server && npm install
cd client && npm install

# Start backend (port 5000)
cd server && npm start

# Start backend with auto-reload
cd server && npm run dev

# Start frontend (port 3000)
cd client && npm start

# Build frontend for production
cd client && npm run build
```

### Environment Setup

Configure AWS credentials in `server/.env`:
```
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_SESSION_TOKEN=your_token (optional)
```

## Database

- SQLite database file: `server/tenders.db`
- Auto-created on first run
- Two main tables: `tenders`, `sales_forms`
- No migrations system - schema defined in `database.js`
