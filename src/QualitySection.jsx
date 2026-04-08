// QualitySection.jsx
import React from 'react';
import './QualitySection.css'; 

export default function QualitySection() {
  const companies = [
    { name: 'TREND' },
    { name: 'Telia Cygate' },
    { name: 'Business headspace' },
    { name: 'Medtronic' }
  ];

  return (
    <section className="quality-section">
      <div className="quality-container">
        <div className="quality-text">
          <h2 className="quality-heading">
            Focusing on quality, we
          </h2>
          <p className="quality-paragraph">
            ensure that every installation we build has strict quality checks. 
            Sustainable solutions for an environmentally friendly and 
            maintain customer trust renewable future.
          </p>
        </div>
        
        <div className="companies-grid">
          {companies.map((company, index) => (
            <div key={index} className="company-card">
              <span className="company-name">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}