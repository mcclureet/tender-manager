import React from 'react';
import './Sidebar.css';

function Sidebar({ activeTab, onTabChange }) {
  return (
    <nav className="sidebar">
      <ul>
        <li 
          className={activeTab === 'upload' ? 'active' : ''}
          onClick={() => onTabChange('upload')}
        >
          Upload
        </li>
        <li 
          className={activeTab === 'dashboard' ? 'active' : ''}
          onClick={() => onTabChange('dashboard')}
        >
          Dashboard
        </li>
        <li>Reports</li>
        <li>Settings</li>
      </ul>
    </nav>
  );
}

export default Sidebar;
