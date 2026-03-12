import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="logo-container">
          <img src="/smiths-logo.png" alt="Smiths Detection" className="logo" />
        </div>
        <div className="header-divider"></div>
        <h1>Tender Management System</h1>
      </div>
      <div className="user-info">Admin</div>
    </header>
  );
}

export default Header;
