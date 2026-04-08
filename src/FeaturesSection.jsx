// FeaturesSection.jsx
import React from 'react';
import './FeaturesSection.css';

export default function FeaturesSection() {
  const features = [
    {
      title: 'Layered security',
      description: 'With layered security, we ensure the safety of every unit we provide.',
      iconClass: 'fas fa-shield-alt'
    },
    {
      title: 'Quality control of each part',
      description: 'Every unit you send is checked carefully for every detail.',
      iconClass: 'fas fa-check-double'
    },
    {
      title: 'Reliable customer service',
      description: 'Our customer service is available 24 hours a week, with qualified people.',
      iconClass: 'fas fa-headset'
    },
    {
      title: 'Maintenance manual book',
      description: 'We provide a guidebook that can be used to ensure maximum care.',
      iconClass: 'fas fa-book'
    },
    {
      title: 'Delivered safely',
      description: 'Every unit we send arrives safely and quickly, without any obstacles or drama.',
      iconClass: 'fas fa-truck'
    },
    {
      title: 'Based on artificial intelligence',
      description: 'You can control and view each unit from your phone, it’s very easy to use.',
      iconClass: 'fas fa-microchip'
    }
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        <div className="features-flex-6cols">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <i className={feature.iconClass}></i>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}