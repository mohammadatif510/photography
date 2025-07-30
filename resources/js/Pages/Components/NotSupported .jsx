import '../../../css/notSupported.css';
import React from 'react';

export default function NotSupported() {
  return (
    <div className="not-supported-container">
      <div className="not-supported-card">
        <h1 className="not-supported-heading">Sorry!</h1>
        <p className="not-supported-text">This website is not supported on mobile devices.</p>
        <p className="not-supported-text">Please use a desktop or laptop to access this site.</p>
      </div>
    </div>
  );
}
