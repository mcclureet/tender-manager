---
inclusion: auto
---

# Product Overview

Tender Upload Application - A web-based system for uploading, analyzing, and managing customer tender/RFQ documents using AI-powered extraction.

## Core Functionality

- Upload tender documents (PDFs, text files) to AWS S3
- AI-powered document analysis using AWS Bedrock (Claude 3 Sonnet)
- Automatic extraction of key tender information (dates, customer details, opportunity data)
- Sales opportunity form pre-population with extracted data
- Dashboard for viewing and managing submitted tenders
- SQLite database for persistent storage of tenders and sales forms

## Key Workflows

1. Upload tender document → AI analysis → Pre-filled sales form → Submit
2. View dashboard → Select tender → Review details
3. Manual form completion if AI extraction incomplete

## Business Context

The application streamlines the tender response process by automatically extracting critical information from tender documents, reducing manual data entry and improving accuracy for sales opportunity tracking.
