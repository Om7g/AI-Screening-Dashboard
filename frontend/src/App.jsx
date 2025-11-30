import React, { useState, useEffect } from 'react';
import { fetchCandidates } from './api/api';
import UploadForm from './components/UploadForm';
import Filters from './components/Filters';
import CandidateTable from './components/CandidateTable';

export default function App(){
  const [candidates, setCandidates] = useState([]);
  const [filters, setFilters] = useState({});

  const fetchList = async () => {
    try {
      const res = await fetchCandidates(filters);
      setCandidates(res);
    } catch (err) {
      console.error('fetchList error', err);
    }
  };

  useEffect(()=> { fetchList(); }, [filters]);

  return (
    <div>
      <div className="header"><h2>AI Candidate Screening Dashboard</h2></div>
      <div className="container">
        <div className="card"><UploadForm onUploaded={fetchList} /></div>
        <div className="card controls"><Filters filters={filters} setFilters={setFilters} /></div>
        <div className="card"><CandidateTable items={candidates} refresh={fetchList} /></div>
      </div>
    </div>
  );
}