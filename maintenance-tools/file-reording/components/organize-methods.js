const fs = require("fs");
const path = require("path");

/**
 * Safer version that reorganizes methods in TypeScript files with less risk of data loss.
 * Properly handles decorators like @HostListener, @Input, @Output, etc.
 */

const ANGULAR_LIFECYCLE_METHODS = new Set([
  "ngOnInit",
  "ngOnDestroy",
  "ngAfterViewInit",
  "ngAfterContentInit",
  "ngOnChanges",
  "ngDoCheck",
  "ngAfterViewChecked",
  "ngAfterContentChecked",
]);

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

function extractMethodName(line) {
  // Match patterns like:
  // methodName(): returnType {
  // private methodName(): returnType {
  // get methodName(): returnType {
  // async methodName(): returnType {

  const match = line.match(
    /\b(get\s+)?(\w+)\s*\([^)]*\)\s*:\s*(?:Observable|Promise|void|boolean|string|number|any)\b/,
  );
  if (match) {
    const isGetter = !!match[1];
    const methodName = match[2];
    const isPrivate = line.includes("private");
    const isAsync = line.includes("async");
    const isAngular = ANGULAR_LIFECYCLE_METHODS.has(methodName);

    return {
      name: methodName,
      isGetter,
      isPrivate,
      isAsync,
      isAngular,
      line: line.trim(),
    };
  }

  return null;
}

function getDecoratorStartIndex(lines, methodLineIndex) {
  // Look backward from the method line to find any decorators
  let startIndex = methodLineIndex;
  let foundDecorator = false;

  for (let i = methodLineIndex - 1; i >= 0; i--) {
    const line = lines[i].trim();

    if (line.startsWith("@")) {
      // Found a decorator
      startIndex = i;
      foundDecorator = true;
    } else if (!foundDecorator && (line === "" || line.startsWith("//"))) {
      // Skip blank lines and comments before first decorator
      continue;
    } else if (foundDecorator && (line === "" || line.startsWith("//"))) {
      // Blank lines between decorators are part of decorator block
      startIndex = i;
    } else {
      // Hit a non-decorator line - stop
      break;
    }
  }

  return startIndex;
}

function categorizeMethod(methodInfo) {
  if (!methodInfo) return null;

  if (methodInfo.isAngular) return "angular";
  if (methodInfo.isPrivate) return "private";
  if (methodInfo.isGetter) return "getter";
  return "public";
}

function organizeClassMethods(content) {
  const lines = content.split("\n");

  // Find class definition
  let classStartIndex = -1;
  let classEndIndex = -1;
  let braceDepth = 0;
  let foundClass = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.match(/\bclass\s+\w+/) && !foundClass) {
      classStartIndex = i;
      foundClass = true;
    }

    if (foundClass) {
      braceDepth += (line.match(/\{/g) || []).length;
      braceDepth -= (line.match(/\}/g) || []).length;

      // Class ends when brace depth returns to 0
      if (braceDepth === 0 && classStartIndex !== i) {
        classEndIndex = i;
        break;
      }
    }
  }

  if (classStartIndex === -1 || classEndIndex === -1) {
    return content;
  }

  // Extract lines and identify method starts
  const preClassLines = lines.slice(0, classStartIndex + 1);
  const classBodyLines = lines.slice(classStartIndex + 1, classEndIndex);
  const postClassLines = lines.slice(classEndIndex);

  // Identify method line numbers
  const methodStarts = [];
  for (let i = 0; i < classBodyLines.length; i++) {
    const methodInfo = extractMethodName(classBodyLines[i]);
    if (methodInfo) {
      const decoratorStartIndex = getDecoratorStartIndex(classBodyLines, i);
      methodStarts.push({
        lineIndex: i,
        decoratorStartIndex: decoratorStartIndex,
        methodInfo,
      });
    }
  }

  if (methodStarts.length === 0) {
    return content;
  }

  // Group methods for analysis
  const grouped = {
    angular: [],
    public: [],
    getter: [],
    private: [],
  };

  methodStarts.forEach((method) => {
    const category = categorizeMethod(method.methodInfo);
    grouped[category].push(method);
  });

  // Sort within groups
  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) =>
      a.methodInfo.name.localeCompare(b.methodInfo.name),
    );
  });

  // Find property/field section (everything before first method)
  let propertyEndIndex = methodStarts[0].decoratorStartIndex;
  const newClassBody = [];

  // Add properties section
  for (let i = 0; i < propertyEndIndex; i++) {
    if (classBodyLines[i].trim() !== "") {
      newClassBody.push(classBodyLines[i]);
    }
  }

  // Add methods in organized order
  const allMethods = [
    ...grouped.angular,
    ...grouped.public,
    ...grouped.getter,
    ...grouped.private,
  ];

  let lastCategory = null;
  allMethods.forEach((method) => {
    const category = categorizeMethod(method.methodInfo);

    // Add blank line between categories
    if (lastCategory !== category && newClassBody.length > 0) {
      newClassBody.push("");
    }

    newClassBody.push("");

    // Find the end of this method (include decorators)
    let startIdx = method.decoratorStartIndex;
    let endIdx = methodStarts[methodStarts.indexOf(method) + 1]
      ? methodStarts[methodStarts.indexOf(method) + 1].decoratorStartIndex - 1
      : classBodyLines.length - 1;

    // Back up to remove blank lines before next method
    while (endIdx > startIdx && classBodyLines[endIdx].trim() === "") {
      endIdx--;
    }

    // Add method lines (including decorators)
    for (let i = startIdx; i <= endIdx; i++) {
      newClassBody.push(classBodyLines[i]);
    }

    lastCategory = category;
  });

  // Remove trailing blank lines
  while (
    newClassBody.length > 0 &&
    newClassBody[newClassBody.length - 1].trim() === ""
  ) {
    newClassBody.pop();
  }

  // Reconstruct
  return [...preClassLines, ...newClassBody, ...postClassLines].join("\n");
}

function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const originalContent = content;

    const organized = organizeClassMethods(content);

    if (organized !== originalContent) {
      fs.writeFileSync(filePath, organized, "utf-8");
      return { success: true, file: filePath, changed: true };
    }

    return { success: true, file: filePath, changed: false };
  } catch (error) {
    return { success: false, file: filePath, error: error.message };
  }
}

const srcDir = path.join(__dirname, "../../src");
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
      console.log(`✓ Organized: ${path.relative(srcDir, file)}`);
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
console.log(`Organized: ${changedCount} files`);
console.log(`No changes: ${noChangeCount} files`);
console.log(`Errors: ${errorCount} files`);
console.log(`========================================`);
