import React from 'react';
import './ResponseForm.css';

function ResponseForm({ data }) {
  return (
    <div className="response-form">
      <h2>Analysis Results</h2>
      <div className="result-summary">
        <p><strong>File:</strong> {data.filename}</p>
        <p><strong>Status:</strong> {data.status}</p>
        <p><strong>Summary:</strong> {data.summary}</p>
      </div>
      <div className="result-fields">
        <h3>Extracted Information</h3>
        {data.fields.map((field, index) => (
          <div key={index} className="field-item">
            <label>{field.label}:</label>
            <input type="text" value={field.value} readOnly />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResponseForm;
