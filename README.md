# Tender Upload Application

A React + Node.js application for uploading and analyzing customer tender documents.

## Setup Instructions

### 1. Configure AWS Credentials
Ensure your AWS credentials are configured. The application will use the default AWS credential chain:
- Environment variables (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)
- AWS credentials file (~/.aws/credentials)
- IAM role (if running on EC2)

The S3 bucket used is: `hackday-opportunity-pack`

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd client
npm install
```

## Running the Application

### Start the Backend Server
```bash
cd server
npm start
```
Server runs on http://localhost:5000

### Start the Frontend (in a new terminal)
```bash
cd client
npm start
```
Client runs on http://localhost:3000

## Features

- Header with branding
- Left navigation sidebar
- File upload functionality
- Automatic tender document analysis
- Response form with extracted information
- Footer

## File Structure

- `client/` - React frontend application
- `server/` - Node.js Express backend
- `server/uploads/` - Uploaded files storage (created automatically)
