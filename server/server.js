const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { S3Client } = require('@aws-sdk/client-s3');
const multerS3 = require('multer-s3');
require('dotenv').config();
const db = require('./database');
const { analyzeDocument } = require('./documentProcessor');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Configure AWS S3
const s3Client = new S3Client({
  region: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'us-west-2',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sessionToken: process.env.AWS_SESSION_TOKEN
  }
});

const BUCKET_NAME = 'hackday-opportunity-pack';

// Configure multer to upload directly to S3
const upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: BUCKET_NAME,
    metadata: (req, file, cb) => {
      cb(null, { fieldName: file.fieldname });
    },
    key: (req, file, cb) => {
      const fileName = `tenders/${Date.now()}-${file.originalname}`;
      cb(null, fileName);
    }
  })
});

// Upload endpoint
app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  // Save tender to database
  const stmt = db.prepare(`
    INSERT INTO tenders (filename, s3_key, s3_location, file_size, status)
    VALUES (?, ?, ?, ?, ?)
  `);

  stmt.run(
    req.file.originalname,
    req.file.key,
    req.file.location,
    req.file.size,
    'processing',
    async function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      const tenderId = this.lastID;

      // Return immediate response
      res.json({
        tenderId,
        filename: req.file.originalname,
        size: req.file.size,
        uploadDate: new Date().toISOString(),
        s3Location: req.file.location,
        s3Key: req.file.key,
        bucket: BUCKET_NAME,
        status: 'processing',
        summary: 'Tender document uploaded. Processing with AI...'
      });

      // Process document asynchronously
      try {
        const extractedData = await analyzeDocument(BUCKET_NAME, req.file.key);
        
        // Update tender status
        db.run(
          'UPDATE tenders SET status = ? WHERE id = ?',
          ['analyzed', tenderId]
        );

        // Store extracted data for retrieval
        global.extractedDataCache = global.extractedDataCache || {};
        global.extractedDataCache[tenderId] = extractedData;
        
        console.log(`Document ${tenderId} processed successfully`);
      } catch (error) {
        console.error('Error processing document:', error);
        db.run(
          'UPDATE tenders SET status = ? WHERE id = ?',
          ['error', tenderId]
        );
      }
    }
  );

  stmt.finalize();
});

// Create sales form endpoint
app.post('/api/sales-form', (req, res) => {
  const {
    tenderId,
    entryDate,
    formCreatorUser,
    opportunityTitle,
    customerName,
    marketSectorIndustry,
    commercialMarketRegion,
    routeToMarket,
    pwinPercentage,
    sapQuotationPlanningNo,
    thirdPartyPartnerAssessment,
    globalBidSupport,
    rfqTenderRelease,
    proposalDueRo,
    rbDorbDecisionDate,
    tenderSubmission,
    expectedAward,
    deliveryStart,
    opportunityBackground,
    importanceOfOpp,
    commercialStrategy,
    winThemeValueProposition,
    routeToMarketStrategy,
    aftermarketRevenuePotential,
    pricingApproach,
    pricingDiscounts
  } = req.body;

  const stmt = db.prepare(`
    INSERT INTO sales_forms (
      tender_id, entry_date, form_creator_user, opportunity_title,
      customer_name, market_sector_industry, commercial_market_region,
      route_to_market, pwin_percentage, sap_quotation_planning_no,
      third_party_partner_assessment, global_bid_support,
      rfq_tender_release, proposal_due_ro, rb_dorb_decision_date,
      tender_submission, expected_award, delivery_start,
      opportunity_background, importance_of_opp, commercial_strategy,
      win_theme_value_proposition, route_to_market_strategy,
      aftermarket_revenue_potential, pricing_approach, pricing_discounts
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    tenderId, entryDate, formCreatorUser, opportunityTitle,
    customerName, marketSectorIndustry, commercialMarketRegion,
    routeToMarket, pwinPercentage, sapQuotationPlanningNo,
    thirdPartyPartnerAssessment, globalBidSupport,
    rfqTenderRelease, proposalDueRo, rbDorbDecisionDate,
    tenderSubmission, expectedAward, deliveryStart,
    opportunityBackground, importanceOfOpp, commercialStrategy,
    winThemeValueProposition, routeToMarketStrategy,
    aftermarketRevenuePotential, pricingApproach, pricingDiscounts,
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to save sales form' });
      }

      res.json({
        success: true,
        salesFormId: this.lastID,
        message: 'Sales form saved successfully'
      });
    }
  );

  stmt.finalize();
});

// Get sales form by tender ID
app.get('/api/sales-form/:tenderId', (req, res) => {
  const { tenderId } = req.params;

  db.get(
    'SELECT * FROM sales_forms WHERE tender_id = ?',
    [tenderId],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(row || null);
    }
  );
});

// Create programmes form endpoint
app.post('/api/programmes-form', (req, res) => {
  const {
    tenderId,
    entryDate,
    formCreatorUser,
    spoeRequired,
    solutionRequirements,
    productDevelopmentRequirements,
    itVmServerRequirements,
    partnerScope,
    exclusionsFromScope,
    pmo,
    installationTestingCommissioning,
    fatSatSupport
  } = req.body;

  const stmt = db.prepare(`
    INSERT INTO programmes_forms (
      tender_id, entry_date, form_creator_user, spoe_required,
      solution_requirements, product_development_requirements,
      it_vm_server_requirements, partner_scope, exclusions_from_scope,
      pmo, installation_testing_commissioning, fat_sat_support
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    tenderId, entryDate, formCreatorUser, spoeRequired,
    solutionRequirements, productDevelopmentRequirements,
    itVmServerRequirements, partnerScope, exclusionsFromScope,
    pmo, installationTestingCommissioning, fatSatSupport,
    function(err) {
      if (err) {
        console.error('Error saving programmes form:', err);
        return res.status(500).json({ error: 'Failed to save programmes form', details: err.message });
      }

      res.json({
        success: true,
        programmesFormId: this.lastID,
        message: 'Programmes form saved successfully'
      });
    }
  );

  stmt.finalize();
});

// Get programmes form by tender ID
app.get('/api/programmes-form/:tenderId', (req, res) => {
  const { tenderId } = req.params;

  db.get(
    'SELECT * FROM programmes_forms WHERE tender_id = ?',
    [tenderId],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(row || null);
    }
  );
});

// Get all tenders
app.get('/api/tenders', (req, res) => {
  db.all('SELECT * FROM tenders ORDER BY upload_date DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get tenders with form status
app.get('/api/tenders-with-forms', (req, res) => {
  const query = `
    SELECT 
      t.*,
      sf.id as sales_form_id,
      sf.opportunity_title,
      sf.customer_name,
      pf.id as programmes_form_id,
      CASE WHEN sf.id IS NOT NULL THEN 1 ELSE 0 END as has_sales_form,
      CASE WHEN pf.id IS NOT NULL THEN 1 ELSE 0 END as has_programmes_form,
      CASE WHEN sf.id IS NOT NULL OR pf.id IS NOT NULL THEN 1 ELSE 0 END as has_any_form
    FROM tenders t
    LEFT JOIN sales_forms sf ON t.id = sf.tender_id
    LEFT JOIN programmes_forms pf ON t.id = pf.tender_id
    ORDER BY t.upload_date DESC
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get extracted data for a tender
app.get('/api/extracted-data/:tenderId', (req, res) => {
  const { tenderId } = req.params;
  
  global.extractedDataCache = global.extractedDataCache || {};
  const extractedData = global.extractedDataCache[tenderId] || {};
  
  res.json(extractedData);
});

// Get all forms for a tender (sales + programmes)
app.get('/api/tender-forms/:tenderId', (req, res) => {
  const { tenderId } = req.params;
  
  // Get sales form
  db.get('SELECT * FROM sales_forms WHERE tender_id = ?', [tenderId], (err, salesForm) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    // Get programmes form
    db.get('SELECT * FROM programmes_forms WHERE tender_id = ?', [tenderId], (err2, programmesForm) => {
      if (err2) {
        return res.status(500).json({ error: 'Database error' });
      }
      
      res.json({
        salesForm: salesForm || null,
        programmesForm: programmesForm || null
      });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
