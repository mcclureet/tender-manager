const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'tenders.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Tenders table - stores uploaded tender documents
  db.run(`
    CREATE TABLE IF NOT EXISTS tenders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      s3_key TEXT NOT NULL,
      s3_location TEXT,
      upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      file_size INTEGER,
      status TEXT DEFAULT 'pending'
    )
  `);

  // Sales forms table - stores opportunity profile data
  db.run(`
    CREATE TABLE IF NOT EXISTS sales_forms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tender_id INTEGER,
      entry_date DATE,
      form_creator_user TEXT,
      opportunity_title TEXT,
      customer_name TEXT,
      market_sector_industry TEXT,
      commercial_market_region TEXT,
      route_to_market TEXT,
      pwin_percentage INTEGER,
      sap_quotation_planning_no TEXT,
      third_party_partner_assessment TEXT,
      global_bid_support TEXT,
      rfq_tender_release DATE,
      proposal_due_ro DATE,
      rb_dorb_decision_date DATE,
      tender_submission DATE,
      expected_award DATE,
      delivery_start DATE,
      opportunity_background TEXT,
      importance_of_opp TEXT,
      commercial_strategy TEXT,
      win_theme_value_proposition TEXT,
      route_to_market_strategy TEXT,
      aftermarket_revenue_potential TEXT,
      pricing_approach TEXT,
      pricing_discounts TEXT,
      created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tender_id) REFERENCES tenders(id)
    )
  `);

  // Programmes forms table - stores programme-specific data
  db.run(`
    CREATE TABLE IF NOT EXISTS programmes_forms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tender_id INTEGER,
      entry_date DATE,
      form_creator_user TEXT,
      spoe_required TEXT,
      solution_requirements TEXT,
      product_development_requirements TEXT,
      it_vm_server_requirements TEXT,
      partner_scope TEXT,
      exclusions_from_scope TEXT,
      pmo TEXT,
      installation_testing_commissioning TEXT,
      fat_sat_support TEXT,
      created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tender_id) REFERENCES tenders(id)
    )
  `);
});

module.exports = db;
