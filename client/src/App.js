import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import UploadForm from './components/UploadForm';
import SalesForm from './components/SalesForm';
import ProgrammesForm from './components/ProgrammesForm';
import FormTabs from './components/FormTabs';
import Dashboard from './components/Dashboard';
import TenderDetails from './components/TenderDetails';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSalesForm, setShowSalesForm] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [processingStatus, setProcessingStatus] = useState('');
  const [selectedTender, setSelectedTender] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setProcessingStatus('Uploading document...');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('/api/upload', formData);
      setAnalysisResult(response.data);
      setProcessingStatus('Document uploaded. Analyzing with AI...');
      
      // Poll for extracted data
      pollForExtractedData(response.data.tenderId);
    } catch (error) {
      alert('Upload failed: ' + error.message);
      setProcessingStatus('');
    } finally {
      setLoading(false);
    }
  };

  const pollForExtractedData = async (tenderId) => {
    let attempts = 0;
    const maxAttempts = 20; // Poll for up to 40 seconds
    
    const poll = setInterval(async () => {
      attempts++;
      
      try {
        const response = await axios.get(`/api/extracted-data/${tenderId}`);
        
        if (response.data && Object.keys(response.data).length > 0) {
          setExtractedData(response.data);
          setShowSalesForm(true);
          setProcessingStatus('Analysis complete! Form pre-filled with extracted data.');
          clearInterval(poll);
        } else if (attempts >= maxAttempts) {
          setShowSalesForm(true);
          setProcessingStatus('Analysis taking longer than expected. Please fill the form manually.');
          clearInterval(poll);
        }
      } catch (error) {
        console.error('Error polling for data:', error);
      }
    }, 2000); // Poll every 2 seconds
  };

  const handleSalesFormSubmit = async (formData) => {
    try {
      const response = await axios.post('/api/sales-form', formData);
      alert('Sales form saved successfully!');
      console.log('Saved:', response.data);
      
      // Switch to dashboard after successful save
      setActiveTab('dashboard');
    } catch (error) {
      alert('Failed to save sales form: ' + error.message);
    }
  };

  const handleProgrammesFormSubmit = async (formData) => {
    try {
      const response = await axios.post('/api/programmes-form', formData);
      alert('Programmes form saved successfully!');
      console.log('Saved:', response.data);
      
      // Switch to dashboard after successful save
      setActiveTab('dashboard');
    } catch (error) {
      alert('Failed to save programmes form: ' + error.message);
    }
  };

  const handleTenderSelect = async (tender) => {
    try {
      const response = await axios.get(`/api/tender-forms/${tender.id}`);
      setSelectedTender(response.data);
      setShowSalesForm(false);
      setAnalysisResult(null);
      setActiveTab('upload'); // Show in main area
    } catch (error) {
      console.error('Error fetching tender details:', error);
      alert('Failed to load tender details');
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'upload') {
      setSelectedTender(null);
      setShowSalesForm(false);
      setAnalysisResult(null);
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
        <main className="content">
          {activeTab === 'upload' && (
            <>
              <h1>Tender Document Upload</h1>
              
              {!selectedTender && (
                <>
                  <UploadForm onUpload={handleFileUpload} loading={loading} />
                  
                  {analysisResult && (
                    <div className="upload-success">
                      <p>✓ File uploaded successfully: {analysisResult.filename}</p>
                      <p>Tender ID: {analysisResult.tenderId}</p>
                      {processingStatus && <p>📄 {processingStatus}</p>}
                    </div>
                  )}

                  {showSalesForm && analysisResult && (
                    <FormTabs defaultTab="sales">
                      <div tabId="sales">
                        <SalesForm 
                          tenderId={analysisResult.tenderId}
                          onSubmit={handleSalesFormSubmit}
                          extractedData={extractedData}
                        />
                      </div>
                      <div tabId="programmes">
                        <ProgrammesForm 
                          tenderId={analysisResult.tenderId}
                          onSubmit={handleProgrammesFormSubmit}
                          extractedData={extractedData}
                        />
                      </div>
                    </FormTabs>
                  )}
                </>
              )}

              {selectedTender && (
                <TenderDetails 
                  tender={selectedTender} 
                  onBack={() => {
                    setSelectedTender(null);
                    setActiveTab('dashboard');
                  }}
                />
              )}
            </>
          )}

          {activeTab === 'dashboard' && (
            <Dashboard onTenderSelect={handleTenderSelect} />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;
