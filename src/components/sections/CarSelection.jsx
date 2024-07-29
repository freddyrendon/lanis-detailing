import React, { useState, useEffect } from 'react';

const CarSelection = ({ onChange }) => {
  const [year, setYear] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');

  const years = Array.from({ length: new Date().getFullYear() - 1979 }, (_, i) => 1980 + i);
  const makes = ['Toyota', 'Honda', 'Ford', 'Chevrolet']; // Example makes
  const models = {
    Toyota: ['Camry', 'Corolla', 'Prius'],
    Honda: ['Accord', 'Civic', 'Fit'],
    Ford: ['Fiesta', 'Focus', 'Mustang'],
    Chevrolet: ['Impala', 'Malibu', 'Volt']
  };

  useEffect(() => {
    onChange({ year, make, model });
  }, [year, make, model, onChange]);

  return (
    <div className="car-selection">
      <label>Year *</label>
      <select value={year} onChange={(e) => setYear(e.target.value)} required>
        <option value="">Select Year</option>
        {years.map((year) => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>

      <label>Make *</label>
      <select value={make} onChange={(e) => setMake(e.target.value)} required>
        <option value="">Select Make</option>
        {makes.map((make) => (
          <option key={make} value={make}>{make}</option>
        ))}
      </select>

      <label>Model *</label>
      <select value={model} onChange={(e) => setModel(e.target.value)} required disabled={!make}>
        <option value="">Select Model</option>
        {make && models[make].map((model) => (
          <option key={model} value={model}>{model}</option>
        ))}
      </select>
    </div>
  );
};

export default CarSelection;