import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

function Dashboard({ onTenderSelect }) {
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTenders();
  }, []);

  const fetchTenders = async () => {
    try {
      const response = await axios.get('/api/tenders-with-forms');
      setTenders(response.data);
    } catch (error) {
      console.error('Error fetching tenders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTenderClick = (tender) => {
    if (tender.has_any_form) {
      onTenderSelect(tender);
    } else {
      alert('This tender does not have any completed forms yet. Please complete at least one form first.');
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Tender Dashboard</h1>
      
      {tenders.length === 0 ? (
        <div className="no-data">
          <p>No submitted forms yet. Upload a tender document to get started.</p>
        </div>
      ) : (
        <div className="tender-table-container">
          <table className="tender-table">
            <thead>
              <tr>
                <th>Tender ID</th>
                <th>Opportunity Title</th>
                <th>Customer Name</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Sales Form</th>
                <th>Programmes Form</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tenders.map((tender) => (
                <tr key={tender.id}>
                  <td>{tender.id}</td>
                  <td>{tender.opportunity_title || 'N/A'}</td>
                  <td>{tender.customer_name || 'N/A'}</td>
                  <td>{new Date(tender.upload_date).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge status-${tender.status}`}>
                      {tender.status}
                    </span>
                  </td>
                  <td>
                    <span className={`form-badge ${tender.has_sales_form ? 'completed' : 'pending'}`}>
                      {tender.has_sales_form ? 'Completed' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <span className={`form-badge ${tender.has_programmes_form ? 'completed' : 'pending'}`}>
                      {tender.has_programmes_form ? 'Completed' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    {tender.has_any_form ? (
                      <button 
                        className="btn-view"
                        onClick={() => handleTenderClick(tender)}
                      >
                        View Forms
                      </button>
                    ) : (
                      <button 
                        className="btn-view"
                        disabled
                        title="Complete at least one form first"
                      >
                        No Forms
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
