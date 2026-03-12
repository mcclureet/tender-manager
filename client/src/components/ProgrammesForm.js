import React, { useState } from 'react';
import './ProgrammesForm.css';

function ProgrammesForm({ tenderId, onSubmit, extractedData }) {
  const [formData, setFormData] = useState({
    entryDate: new Date().toISOString().split('T')[0],
    formCreatorUser: '',
    spoeRequired: '',
    solutionRequirements: '',
    productDevelopmentRequirements: '',
    itVmServerRequirements: '',
    partnerScope: '',
    exclusionsFromScope: '',
    pmo: '',
    installationTestingCommissioning: '',
    fatSatSupport: ''
  });

  // Pre-fill form with extracted data when available
  React.useEffect(() => {
    if (extractedData) {
      setFormData(prev => ({
        ...prev,
        spoeRequired: extractedData.spoeRequired || prev.spoeRequired,
        solutionRequirements: extractedData.solutionRequirements || prev.solutionRequirements,
        productDevelopmentRequirements: extractedData.productDevelopmentRequirements || prev.productDevelopmentRequirements,
        itVmServerRequirements: extractedData.itVmServerRequirements || prev.itVmServerRequirements,
        partnerScope: extractedData.partnerScope || prev.partnerScope,
        exclusionsFromScope: extractedData.exclusionsFromScope || prev.exclusionsFromScope,
        pmo: extractedData.pmo || prev.pmo,
        installationTestingCommissioning: extractedData.installationTestingCommissioning || prev.installationTestingCommissioning,
        fatSatSupport: extractedData.fatSatSupport || prev.fatSatSupport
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
    <div className="programmes-form-container">
      <h2>Opportunity Profile - Programmes Form</h2>
      <form onSubmit={handleSubmit} className="programmes-form">
        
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
        </div>

        <div className="form-section">
          <h3>Requirements</h3>
          
          <div className="form-field full-width">
            <label>SPOE Required</label>
            <textarea
              name="spoeRequired"
              value={formData.spoeRequired}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Solution Requirements</label>
            <textarea
              name="solutionRequirements"
              value={formData.solutionRequirements}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-field full-width">
            <label>Product Development Requirements and Objectives (R&D and Technology) for the proposed equipment/solution</label>
            <textarea
              name="productDevelopmentRequirements"
              value={formData.productDevelopmentRequirements}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-field full-width">
            <label>IT/VM SERVER/iCMORE/NIBRAS/Cyber Security/Open Architecture / Integration/Software Requirements (if any) to be detailed</label>
            <textarea
              name="itVmServerRequirements"
              value={formData.itVmServerRequirements}
              onChange={handleChange}
              rows="4"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Scope & Exclusions</h3>
          
          <div className="form-field full-width">
            <label>Partner Scope</label>
            <textarea
              name="partnerScope"
              value={formData.partnerScope}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Exclusions from Scope and Costing Sheet</label>
            <textarea
              name="exclusionsFromScope"
              value={formData.exclusionsFromScope}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Programme Management</h3>
          
          <div className="form-field full-width">
            <label>PMO</label>
            <textarea
              name="pmo"
              value={formData.pmo}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Installation, Testing & Commissioning effort from Programme Management</label>
            <textarea
              name="installationTestingCommissioning"
              value={formData.installationTestingCommissioning}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-field full-width">
            <label>Factory Acceptance Test (FAT) and SAT Support</label>
            <textarea
              name="fatSatSupport"
              value={formData.fatSatSupport}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Save Programmes Form</button>
        </div>
      </form>
    </div>
  );
}

export default ProgrammesForm;
