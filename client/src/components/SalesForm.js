import React, { useState } from 'react';
import './SalesForm.css';

function SalesForm({ tenderId, onSubmit, extractedData }) {
  const [formData, setFormData] = useState({
    entryDate: new Date().toISOString().split('T')[0],
    formCreatorUser: '',
    opportunityTitle: '',
    customerName: '',
    marketSectorIndustry: '',
    commercialMarketRegion: '',
    routeToMarket: 'Direct',
    pwinPercentage: 50,
    sapQuotationPlanningNo: '',
    thirdPartyPartnerAssessment: '',
    globalBidSupport: '',
    rfqTenderRelease: '',
    proposalDueRo: '',
    rbDorbDecisionDate: '',
    tenderSubmission: '',
    expectedAward: '',
    deliveryStart: '',
    opportunityBackground: '',
    importanceOfOpp: '',
    commercialStrategy: '',
    winThemeValueProposition: '',
    routeToMarketStrategy: '',
    aftermarketRevenuePotential: '',
    pricingApproach: '',
    pricingDiscounts: ''
  });

  // Pre-fill form with extracted data when available
  React.useEffect(() => {
    if (extractedData) {
      setFormData(prev => ({
        ...prev,
        opportunityTitle: extractedData.opportunityTitle || prev.opportunityTitle,
        customerName: extractedData.customerName || prev.customerName,
        marketSectorIndustry: extractedData.marketSectorIndustry || prev.marketSectorIndustry,
        commercialMarketRegion: extractedData.commercialMarketRegion || prev.commercialMarketRegion,
        pwinPercentage: extractedData.pwinPercentage || prev.pwinPercentage,
        rfqTenderRelease: extractedData.rfqTenderRelease || prev.rfqTenderRelease,
        proposalDueRo: extractedData.proposalDueRo || prev.proposalDueRo,
        tenderSubmission: extractedData.tenderSubmission || prev.tenderSubmission,
        expectedAward: extractedData.expectedAward || prev.expectedAward,
        deliveryStart: extractedData.deliveryStart || prev.deliveryStart,
        opportunityBackground: extractedData.opportunityBackground || prev.opportunityBackground,
        pricingApproach: extractedData.pricingApproach || prev.pricingApproach
      }));
    }
  }, [extractedData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, tenderId });
  };

  return (
    <div className="sales-form-container">
      <h2>Opportunity Profile - Sales Form</h2>
      <form onSubmit={handleSubmit} className="sales-form">
        
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-row">
            <div className="form-field">
              <label>Entry Date</label>
              <input
                type="date"
                name="entryDate"
                value={formData.entryDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Form Creator / User</label>
              <input
                type="text"
                name="formCreatorUser"
                value={formData.formCreatorUser}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Opportunity Title *</label>
              <input
                type="text"
                name="opportunityTitle"
                value={formData.opportunityTitle}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Customer Name *</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Market Sector / Industry</label>
              <input
                type="text"
                name="marketSectorIndustry"
                value={formData.marketSectorIndustry}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Commercial Market / Region</label>
              <input
                type="text"
                name="commercialMarketRegion"
                value={formData.commercialMarketRegion}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Route to Market (Direct / Distributor / Agent)</label>
              <select name="routeToMarket" value={formData.routeToMarket} onChange={handleChange}>
                <option>Direct</option>
                <option>Distributor</option>
                <option>Agent</option>
              </select>
            </div>
            <div className="form-field">
              <label>Pwin%</label>
              <input
                type="number"
                name="pwinPercentage"
                value={formData.pwinPercentage}
                onChange={handleChange}
                min="0"
                max="100"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>SAP Quotation/Planning No:</label>
              <input
                type="text"
                name="sapQuotationPlanningNo"
                value={formData.sapQuotationPlanningNo}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>3rd Party Partner Assessment</label>
              <input
                type="text"
                name="thirdPartyPartnerAssessment"
                value={formData.thirdPartyPartnerAssessment}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-field full-width">
            <label>Global Bid Support</label>
            <input
              type="text"
              name="globalBidSupport"
              value={formData.globalBidSupport}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Important Dates</h3>
          <div className="form-row">
            <div className="form-field">
              <label>RFQ / Tender Release</label>
              <input
                type="date"
                name="rfqTenderRelease"
                value={formData.rfqTenderRelease}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Proposal due RO</label>
              <input
                type="date"
                name="proposalDueRo"
                value={formData.proposalDueRo}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>RB / DORB Decision date</label>
              <input
                type="date"
                name="rbDorbDecisionDate"
                value={formData.rbDorbDecisionDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Tender Submission</label>
              <input
                type="date"
                name="tenderSubmission"
                value={formData.tenderSubmission}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Expected Award</label>
              <input
                type="date"
                name="expectedAward"
                value={formData.expectedAward}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Delivery start</label>
              <input
                type="date"
                name="deliveryStart"
                value={formData.deliveryStart}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Opportunity Analysis</h3>
          <div className="form-field full-width">
            <label>Opportunity Background (Requirement for Equipment, background on end user, competition, drivers behind the opportunity)</label>
            <textarea
              name="opportunityBackground"
              value={formData.opportunityBackground}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-field full-width">
            <label>Importance of Opp (Why do we want to win this Opp) - subsequent opp, future pipeline</label>
            <textarea
              name="importanceOfOpp"
              value={formData.importanceOfOpp}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Strategy & Approach</h3>
          <div className="form-field full-width">
            <label>Commercial Strategy</label>
            <textarea
              name="commercialStrategy"
              value={formData.commercialStrategy}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Win Theme and Value Proposition (How we going to Win this opportunity)</label>
            <textarea
              name="winThemeValueProposition"
              value={formData.winThemeValueProposition}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Route to Market Strategy Description and Scope of Responsibility</label>
            <textarea
              name="routeToMarketStrategy"
              value={formData.routeToMarketStrategy}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Aftermarket Revenue Potential in Future Service Contracts (L1, L2 and L3), Spare Parts and Upgrades - Briefly highlight the potential OI and Rev Value expected in the future</label>
            <textarea
              name="aftermarketRevenuePotential"
              value={formData.aftermarketRevenuePotential}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Pricing</h3>
          <div className="form-field full-width">
            <label>Pricing Approach</label>
            <textarea
              name="pricingApproach"
              value={formData.pricingApproach}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Pricing Discounts</label>
            <textarea
              name="pricingDiscounts"
              value={formData.pricingDiscounts}
              onChange={handleChange}
              rows="2"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Save Sales Form</button>
        </div>
      </form>
    </div>
  );
}

export default SalesForm;
