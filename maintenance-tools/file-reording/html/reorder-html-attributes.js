#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Categorizes and sorts HTML attributes according to priority rules
 * 1. Template tags (matTable, routerLink, etc)
 * 2. IDs (#)
 * 3. Normal attributes (class, style, name, etc)
 * 4. Angular inputs ([property])
 * 5. Two-way binding [(ngModel)]
 * 6. Outputs (click, change, etc)
 */
function categorizeAttribute(attr) {
  const trimmed = attr.trim();
  
  // Two-way binding: [(name)]="..."
  if (/^\[\([a-zA-Z-]+\)\]/.test(trimmed)) {
    return { category: 4, name: trimmed.match(/\[\(([a-zA-Z-]+)\)\]/)[1], attr: trimmed };
  }
  
  // Output: (name)="..."
  if (/^\([a-zA-Z-]+\)/.test(trimmed)) {
    return { category: 5, name: trimmed.match(/\(([a-zA-Z-]+)\)/)[1], attr: trimmed };
  }
  
  // Angular input: [name]="..."
  if (/^\[[a-zA-Z-]+\]/.test(trimmed)) {
    return { category: 3, name: trimmed.match(/\[([a-zA-Z-]+)\]/)[1], attr: trimmed };
  }
  
  // Template reference: #name
  if (/^#[a-zA-Z_][a-zA-Z0-9_-]*/.test(trimmed)) {
    const match = trimmed.match(/^#([a-zA-Z_][a-zA-Z0-9_-]*)/);
    return { category: 1, name: match ? match[1] : trimmed, attr: trimmed };
  }
  
  // Template tag attributes: matTable, routerLink, etc
  if (/^[a-zA-Z*][a-zA-Z0-9-]*\*/.test(trimmed) || /^mat[A-Z]/.test(trimmed) || /^router[A-Z]/.test(trimmed) || /^\*[a-zA-Z]/.test(trimmed)) {
    const match = trimmed.match(/^([a-zA-Z*][a-zA-Z0-9\-]*)/);
    const name = match ? match[1] : trimmed;
    return { category: 0, name: name, attr: trimmed };
  }
  
  // Normal attributes: class, style, name, id, data-*, etc
  const match = trimmed.match(/^([a-zA-Z_:@-][a-zA-Z0-9_:@.-]*)/);
  const name = match ? match[1] : trimmed;
  return { category: 2, name: name, attr: trimmed };
}

function reorderAttributes(attributesStr) {
  if (!attributesStr) return '';
  
  // Split attributes, but be careful with quoted content
  const attributes = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  
  for (let i = 0; i < attributesStr.length; i++) {
    const char = attributesStr[i];
    const nextChar = attributesStr[i + 1];
    
    if ((char === '"' || char === "'") && (i === 0 || attributesStr[i - 1] !== '\\')) {
      if (!inQuotes) {
        inQuotes = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuotes = false;
        quoteChar = '';
      }
      current += char;
    } else if (char === '=' && !inQuotes && current.trim() && current.trim().charAt(0) !== ' ') {
      current += char;
    } else if ((char === ' ' || char === '\n' || char === '\t') && !inQuotes) {
      if (current.trim()) {
        attributes.push(current.trim());
        current = '';
      }
    } else {
      current += char;
    }
  }
  
  if (current.trim()) {
    attributes.push(current.trim());
  }
  
  // Categorize and sort
  const categorized = attributes.map(categorizeAttribute);
  categorized.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category - b.category;
    }
    return a.name.localeCompare(b.name);
  });
  
  return categorized.map(c => c.attr).join('\n            ');
}

function processHtmlTag(match) {
  const tagStart = match[1]; // e.g., "ion-icon" or "div"
  const attributesStr = match[2]; // all attributes as string
  const selfClosing = match[3]; // "/" if self-closing, "" otherwise
  
  const reordered = reorderAttributes(attributesStr);
  
  if (reordered.includes('\n')) {
    return `<${tagStart}\n            ${reordered}\n          ${selfClosing}>`;
  }
  
  if (reordered.length > 0) {
    return `<${tagStart} ${reordered}${selfClosing}>`;
  }
  
  return `<${tagStart}${selfClosing}>`;
}

function reorderHtmlFile(content) {
  // Match opening tags and their attributes
  // Pattern: <tagname ...attributes... > or <tagname ...attributes... />
  const tagPattern = /<([a-zA-Z*][a-zA-Z0-9\-:]*)((?:\s+[^>]*?)?)(\s*\/?)>/g;
  
  return content.replace(tagPattern, (match, tagName, attributes, selfClosing) => {
    if (!attributes.trim()) {
      return match; // No attributes, return as-is
    }
    
    const reordered = reorderAttributes(attributes);
    
    // If reordered attributes contain newlines (multi-line), format accordingly
    if (reordered.includes('\n')) {
      return `<${tagName}\n            ${reordered}\n          ${selfClosing}>`;
    }
    
    if (reordered.length > 0) {
      return `<${tagName} ${reordered}${selfClosing}>`;
    }
    
    return `<${tagName}${selfClosing}>`;
  });
}

function walkDir(dir, callback) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walkDir(filePath, callback);
    } else if (file.endsWith('.html')) {
      callback(filePath);
    }
  });
}

function main() {
  const projectRoot = path.join(__dirname, '..');
  const srcDir = path.join(projectRoot, 'src');
  
  if (!fs.existsSync(srcDir)) {
    console.error('src directory not found');
    process.exit(1);
  }
  
  let processedCount = 0;
  let errorCount = 0;
  
  walkDir(srcDir, (filePath) => {
    try {
      let content = fs.readFileSync(filePath, 'utf8');
      const originalContent = content;
      
      content = reorderHtmlFile(content);
      
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✓ Updated: ${path.relative(projectRoot, filePath)}`);
      } else {
        console.log(`  Skipped: ${path.relative(projectRoot, filePath)}`);
      }
      
      processedCount++;
    } catch (error) {
      console.error(`✗ Error processing ${filePath}: ${error.message}`);
      errorCount++;
    }
  });
  
  console.log(`\nProcessed: ${processedCount} files`);
  if (errorCount > 0) {
    console.log(`Errors: ${errorCount}`);
    process.exit(1);
  }
}

main();
