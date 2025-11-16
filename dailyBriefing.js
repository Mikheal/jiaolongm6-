#!/usr/bin/env node

const fs = require('fs');

// Read input from stdin
let input = '';
process.stdin.on('data', chunk => {
  input += chunk;
});

process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    if (!Array.isArray(data) || data.length !== 5) {
      console.error('Error: Input must be an array of exactly 5 JSON objects.');
      process.exit(1);
    }

    // Validate each item
    for (const item of data) {
      if (!item.Title || !item.Summary || !item.Type || typeof item.Relevance_Score !== 'number') {
        console.error('Error: Each item must have Title, Summary, Type, and Relevance_Score (number).');
        process.exit(1);
      }
    }

    // Generate Markdown
    let output = 'Good morning! Here is your synthesized Daily Briefing.\n\n';
    data.forEach((item, index) => {
      output += `${index + 1}. **${item.Title}** (Type: ${item.Type} | Score: ${item.Relevance_Score}/10)\n    ${item.Summary}\n\n`;
    });

    console.log(output);
  } catch (error) {
    console.error('Error parsing JSON input:', error.message);
    process.exit(1);
  }
});