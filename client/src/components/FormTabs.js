import React, { useState } from 'react';
import './FormTabs.css';

function FormTabs({ children, defaultTab = 'sales' }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div className="form-tabs-container">
      <div className="tabs-header">
        <button
          className={`tab-button ${activeTab === 'sales' ? 'active' : ''}`}
          onClick={() => setActiveTab('sales')}
        >
          Sales
        </button>
        <button
          className={`tab-button ${activeTab === 'programmes' ? 'active' : ''}`}
          onClick={() => setActiveTab('programmes')}
        >
          Programmes
        </button>
      </div>
      <div className="tabs-content">
        {React.Children.map(children, child => {
          if (child.props.tabId === activeTab) {
            return child;
          }
          return null;
        })}
      </div>
    </div>
  );
}

export default FormTabs;
