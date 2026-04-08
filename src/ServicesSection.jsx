// ServicesSection.jsx
import React from 'react';
import './ServicesSection.css';

export default function ServicesSection() {
  const services = [
    {
      number: '01',
      title: 'Solar panels for home',
      icon: 'fas fa-solar-panel'
    },
    {
      number: '02',
      title: 'Solar panels for industry',
      icon: 'fas fa-solar-panel'
    },
    {
      number: '03',
      title: 'Solar panels for chargers',
      icon: 'fas fa-car'
    },
    {
      number: '04',
      title: 'Wind power generator',
      icon: 'fas fa-fan'
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        
        <div className="services-row">
        
          <div className="services-content">
            <div className="services-header">
              <h2 className="services-heading">Trusted service, for your various needs</h2>
              <button className="services-btn">Get in touch</button>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <div key={index} className="service-card">
                  <div className="service-icon">
                    <i className={service.icon}></i>
                  </div>
                  <div className="service-number">{service.number}</div>
                  <h3 className="service-title">{service.title}</h3>
                  <button className="service-details-btn">View Details →</button>
                </div>
              ))}
            </div>
          </div>

          
          <div className="services-image">
            <img 
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop" 
              alt="Solar panels and wind turbines"
              className="service-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}