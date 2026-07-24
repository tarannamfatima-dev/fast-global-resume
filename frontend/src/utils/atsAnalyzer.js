// ATS Keyword Analysis
export const analyzeATS = (resumeData, jobDescription) => {
  if (!jobDescription) return null;

  const keywords = extractKeywords(jobDescription);
  const matched = findMatchedKeywords(resumeData, keywords);
  const score = calculateATSScore(matched, keywords);
  
  return {
    score,
    matchedKeywords: matched,
    missingKeywords: keywords.filter(k => !matched.includes(k)),
    suggestions: generateSuggestions(matched, keywords),
  };
};

const extractKeywords = (text) => {
  const stopWords = ['a', 'an', 'the', 'and', 'or', 'but', 'for', 'nor', 'with', 'without'];
  const words = text.toLowerCase().split(/\s+/, 100);
  return words
    .filter(w => w.length > 3 && !stopWords.includes(w))
    .slice(0, 50);
};

const findMatchedKeywords = (resume, keywords) => {
  const resumeText = JSON.stringify(resume).toLowerCase();
  return keywords.filter(k => resumeText.includes(k));
};

const calculateATSScore = (matched, total) => {
  if (!total.length) return 0;
  return Math.round((matched.length / total.length) * 100);
};

const generateSuggestions = (matched, keywords) => {
  const missing = keywords.filter(k => !matched.includes(k));
  return missing.slice(0, 10).map(k => ({
    keyword: k,
    suggestion: `Add the keyword "${k}" to your resume`,
  }));
};