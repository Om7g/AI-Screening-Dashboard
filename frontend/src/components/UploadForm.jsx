import React, { useState } from 'react';
import api from '../api/api';

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Choose a file first');
    const fd = new FormData();
    fd.append('resume', file);
    setLoading(true);
    try {
      await api.upload('/upload', fd);
      alert('Uploaded and parsed');
      setFile(null);
      if (onUploaded) onUploaded();
    } catch (e) {
      console.error(e);
      alert('Upload failed');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={onSubmit}>
      <h3>Upload Resume</h3>
      <input type="file" accept=".pdf,.txt,.doc,.docx" onChange={e=>setFile(e.target.files[0])} />
      <div style={{marginTop:8}}>
        <button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload & Parse'}</button>
      </div>
    </form>
  );
}
