import React, { useState } from 'react';
import api from '../api/api';

export default function CandidateTable({ items, refresh }) {
  const [selected, setSelected] = useState(new Set());

  const toggle = id => {
    const s = new Set(selected);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelected(s);
  };

  const exportSelected = async () => {
    const ids = Array.from(selected);
    if (!ids.length) return alert('Select at least one');
    const res = await api.post('/candidates/export', { ids }, { responseType: 'arraybuffer' });
    const blob = new Blob([res.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'shortlist.xlsx'; a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h3>Candidates ({items.length})</h3>
      <button onClick={exportSelected}>Export Selected</button>
      <table className="table" style={{marginTop:8}}>
        <thead><tr><th></th><th>Name</th><th>Skills</th><th>Years</th><th>Location</th><th>Score</th></tr></thead>
        <tbody>
          {items.map(it=>(
            <tr key={it._id}>
              <td><input type="checkbox" checked={selected.has(it._id)} onChange={()=>toggle(it._id)} /></td>
              <td>{it.name}</td>
              <td>{(it.skills||[]).slice(0,5).join(', ')}</td>
              <td>{it.yearsExperience}</td>
              <td>{it.location}</td>
              <td>{it.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
