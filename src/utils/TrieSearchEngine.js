class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEndOfWord = false;
    this.fullWord = '';
    this.frequency = 0;
  }
}
class TrieSearchEngine {
  constructor(databaseId = null, skipDefaultData = false) {
    this.root = new TrieNode();
    this.database = [];
    this.databaseId = databaseId;
    if (!skipDefaultData) {
      this.initializeDatabase();
    }
    if (databaseId) {
      this.loadPersistedData();
    }
    this.buildTrie();
  }
  initializeDatabase() {
    this.database = [
      'artificial intelligence',
      'machine learning',
      'deep learning',
      'neural networks',
      'data structures',
      'algorithms',
      'programming',
      'software engineering',
      'web development',
      'mobile app development',
      'database management',
      'cloud computing',
      'cybersecurity',
      'blockchain technology',
      'quantum computing',
      'javascript',
      'python programming',
      'java development',
      'c++ programming',
      'react framework',
      'node.js',
      'angular framework',
      'vue.js',
      'typescript',
      'golang',
      'rust programming',
      'swift development',
      'kotlin',
      'php development',
      'express.js',
      'next.js',
      'nuxt.js',
      'svelte',
      'django',
      'flask',
      'spring boot',
      'laravel',
      'ruby on rails',
      'docker',
      'kubernetes',
      'jenkins',
      'git version control',
      'mongodb',
      'postgresql',
      'mysql',
      'redis',
      'google',
      'microsoft',
      'apple',
      'amazon',
      'facebook',
      'netflix',
      'tesla',
      'spacex',
      'nvidia',
      'intel',
      'adobe',
      'salesforce',
      'oracle',
      'ibm',
      'spotify',
      'climate change',
      'renewable energy',
      'electric vehicles',
      'space exploration',
      'virtual reality',
      'augmented reality',
      'internet of things',
      '5g technology',
      'edge computing',
      'microservices',
      'devops',
      'agile methodology',
      'computer science',
      'software development',
      'data science',
      'information technology',
      'digital marketing',
      'user experience design',
      'product management',
      'project management',
      'full stack developer',
      'frontend developer',
      'backend developer',
      'mobile developer',
      'game development',
      'cybersecurity analyst',
      'data analyst',
      'machine learning engineer',
      'chatgpt',
      'openai',
      'generative ai',
      'large language models',
      'computer vision',
      'natural language processing',
      'robotics',
      'autonomous vehicles',
      'fintech',
      'cryptocurrency',
      'nft',
      'metaverse',
      'web3',
      'defi',
      'smart contracts'
    ];
  }
  buildTrie() {
    this.database.forEach(entry => {
      this.insertWord(entry);
    });
  }
  insertWord(word) {
    let current = this.root;
    const lowercaseWord = word.toLowerCase();
    for (const char of lowercaseWord) {
      if (!current.children.has(char)) {
        current.children.set(char, new TrieNode());
      }
      current = current.children.get(char);
    }
    current.isEndOfWord = true;
    current.fullWord = word;
    current.frequency++;
  }
  searchSuggestions(prefix, maxSuggestions = 10) {
    if (!prefix) {
      return [];
    }
    const lowerPrefix = prefix.toLowerCase();
    let current = this.root;
    for (const char of lowerPrefix) {
      if (!current.children.has(char)) {
        return [];
      }
      current = current.children.get(char);
    }
    const suggestions = [];
    this.collectWords(current, suggestions);
    suggestions.sort((a, b) => b.frequency - a.frequency);
    return suggestions.slice(0, maxSuggestions).map(item => item.word);
  }
  collectWords(node, words) {
    if (node.isEndOfWord) {
      words.push({ frequency: node.frequency, word: node.fullWord });
    }
    for (const [char, childNode] of node.children) {
      this.collectWords(childNode, words);
    }
  }
  exactSearch(query) {
    const lowerQuery = query.toLowerCase();
    let current = this.root;
    for (const char of lowerQuery) {
      if (!current.children.has(char)) {
        return false;
      }
      current = current.children.get(char);
    }
    return current.isEndOfWord;
  }
  fuzzySearch(query, maxDistance = 2) {
    const results = [];
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return [];
    this.database.forEach(entry => {
      const lowerEntry = entry.toLowerCase();
      if (lowerEntry.includes(lowerQuery)) {
        results.push({ word: entry, distance: 0, type: 'substring' });
        return;
      }
      const words = lowerEntry.split(' ');
      for (let word of words) {
        if (word.startsWith(lowerQuery) || lowerQuery.startsWith(word)) {
          results.push({ word: entry, distance: 0.5, type: 'word_boundary' });
          return;
        }
      }
      const distance = this.levenshteinDistance(lowerQuery, lowerEntry);
      if (distance <= maxDistance) {
        results.push({ word: entry, distance, type: 'levenshtein' });
      }
      for (let word of words) {
        const wordDistance = this.levenshteinDistance(lowerQuery, word);
        if (wordDistance <= Math.min(maxDistance, Math.floor(lowerQuery.length / 2))) {
          results.push({ word: entry, distance: wordDistance + 0.1, type: 'word_match' });
          break;
        }
      }
    });
    const uniqueResults = Array.from(
      new Map(results.map(item => [item.word, item])).values()
    );
    return uniqueResults
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 10)
      .map(item => item.word);
  }
  levenshteinDistance(s1, s2) {
    const m = s1.length;
    const n = s2.length;
    const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (s1[i - 1] === s2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
    }
    return dp[m][n];
  }
  getStats() {
    return {
      totalEntries: this.database.length,
      trieNodes: this.countNodes(this.root),
      memoryEfficient: true,
      searchComplexity: 'O(L) where L = query length'
    };
  }
  addEntry(entry) {
    const trimmedEntry = entry.trim().toLowerCase();
    const exists = this.database.some(item => 
      item.toLowerCase() === trimmedEntry
    );
    if (!exists && trimmedEntry.length > 0) {
      this.database.push(entry.trim());
      this.insertWord(entry.trim());
      this.savePersistedData();
      return true;
    }
    return false;
  }
  removeEntry(entry) {
    const index = this.database.findIndex(item => 
      item.toLowerCase() === entry.toLowerCase()
    );
    if (index > -1) {
      this.database.splice(index, 1);
      this.root = new TrieNode();
      this.buildTrie();
      this.savePersistedData();
      return true;
    }
    return false;
  }
  getAllEntries() {
    return [...this.database].sort();
  }
  countNodes(node) {
    if (!node) return 0;
    let count = 1;
    for (const [char, childNode] of node.children) {
      count += this.countNodes(childNode);
    }
    return count;
  }
  loadPersistedData() {
    if (!this.databaseId) return;
    try {
      const storageKey = `searchEngine_db_${this.databaseId}`;
      const persistedData = localStorage.getItem(storageKey);
      if (persistedData) {
        const data = JSON.parse(persistedData);
        this.database = data.entries || [];
      } else if (this.databaseId === 'default') {
        this.initializeDatabase();
      }
    } catch (error) {
      console.error('Error loading persisted data:', error);
      if (this.databaseId === 'default') {
        this.initializeDatabase();
      }
    }
  }
  savePersistedData() {
    if (!this.databaseId) return;
    try {
      const storageKey = `searchEngine_db_${this.databaseId}`;
      const dataToSave = {
        entries: this.database,
        lastModified: new Date().toISOString()
      };
      localStorage.setItem(storageKey, JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Error saving persisted data:', error);
    }
  }
  clearDatabaseData() {
    if (!this.databaseId) return;
    try {
      const storageKey = `searchEngine_db_${this.databaseId}`;
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.error('Error clearing database data:', error);
    }
  }
}
export default TrieSearchEngine;

