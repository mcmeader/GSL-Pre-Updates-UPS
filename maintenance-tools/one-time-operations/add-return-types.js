const fs = require("fs");
const path = require("path");

/**
 * This script adds return type annotations to all functions in component files
 * that are missing them. It handles:
 * - Regular methods: methodName() -> methodName(): void
 * - Getter methods: get methodName() -> get methodName(): ReturnType
 * - Private methods: private methodName() -> private methodName(): void
 */

const RESERVED_KEYWORDS = new Set([
  "if",
  "else",
  "switch",
  "case",
  "for",
  "while",
  "do",
  "return",
  "catch",
  "finally",
  "try",
  "throw",
  "new",
  "typeof",
  "instanceof",
  "in",
  "of",
  "as",
  "constructor",
]);

function getAllComponentFiles(dir) {
  let results = [];
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      results = results.concat(getAllComponentFiles(filePath));
    } else if (file.endsWith(".component.ts")) {
      results.push(filePath);
    }
  });

  return results;
}

function inferReturnType(lines, startIndex) {
  // Look ahead in function body to infer return type
  let braceCount = 1;
  const bodyLines = [];

  for (let i = startIndex + 1; i < lines.length && braceCount > 0; i++) {
    const line = lines[i];
    braceCount += (line.match(/\{/g) || []).length;
    braceCount -= (line.match(/\}/g) || []).length;
    bodyLines.push(line);
  }

  const bodyText = bodyLines.join("\n");

  // Check if function body has .subscribe() call - if so, it's likely void
  // (function is performing side effects, not returning observable)
  if (/.subscribe\s*\(/i.test(bodyText)) {
    // Check if there's an explicit return statement (return takes precedence)
    if (/return\s+(?!;)/.test(bodyText)) {
      // Has both return and subscribe, check which comes last
      const returnMatch = bodyText.lastIndexOf("return");
      const subscribeMatch = bodyText.lastIndexOf(".subscribe");
      if (returnMatch > subscribeMatch) {
        // return statement after subscribe - it returns something
        return "any";
      }
    }
    // subscribe without return = void
    return "void";
  }

  // Check for Observable returns - explicit return with .pipe() (RxJS chain)
  if (/return\s+this\.\w+\$|return\s+.*\.pipe\s*\(/i.test(bodyText)) {
    return "Observable<any>";
  }

  // Check for RxJS operators in .pipe() context
  if (
    /\.pipe\s*\([\s\S]*(?:switchMap|map|filter|catchError|tap)\s*\(/i.test(
      bodyText,
    )
  ) {
    // But only if there's a return of the piped result
    if (/return\s+[^;]*\.pipe/i.test(bodyText)) {
      return "Observable<any>";
    }
  }

  // Check for array .map() without .pipe() - returns the mapped array
  if (/return\s+[^;]*\.map\s*\(/i.test(bodyText)) {
    // Make sure this isn't a .pipe().map() (RxJS)
    if (!/\.pipe[^;]*\.map/i.test(bodyText)) {
      // It's array.map(), return type is the mapped result
      return "any";
    } else {
      // It's RxJS map
      return "Observable<any>";
    }
  }

  // Check for explicit return statements with objects
  if (/return\s+\{/.test(bodyText)) {
    return "any";
  }

  // Check for property access returns (getter style)
  if (
    /return\s+this\.\w+\.get\(|as\s+FormGroup|as\s+FormArray|as\s+FormControl/i.test(
      bodyText,
    )
  ) {
    return "any";
  }

  // Check for parenthesized expressions that return arrays or values
  if (/return\s+\(.*\)\.map/i.test(bodyText)) {
    return "any";
  }

  // Check for no return or void returns
  if (!/return\s+(?!;)/.test(bodyText) || /return;/.test(bodyText)) {
    return "void";
  }

  // Default to any for complex cases
  return "any";
}

function addReturnTypes(content) {
  const lines = content.split("\n");
  const result = [];

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Check if this line looks like a method declaration (including getters/setters)
    const methodMatch = line.match(
      /^(\s*)((?:private|public|protected|async|static|readonly|get|set)\s+)*(\w+)\s*\(\s*([^)]*)\s*\)\s*\{/,
    );

    if (methodMatch && !line.includes("):")) {
      const [fullMatch, indent, modifiers, methodName, params] = methodMatch;

      // Skip if it's a reserved keyword (including constructor)
      if (RESERVED_KEYWORDS.has(methodName)) {
        result.push(line);
        continue;
      }

      // Skip if line already has return type annotation
      if (line.includes("):")) {
        result.push(line);
        continue;
      }

      // Infer return type from function body
      let returnType = "void";

      // Check if it's a getter
      if (modifiers && modifiers.includes("get")) {
        returnType = inferReturnType(lines, i);
        if (returnType === "void") {
          returnType = "any"; // getters shouldn't be void
        }
      } else if (modifiers && modifiers.includes("async")) {
        returnType = "Promise<any>";
      } else {
        // For regular methods, infer from body
        returnType = inferReturnType(lines, i);
      }

      // Apply return type annotation
      const newLine = line.replace(
        /\(\s*([^)]*)\s*\)\s*\{/,
        `($1): ${returnType} {`,
      );
      result.push(newLine);
    } else {
      result.push(line);
    }
  }

  return result.join("\n");
}

function processComponentFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, "utf-8");
    const originalContent = content;

    // Apply return type annotations
    content = addReturnTypes(content);

    // If content changed, write it back
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, "utf-8");
      return { success: true, file: filePath };
    }

    return { success: true, file: filePath, noChanges: true };
  } catch (error) {
    return { success: false, file: filePath, error: error.message };
  }
}

// Main execution
const srcDir = path.join(__dirname, "../src");
const componentFiles = getAllComponentFiles(srcDir);

console.log(`Found ${componentFiles.length} component files\n`);

let successCount = 0;
let noChangeCount = 0;
let errorCount = 0;

componentFiles.forEach((file) => {
  const result = processComponentFile(file);

  if (result.success) {
    if (result.noChanges) {
      noChangeCount++;
    } else {
      successCount++;
      console.log(`✓ Updated: ${path.relative(srcDir, file)}`);
    }
  } else {
    errorCount++;
    console.error(`✗ Error in ${file}: ${result.error}`);
  }
});

console.log(`\n========================================`);
console.log(`Completed processing ${componentFiles.length} files`);
console.log(`Updated: ${successCount} files`);
console.log(`No changes needed: ${noChangeCount} files`);
console.log(`Errors: ${errorCount} files`);
console.log(`========================================`);
