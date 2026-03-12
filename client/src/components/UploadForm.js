import React, { useState } from 'react';
import './UploadForm.css';

function UploadForm({ onUpload, loading }) {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="upload-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Tender Document:</label>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            accept=".pdf,.doc,.docx"
            disabled={loading}
          />
        </div>
        <button type="submit" disabled={!file || loading}>
          {loading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      </form>
    </div>
  );
}

export default UploadForm;
