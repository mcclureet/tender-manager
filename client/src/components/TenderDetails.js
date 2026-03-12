import React, { useState } from 'react';
import './TenderDetails.css';

function TenderDetails({ tender, onBack }) {
  const [activeTab, setActiveTab] = useState('sales');

  if (!tender) {
    return null;
  }

  const { salesForm, programmesForm } = tender;

  const formatDate = (date) => {
    return date ? new Date(date).toLocaleDateString() : 'N/A';
  };

  return (
    <div className="tender-details-container">
      <div className="details-header">
        <h2>Tender Details</h2>
        {onBack && (
          <button className="btn-back" onClick={onBack}>
            ← Back to Dashboard
          </button>
        )}
      </div>
      
      {/* Tab Navigation */}
      <div className="details-tabs">
        {salesForm && (
          <button
            className={`details-tab-button ${activeTab === 'sales' ? 'active' : ''}`}
            onClick={() => setActiveTab('sales')}
          >
            Sales Form
          </button>
        )}
        {programmesForm && (
          <button
            className={`details-tab-button ${activeTab === 'programmes' ? 'active' : ''}`}
            onClick={() => setActiveTab('programmes')}
          >
            Programmes Form
          </button>
        )}
      </div>

      {/* Sales Form Details */}
      {activeTab === 'sales' && salesForm && (
        <>
          <div className="details-section">
            <h3>Basic Information</h3>
            <div className="details-grid">
              <div className="detail-item">
                <label>Entry Date:</label>
                <span>{formatDate(salesForm.entry_date)}</span>
              </div>
              <div className="detail-item">
                <label>Form Creator / User:</label>
                <span>{salesForm.form_creator_user || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Opportunity Title:</label>
                <span>{salesForm.opportunity_title || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Customer Name:</label>
                <span>{salesForm.customer_name || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Market Sector / Industry:</label>
                <span>{salesForm.market_sector_industry || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Commercial Market / Region:</label>
                <span>{salesForm.commercial_market_region || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Route to Market:</label>
                <span>{salesForm.route_to_market || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Pwin%:</label>
                <span>{salesForm.pwin_percentage || 'N/A'}%</span>
              </div>
              <div className="detail-item">
                <label>SAP Quotation/Planning No:</label>
                <span>{salesForm.sap_quotation_planning_no || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>3rd Party Partner Assessment:</label>
                <span>{salesForm.third_party_partner_assessment || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Global Bid Support:</label>
                <span>{salesForm.global_bid_support || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h3>Important Dates</h3>
            <div className="details-grid">
              <div className="detail-item">
                <label>RFQ / Tender Release:</label>
                <span>{formatDate(salesForm.rfq_tender_release)}</span>
              </div>
              <div className="detail-item">
                <label>Proposal due RO:</label>
                <span>{formatDate(salesForm.proposal_due_ro)}</span>
              </div>
              <div className="detail-item">
                <label>RB / DORB Decision date:</label>
                <span>{formatDate(salesForm.rb_dorb_decision_date)}</span>
              </div>
              <div className="detail-item">
                <label>Tender Submission:</label>
                <span>{formatDate(salesForm.tender_submission)}</span>
              </div>
              <div className="detail-item">
                <label>Expected Award:</label>
                <span>{formatDate(salesForm.expected_award)}</span>
              </div>
              <div className="detail-item">
                <label>Delivery start:</label>
                <span>{formatDate(salesForm.delivery_start)}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h3>Opportunity Analysis</h3>
            <div className="detail-item-full">
              <label>Opportunity Background:</label>
              <p>{salesForm.opportunity_background || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Importance of Opp:</label>
              <p>{salesForm.importance_of_opp || 'N/A'}</p>
            </div>
          </div>

          <div className="details-section">
            <h3>Strategy & Approach</h3>
            <div className="detail-item-full">
              <label>Commercial Strategy:</label>
              <p>{salesForm.commercial_strategy || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Win Theme and Value Proposition:</label>
              <p>{salesForm.win_theme_value_proposition || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Route to Market Strategy:</label>
              <p>{salesForm.route_to_market_strategy || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Aftermarket Revenue Potential:</label>
              <p>{salesForm.aftermarket_revenue_potential || 'N/A'}</p>
            </div>
          </div>

          <div className="details-section">
            <h3>Pricing</h3>
            <div className="detail-item-full">
              <label>Pricing Approach:</label>
              <p>{salesForm.pricing_approach || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Pricing Discounts:</label>
              <p>{salesForm.pricing_discounts || 'N/A'}</p>
            </div>
          </div>
        </>
      )}

      {/* Programmes Form Details */}
      {activeTab === 'programmes' && programmesForm && (
        <>
          <div className="details-section">
            <h3>Basic Information</h3>
            <div className="details-grid">
              <div className="detail-item">
                <label>Entry Date:</label>
                <span>{formatDate(programmesForm.entry_date)}</span>
              </div>
              <div className="detail-item">
                <label>Form Creator / User:</label>
                <span>{programmesForm.form_creator_user || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h3>Requirements</h3>
            <div className="detail-item-full">
              <label>SPOE Required:</label>
              <p>{programmesForm.spoe_required || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Solution Requirements:</label>
              <p>{programmesForm.solution_requirements || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Product Development Requirements and Objectives:</label>
              <p>{programmesForm.product_development_requirements || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>IT/VM SERVER/iCMORE/NIBRAS/Cyber Security Requirements:</label>
              <p>{programmesForm.it_vm_server_requirements || 'N/A'}</p>
            </div>
          </div>

          <div className="details-section">
            <h3>Scope & Exclusions</h3>
            <div className="detail-item-full">
              <label>Partner Scope:</label>
              <p>{programmesForm.partner_scope || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Exclusions from Scope and Costing Sheet:</label>
              <p>{programmesForm.exclusions_from_scope || 'N/A'}</p>
            </div>
          </div>

          <div className="details-section">
            <h3>Programme Management</h3>
            <div className="detail-item-full">
              <label>PMO:</label>
              <p>{programmesForm.pmo || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Installation, Testing & Commissioning:</label>
              <p>{programmesForm.installation_testing_commissioning || 'N/A'}</p>
            </div>
            <div className="detail-item-full">
              <label>Factory Acceptance Test (FAT) and SAT Support:</label>
              <p>{programmesForm.fat_sat_support || 'N/A'}</p>
            </div>
          </div>
        </>
      )}

      {/* No forms message */}
      {!salesForm && !programmesForm && (
        <div className="no-forms-message">
          <p>No forms have been submitted for this tender yet.</p>
        </div>
      )}
    </div>
  );
}

export default TenderDetails;
