#!/usr/bin/env node
/**
 * Reorders members in Angular component *.component.ts files:
 * - Fields above all functions
 * - Fields grouped with ONE blank line between groups (not between each item):
 *   1) injects
 *   2) inputs  (input.required(...) first)
 *   3) outputs
 *   4) viewchild (includes viewChild.required(...))
 *   5) imported constants:
 *        - ALL CAPS variable names, OR
 *        - initializer is ALL CAPS identifier (DISPLAYED_COLUMNS), OR
 *        - initializer is ALL CAPS namespace access (STATUS_OPTIONS.ALL_SELECTED)
 *   6) BehaviorSubjects (new BehaviorSubject(...))
 *   7) reactive function-set vars: computed/signal/effect (Identifier calls only)
 *   99) regular vars (everything else)
 *   100) other function-set vars (e.g. this.commonUtils.createTableColumn(...), arrow fns)
 *
 * Within each group, order buckets:
 *   1. public readonly
 *   2. private readonly
 *   3. public non-filled (no initializer)
 *   4. public filled (has initializer)
 *   5. private non-filled
 *   6. private filled
 *
 * Usage:
 *   node reorder-component-members.js ./src
 */

const path = require("path");
const fs = require("fs");
const { Project, SyntaxKind } = require("ts-morph");

const ROOT = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

function isTargetFile(filePath) {
  const p = filePath.replace(/\\/g, "/");
  return (
    p.endsWith(".component.ts") &&
    !p.endsWith(".component.spec.ts") &&
    !p.endsWith(".spec.ts") &&
    !p.endsWith(".constants.ts") &&
    !p.endsWith(".constant.ts")
  );
}

function walk(dir, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (["node_modules", "dist", ".angular", ".git"].includes(e.name))
        continue;
      walk(full, out);
    } else if (e.isFile()) {
      if (isTargetFile(full)) out.push(full);
    }
  }
  return out;
}

function isAllCapsText(text) {
  return /^[A-Z0-9_]+$/.test(text);
}

function isAllCapsVarName(name) {
  return isAllCapsText(name);
}

function getVisibility(prop) {
  const hasPrivate = prop.hasModifier?.(SyntaxKind.PrivateKeyword) ?? false;
  return hasPrivate ? "private" : "public";
}

function isReadonly(prop) {
  return prop.isReadonly?.() ?? false;
}

function hasInitializer(prop) {
  return !!prop.getInitializer?.();
}

function hasDecoratorNamed(prop, decoratorName) {
  const decs = prop.getDecorators?.() ?? [];
  return decs.some((d) => d.getName?.() === decoratorName);
}

/** ---------- initializer helpers ---------- */

function getInitializerNode(prop) {
  return prop.getInitializer?.() ?? null;
}

function getCallExpression(prop) {
  const init = getInitializerNode(prop);
  return init && init.getKind() === SyntaxKind.CallExpression ? init : null;
}

function getNewExpression(prop) {
  const init = getInitializerNode(prop);
  return init && init.getKind() === SyntaxKind.NewExpression ? init : null;
}

/**
 * Returns identifier callee for direct calls only:
 *   inject(...)
 *   signal(...)
 *   computed(...)
 */
function directCallCalleeIdentifier(prop) {
  const call = getCallExpression(prop);
  if (!call) return null;
  const expr = call.getExpression();
  if (expr.getKind() === SyntaxKind.Identifier) return expr.getText();
  return null;
}

/**
 * Returns PropertyAccess callee info for calls like:
 *   viewChild.required(...)
 *   input.required(...)
 *   this.commonUtils.createTableColumn(...)
 */
function callPropertyAccessInfo(prop) {
  const call = getCallExpression(prop);
  if (!call) return null;

  const expr = call.getExpression();
  if (expr.getKind() !== SyntaxKind.PropertyAccessExpression) return null;

  // For PropertyAccessExpression:
  //   expr.getExpression().getText() => left side (e.g. "viewChild", "this.commonUtils", "input")
  //   expr.getName() => right side (e.g. "required", "createTableColumn")
  return {
    leftText: expr.getExpression().getText(),
    rightName: expr.getName(),
    fullText: expr.getText(),
  };
}

/** ---------- Group detectors ---------- */

// 1) injects
function isInjectField(prop) {
  return directCallCalleeIdentifier(prop) === "inject";
}

// 4) viewchild (viewChild(...) OR viewChild.required(...))
function isViewChildField(prop) {
  if (directCallCalleeIdentifier(prop) === "viewChild") return true;

  const pa = callPropertyAccessInfo(prop);
  if (!pa) return false;

  // viewChild.required(...)
  return pa.leftText === "viewChild" && pa.rightName === "required";
}

// 6) BehaviorSubjects
function isBehaviorSubjectField(prop) {
  const n = getNewExpression(prop);
  if (!n) return false;
  const expr = n.getExpression();
  return (
    !!expr &&
    expr.getKind() === SyntaxKind.Identifier &&
    expr.getText() === "BehaviorSubject"
  );
}

// 2) inputs: signal input() OR @Input()
function isSignalInputRequired(prop) {
  const pa = callPropertyAccessInfo(prop);
  return !!pa && pa.leftText === "input" && pa.rightName === "required";
}

function isSignalInput(prop) {
  if (directCallCalleeIdentifier(prop) === "input") return true;
  if (isSignalInputRequired(prop)) return true;
  return false;
}

function isInputField(prop) {
  return isSignalInput(prop) || hasDecoratorNamed(prop, "Input");
}

// 3) outputs: signal output() OR @Output()
function isSignalOutput(prop) {
  return directCallCalleeIdentifier(prop) === "output";
}

function isOutputField(prop) {
  return isSignalOutput(prop) || hasDecoratorNamed(prop, "Output");
}

// 5) imported constants: ALL CAPS name OR initializer references ALL CAPS identifier/namespace
function initializerIsAllCapsIdentifierOrNamespace(prop) {
  const init = getInitializerNode(prop);
  if (!init) return false;

  // DISPLAYED_COLUMNS
  if (init.getKind() === SyntaxKind.Identifier) {
    return isAllCapsText(init.getText());
  }

  // STATUS_OPTIONS.ALL_SELECTED  (namespace access where left is ALL CAPS)
  if (init.getKind() === SyntaxKind.PropertyAccessExpression) {
    const left = init.getExpression().getText();
    return isAllCapsText(left);
  }

  return false;
}

function isImportedConstantField(prop) {
  const name = prop.getName?.() ?? "";
  return (
    isAllCapsVarName(name) || initializerIsAllCapsIdentifierOrNamespace(prop)
  );
}

// 7) reactive function-set vars: computed/signal/effect
function isReactiveFnSetField(prop) {
  const callee = directCallCalleeIdentifier(prop);
  return callee === "computed" || callee === "signal" || callee === "effect";
}

// 100) other function-set vars: property access calls like this.commonUtils.createTableColumn(...), arrow fns, etc.
function isOtherFnSetField(prop) {
  const init = getInitializerNode(prop);
  if (!init) return false;

  // arrow function fields: foo = () => ...
  if (init.getKind() === SyntaxKind.ArrowFunction) return true;

  // call expressions that are NOT handled by other group detectors and NOT reactive (signal/computed/effect)
  if (init.getKind() === SyntaxKind.CallExpression) {
    // direct Identifier call not in reactive set → treat as other function-set
    const direct = directCallCalleeIdentifier(prop);
    if (
      direct &&
      ![
        "inject",
        "input",
        "output",
        "viewChild",
        "computed",
        "signal",
        "effect",
      ].includes(direct)
    ) {
      return true;
    }

    // property access call (this.commonUtils.createTableColumn, etc.)
    const pa = callPropertyAccessInfo(prop);
    if (pa) {
      // exclude viewChild.required and input.required (already grouped)
      if (pa.leftText === "viewChild" && pa.rightName === "required")
        return false;
      if (pa.leftText === "input" && pa.rightName === "required") return false;

      return true;
    }
  }

  return false;
}

/**
 * Inputs should order like:
 * 1) input.required(...)
 * 2) input(...)
 * 3) @Input()
 */
function inputPriority(prop) {
  if (isSignalInputRequired(prop)) return 1;
  if (directCallCalleeIdentifier(prop) === "input") return 2;
  if (hasDecoratorNamed(prop, "Input")) return 3;
  return 99;
}

/**
 * Group order:
 * 1 injects
 * 2 inputs
 * 3 outputs
 * 4 viewchild
 * 5 imported constants
 * 6 BehaviorSubjects
 * 7 reactive fn-set (computed/signal/effect)
 * 99 regular vars
 * 100 other fn-set vars (this.commonUtils.createTableColumn, arrow fns, etc.)
 */
function groupIndex(prop) {
  if (isInjectField(prop)) return 1;
  if (isInputField(prop)) return 2;
  if (isOutputField(prop)) return 3;
  if (isViewChildField(prop)) return 4;
  if (isImportedConstantField(prop)) return 5;
  if (isBehaviorSubjectField(prop)) return 6;
  if (isReactiveFnSetField(prop)) return 7;

  // regular vars next
  if (!isOtherFnSetField(prop)) return 99;

  // push other function-set vars to the very bottom (after regular vars)
  return 100;
}

/**
 * 6 bucket ordering within each group:
 * 1. public readonly
 * 2. private readonly
 * 3. public non-filled
 * 4. public filled
 * 5. private non-filled
 * 6. private filled
 */
function bucketIndex(prop) {
  const vis = getVisibility(prop);
  const ro = isReadonly(prop);
  const init = hasInitializer(prop);

  if (ro && vis === "public") return 1;
  if (ro && vis === "private") return 2;

  if (!init && vis === "public") return 3;
  if (init && vis === "public") return 4;

  if (!init && vis === "private") return 5;
  return 6;
}

function isFunctionLike(member) {
  const k = member.getKind();
  return (
    k === SyntaxKind.MethodDeclaration ||
    k === SyntaxKind.GetAccessor ||
    k === SyntaxKind.SetAccessor ||
    k === SyntaxKind.Constructor
  );
}

function isFieldLike(member) {
  return member.getKind() === SyntaxKind.PropertyDeclaration;
}

/**
 * Build field text with:
 * - NO blank line between items within a group
 * - EXACTLY one blank line between groups
 */
function buildGroupedFieldsText(sortedFieldInfos) {
  const groupToLines = new Map();
  const groupOrder = [];

  for (const info of sortedFieldInfos) {
    const g = info.g;
    if (!groupToLines.has(g)) {
      groupToLines.set(g, []);
      groupOrder.push(g);
    }
    groupToLines.get(g).push(info.node.getText());
  }

  // Build result array with explicit blank lines between groups
  const resultLines = [];
  for (const g of groupOrder) {
    const lines = groupToLines.get(g);
    if (!lines || lines.length === 0) continue;

    // Add blank line before group (except first group)
    if (resultLines.length > 0) {
      resultLines.push("");
    }

    // Add all lines from this group
    for (const line of lines) {
      resultLines.push(line);
    }
  }

  return resultLines.join("\n").trim();
}

function reorderClassMembers(clazz) {
  const members = clazz.getMembers();
  const fields = members.filter(isFieldLike);
  const funcs = members.filter(isFunctionLike);

  if (fields.length === 0) return false;

  const fieldInfos = fields.map((f) => {
    const name = f.getName();
    return { node: f, name, g: groupIndex(f), b: bucketIndex(f) };
  });

  fieldInfos.sort((a, b) => {
    if (a.g !== b.g) return a.g - b.g;

    // Inputs group: input.required first
    if (a.g === 2) {
      const ipA = inputPriority(a.node);
      const ipB = inputPriority(b.node);
      if (ipA !== ipB) return ipA - ipB;
    }

    if (a.b !== b.b) return a.b - b.b;
    return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
  });

  const fieldsText = buildGroupedFieldsText(fieldInfos);

  const others = members.filter((m) => !isFieldLike(m) && !isFunctionLike(m));
  const othersText = others
    .map((m) => m.getText())
    .join("\n\n")
    .trim();
  const functionsText = funcs
    .map((m) => m.getText())
    .join("\n\n")
    .trim();

  const finalBody = [fieldsText, othersText, functionsText]
    .filter(Boolean)
    .join("\n\n");

  const openBrace = clazz.getFirstChildByKind(SyntaxKind.OpenBraceToken);
  const closeBrace = clazz.getFirstChildByKind(SyntaxKind.CloseBraceToken);
  if (!openBrace || !closeBrace) return false;

  const start = openBrace.getEnd();
  const end = closeBrace.getStart();

  const sf = clazz.getSourceFile();
  sf.replaceText([start, end], "\n" + indentToClass(finalBody, clazz) + "\n");

  return true;
}

function indentToClass(bodyText, clazz) {
  const classLine = clazz.getText().split("\n")[0] || "";
  const leading = classLine.match(/^(\s*)/)?.[1] ?? "";
  const memberIndent = leading + "  ";

  return bodyText
    .split("\n")
    .map((line) => (line.trim().length ? memberIndent + line : ""))
    .join("\n");
}

function run() {
  const project = new Project({
    tsConfigFilePath: fs.existsSync(path.join(ROOT, "tsconfig.json"))
      ? path.join(ROOT, "tsconfig.json")
      : undefined,
    skipAddingFilesFromTsConfig: true,
  });

  const files = walk(ROOT);
  for (const f of files) project.addSourceFileAtPath(f);

  let changedFiles = 0;

  for (const sf of project.getSourceFiles()) {
    let changed = false;

    for (const clazz of sf.getClasses()) {
      changed = reorderClassMembers(clazz) || changed;
    }

    if (changed) {
      sf.saveSync();
      changedFiles++;
      console.log(`✔ updated: ${path.relative(ROOT, sf.getFilePath())}`);
    }
  }

  console.log(`\nDone. Updated ${changedFiles} file(s).`);
}

run();
