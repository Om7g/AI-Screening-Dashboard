const XLSX = require('xlsx');

async function exportToExcel(items) {
  const wsData = [['Name','Email','Location','YearsExperience','Skills','Education','Score']];
  items.forEach(it => {
    wsData.push([
      it.name || '', it.email || '', it.location || '', it.yearsExperience || 0,
      (it.skills || []).join('; '), it.education || '', it.score || 0
    ]);
  });
  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Shortlist');
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  return buf;
}

module.exports = { exportToExcel };
