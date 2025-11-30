import React from 'react';

export default function Filters({ filters, setFilters }) {
  return (
    <>
      <div style={{flex:1}}>
        <label>Skills (comma):</label><br/>
        <input value={filters.skills} onChange={e=>setFilters({...filters, skills: e.target.value})} />
      </div>
      <div>
        <label>Min Years Exp:</label><br/>
        <input type="number" value={filters.minExp} onChange={e=>setFilters({...filters, minExp: e.target.value})} />
      </div>
      <div>
        <label>Location:</label><br/>
        <input value={filters.location} onChange={e=>setFilters({...filters, location: e.target.value})} />
      </div>
    </>
  );
}
