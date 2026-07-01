const fs = require("fs");
const path = require("path");

/**
 * Script to remove all JSDoc/comment blocks before function declarations
 * Removes /** ...  style comments that appear immediately before methods
 */

function getAllTypeScriptFiles(dir) {
  let results = [];
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!file.includes("node_modules") && !file.includes("dist")) {
        results = results.concat(getAllTypeScriptFiles(filePath));
      }
    } else if (file.endsWith(".ts") && !file.endsWith(".spec.ts")) {
      results.push(filePath);
    }
  });

  return results;
}

function removeFunctionDocComments(content) {
  const lines = content.split("\n");
  const result = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Check if this is the start of a JSDoc comment block
    if (trimmed === "/**" || trimmed.startsWith("/**")) {
      // Look ahead to see if this comment block is followed by a method declaration
      let commentEndIndex = i;

      // Find the end of the comment block
      for (let j = i; j < lines.length; j++) {
        commentEndIndex = j;
        if (lines[j].includes("*/")) {
          break;
        }
      }

      // Check if the next non-empty line is a method declaration
      let nextMethodIndex = commentEndIndex + 1;
      while (
        nextMethodIndex < lines.length &&
        lines[nextMethodIndex].trim() === ""
      ) {
        nextMethodIndex++;
      }

      if (nextMethodIndex < lines.length) {
        const nextLine = lines[nextMethodIndex];
        const nextTrimmed = nextLine.trim();

        // Check if next line is a method declaration
        // Methods can start with:
        // - modifiers: private, public, protected, async, static, get, set, readonly
        // - just the method name
        // Key indicators: has ( or is followed by ( within few lines, not a decorator, interface, or type
        const hasOpenParen = nextLine.includes("(");
        const isNotDecorator = !nextTrimmed.startsWith("@");
        const isNotComment = !nextTrimmed.startsWith("//");
        const isNotInterface = !nextTrimmed.startsWith("interface");
        const isNotType = !nextTrimmed.startsWith("type ");
        const isNotClass = !nextTrimmed.startsWith("class ");

        // Also check that it doesn't look like other declarations
        const isNotVariable =
          !nextTrimmed.startsWith("const ") &&
          !nextTrimmed.startsWith("let ") &&
          !nextTrimmed.startsWith("var ");

        if (
          hasOpenParen &&
          isNotDecorator &&
          isNotComment &&
          isNotInterface &&
          isNotType &&
          isNotClass &&
          isNotVariable
        ) {
          // Skip the entire comment block
          i = nextMethodIndex;
          continue;
        }
      }
    }

    result.push(line);
    i++;
  }

  return result.join("\n");
}

function processFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, "utf-8");
    const originalContent = content;

    content = removeFunctionDocComments(content);

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, "utf-8");
      return { success: true, file: filePath, changed: true };
    }

    return { success: true, file: filePath, changed: false };
  } catch (error) {
    return { success: false, file: filePath, error: error.message };
  }
}

const srcDir = path.join(__dirname, "../src");
const typeScriptFiles = getAllTypeScriptFiles(srcDir);

console.log(`Found ${typeScriptFiles.length} TypeScript files\n`);

let successCount = 0;
let changedCount = 0;
let noChangeCount = 0;
let errorCount = 0;

typeScriptFiles.forEach((file) => {
  const result = processFile(file);

  if (result.success) {
    successCount++;
    if (result.changed) {
      changedCount++;
      console.log(`✓ Removed docs: ${path.relative(srcDir, file)}`);
    } else {
      noChangeCount++;
    }
  } else {
    errorCount++;
    console.error(`✗ Error in ${file}: ${result.error}`);
  }
});

console.log(`\n========================================`);
console.log(`Processed ${typeScriptFiles.length} files`);
console.log(`Removed JSDoc: ${changedCount} files`);
console.log(`No changes: ${noChangeCount} files`);
console.log(`Errors: ${errorCount} files`);
console.log(`========================================`);
