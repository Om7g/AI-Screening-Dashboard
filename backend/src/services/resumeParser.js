const pdf = require('pdf-parse');

/**
 * Resume parser- extracts text 
 * finds email, name, years of experience, skills
 */

function extractText(buffer) {
  return pdf(buffer)
    .then(data => data.text || '')
    .catch(() => buffer.toString('utf8'));
}

function findEmail(text) {
  const m = text.match(/[\w.-]+@[\w.-]+\.[A-Za-z]{2,}/);
  return m ? m[0] : '';
}

function estimateExperience(text) {
  const m = text.match(/(\d{1,2})\+?\s+years?/i);
  if (m) return Number(m[1]);
  return 0;
}

function extractSkills(text) {
  const skillsSection = text.split(/\n/).slice(0, 400).join('\n'); 
  const skillsMatch = skillsSection.match(/skills[:\s\-]*([\s\S]{1,200})/i);
  if (skillsMatch) {
    const raw = skillsMatch[1].replace(/[\r\n]/g, ', ');
    return raw.split(/[,;|\n]/).map(s => s.trim()).filter(Boolean).slice(0, 30);
  }

  const common = ['python','javascript','java','sql','node','react','aws','docker','kubernetes','excel'];
  const found = [];
  const lower = text.toLowerCase();
  for (const kw of common) if (lower.includes(kw)) found.push(kw);
  return found;
}

exports.parseResumeBuffer = async function(buffer) {
  const rawText = await extractText(buffer);
  const email = findEmail(rawText);
  const yearsExperience = estimateExperience(rawText);
  const skills = extractSkills(rawText);
  const name = rawText.split('\n').find(l => l.trim().length > 2) || '';

  const score = Math.min(100, (skills.length * 8) + Math.min(40, yearsExperience * 4));

  return { rawText, email, yearsExperience, skills, name: name.trim(), score };
};

// Export function
exports.parseResumeBuffer = exports.parseResumeBuffer;
