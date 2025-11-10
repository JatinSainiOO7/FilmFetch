// Calculate Levenshtein distance between two strings
function levenshteinDistance(str1, str2) {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = [];

  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1].toLowerCase() === str2[j - 1].toLowerCase() ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[len1][len2];
}

// Calculate similarity score (0-1, where 1 is exact match)
export function calculateSimilarity(str1, str2) {
  const maxLen = Math.max(str1.length, str2.length);
  if (maxLen === 0) return 1;
  
  const distance = levenshteinDistance(str1, str2);
  return 1 - distance / maxLen;
}

// Common movie title corrections
const commonCorrections = {
  'incption': 'inception',
  'inceptin': 'inception',
  'incepton': 'inception',
  'avtar': 'avatar',
  'avatr': 'avatar',
  'titnic': 'titanic',
  'titanik': 'titanic',
  'intersteller': 'interstellar',
  'interstelar': 'interstellar',
  'godfater': 'godfather',
  'gofather': 'godfather',
  'matirx': 'matrix',
  'matrx': 'matrix',
  'shawshank': 'shawshank redemption',
  'shawsank': 'shawshank redemption',
  'pulpfiction': 'pulp fiction',
  'darknight': 'dark knight',
  'darkknight': 'dark knight',
  'forrestgump': 'forrest gump',
  'forrest': 'forrest gump',
  'jurasic': 'jurassic',
  'jurassik': 'jurassic',
  'starwars': 'star wars',
  'starwar': 'star wars',
  'lordoftherings': 'lord of the rings',
  'lotr': 'lord of the rings',
  'harrypotter': 'harry potter',
  'harypotter': 'harry potter',
  'spiderman': 'spider man',
  'spidermen': 'spider man',
  'batman': 'batman',
  'batmen': 'batman',
  'superman': 'superman',
  'supermen': 'superman',
  'ironman': 'iron man',
  'ironmen': 'iron man'
};

// Suggest corrections for misspelled queries
export function suggestCorrection(query) {
  const lowerQuery = query.toLowerCase().trim();
  
  // Check for exact match in corrections
  if (commonCorrections[lowerQuery]) {
    return commonCorrections[lowerQuery];
  }
  
  // Check for partial matches
  for (const [wrong, correct] of Object.entries(commonCorrections)) {
    if (lowerQuery.includes(wrong) || wrong.includes(lowerQuery)) {
      return correct;
    }
  }
  
  // Find closest match using similarity
  let bestMatch = null;
  let bestScore = 0.6; // Minimum similarity threshold
  
  for (const [wrong, correct] of Object.entries(commonCorrections)) {
    const similarity = calculateSimilarity(lowerQuery, wrong);
    if (similarity > bestScore) {
      bestScore = similarity;
      bestMatch = correct;
    }
  }
  
  return bestMatch || query;
}

// Popular movie suggestions for empty or short queries
export const popularMovies = [
  'Inception',
  'The Dark Knight',
  'Interstellar',
  'The Matrix',
  'Avatar',
  'Titanic',
  'The Godfather',
  'Pulp Fiction',
  'Forrest Gump',
  'The Shawshank Redemption',
  'Fight Club',
  'Gladiator',
  'The Lord of the Rings',
  'Star Wars',
  'Jurassic Park',
  'Harry Potter',
  'Spider-Man',
  'Iron Man',
  'The Avengers',
  'Toy Story'
];
