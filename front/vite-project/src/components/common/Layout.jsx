import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './Layout.css';

function Layout({ children, user, onLogout }) {
  return (
    <div className="layout-wrapper">
      {/* Reusable Header */}
      <Header user={user} onLogout={onLogout} />
      
      {/* Main Content Area */}
      <main className="layout-main">
        {children}
      </main>
      
      {/* Reusable Footer */}
      <Footer />
    </div>
  );
}

export default Layout;
