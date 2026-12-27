const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Editor-CJZHtZWc.js","./index-BJYy1xDp.js","./index-CURx1afZ.css","./editor-DVZQKfw3.js","./ProjectTrial-BGLBJa-8.js","./_virtual_island-runner-CONiGd2Q.js","./Report-DQCTpNEU.js","./advanced-BacO6kN8.js","./advanced-B5r2-Bwc.css","./desk-Ko36Fe1U.js","./desk-CtzRQfPk.css"])))=>i.map(i=>d[i]);
import{c as V,u as S,a as f,j as n,C as U,E as A,U as q,F as Z,W as $,I as W,R as X,z as Q,w as z,M as K,h as Y,_ as F}from"./index-BJYy1xDp.js";import{W as nn,S as en,R as tn,t as sn}from"./Report-DQCTpNEU.js";import{h as rn,C as an,a as J,T as B,j as D,c as on,r as cn,p as ln,d as pn,m as dn,g as un}from"./advanced-BacO6kN8.js";import{F as fn}from"./desk-Ko36Fe1U.js";const G={name:"cpu",size:24,node:[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]]};G.node;const mn=V(G),hn=`"use strict";
var IslandCore = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/advanced/engine/index.ts
  var index_exports = {};
  __export(index_exports, {
    badHook: () => badHook,
    callHook: () => callHook,
    compileProgram: () => compileProgram,
    decodeInstruction: () => decodeInstruction,
    defaultHooks: () => defaultHooks,
    encodeInstruction: () => encodeInstruction,
    fail: () => fail,
    inspectProgram: () => inspectProgram,
    limits: () => limits,
    opcodes: () => opcodes
  });

  // src/advanced/engine/model.ts
  var limits = Object.freeze({
    source: 4096,
    depth: 48,
    slots: 64,
    params: 16,
    calls: 64,
    stack: 256,
    output: 256,
    steps: 2e4,
    trace: 2048
  });
  function fail(at, stage, message, hint) {
    const problem = { line: at.line, column: at.column, stage, message, hint };
    throw problem;
  }
  function badHook(at, name) {
    const stage = name === "bindArgs" || name === "jumpIfFalse" ? "run" : name === "lookupScope" || name === "binaryType" ? "type" : "emit";
    fail(at, stage, \`零件 \${name} 没有交回合适的结果\`, "单独运行这个零件的测试，检查返回值和它的类型。");
  }
  function callHook(at, name, work) {
    try {
      return work();
    } catch {
      return badHook(at, name);
    }
  }

  // src/advanced/engine/syntax.ts
  var keywords = ["let", "if", "else", "while", "for", "function", "return", "print", "true", "false"];
  var pairs = ["==", "!=", "<=", ">=", "++", "--"];
  var newline = /\\r\\n?|\\n|\\u2028|\\u2029/;
  var replacements = {
    "×": "*",
    "÷": "/",
    "−": "-",
    "≤": "<=",
    "≥": ">=",
    "≠": "!="
  };
  function suggest(mark, line, start) {
    const plain = /[！-～]/.test(mark) ? String.fromCharCode(mark.charCodeAt(0) - 65248) : "";
    const replacement = replacements[mark] ?? plain;
    if (replacement && /^[A-Za-z_0-9.+*/%<>=!(){},;-]+$/.test(replacement))
      return \`请把「\${mark}」换成「\${replacement}」。\`;
    if (mark === ".") {
      if (line.slice(0, start).trimEnd().endsWith("console"))
        return "小岛语用 print(…) 显示一个值，例如 print(3)。";
      if (/[0-9]/.test(line[start - 1]) || /[0-9]/.test(line[start + 1]))
        return "小数点两边都要有数字，例如 0.5 或 2.0。";
    }
    if (line.startsWith("&&", start)) return "小岛语暂不支持 &&。请把第二个 if 写在第一个 if 的大括号里。";
    if (line.startsWith("||", start)) return "小岛语暂不支持 ||。可以用 if 和 else if 分别检查两个条件。";
    return "请用英文字母、下划线和数字取名，运算符、括号和分号用英文半角。";
  }
  function lex(source) {
    if (source.length > limits.source) {
      const prefix = source.slice(0, limits.source).split(newline);
      const at = { line: prefix.length, column: prefix[prefix.length - 1].length + 1 };
      fail(at, "limit", "程序写得太长了", \`请缩短到 \${limits.source} 个字符以内。\`);
    }
    const tokens = [];
    const lines = source.split(newline);
    for (let row = 0; row < lines.length; row++) {
      const text = lines[row];
      let i = 0;
      while (i < text.length) {
        const ch = text[i];
        if (/\\s/u.test(ch)) {
          i++;
          continue;
        }
        const start = i;
        const at = { line: row + 1, column: start + 1 };
        const pair = text.slice(i, i + 2);
        if (pair === "//") break;
        let kind;
        if (/[0-9]/.test(ch)) {
          kind = "number";
          while (i < text.length && /[0-9]/.test(text[i])) i++;
          const integerEnd = i;
          if (text[i] === "." && /[0-9]/.test(text[i + 1])) {
            i++;
            while (i < text.length && /[0-9]/.test(text[i])) i++;
          }
          const integer = Number(text.slice(start, integerEnd));
          const fraction = text.slice(integerEnd, i);
          if (integer > Number.MAX_SAFE_INTEGER || integer === Number.MAX_SAFE_INTEGER && /[1-9]/.test(fraction))
            fail(at, "lex", "这个数字太大了", "换用不超过 9007199254740991 的数。");
          if (integer === 0 && /[1-9]/.test(fraction) && Number(text.slice(start, i)) === 0)
            fail(at, "lex", "这个小数太小了，保存时会变成 0", "请换用一个大一点的数。");
        } else if (/[A-Za-z_]/.test(ch)) {
          while (i < text.length && /[A-Za-z_0-9]/.test(text[i])) i++;
          kind = keywords.includes(text.slice(start, i)) ? "keyword" : "name";
        } else if (pairs.includes(pair)) {
          kind = "symbol";
          i += 2;
          if ((pair === "==" || pair === "!=") && text[i] === "=") i++;
        } else if ("+-*/%<>=!(){};,".includes(ch)) {
          kind = "symbol";
          i++;
        } else {
          const mark = String.fromCodePoint(text.codePointAt(start));
          fail(at, "lex", \`不认识字符「\${mark}」\`, suggest(mark, text, start));
        }
        tokens.push({ ...at, kind, text: text.slice(start, i) });
      }
    }
    tokens.push({ line: lines.length, column: lines[lines.length - 1].length + 1, kind: "end", text: "" });
    return tokens;
  }
  function priority(op) {
    if (op === "==" || op === "!=") return 1;
    if (["<", ">", "<=", ">="].includes(op)) return 2;
    if (op === "+" || op === "-") return 3;
    if (op === "*" || op === "/" || op === "%") return 4;
    return 0;
  }
  function parseProgram(source) {
    const words = lex(source);
    let i = 0;
    const peek = () => words[i];
    const next = () => words[i++];
    const is = (text) => peek().text === text;
    function take(text) {
      if (!is(text)) return false;
      next();
      return true;
    }
    function need(text) {
      if (take(text)) return;
      const hint = text === "{" ? "请把需要一起执行的语句写在一对大括号里。" : text === "}" ? "在这段代码末尾补上配对的右大括号。" : text === ";" ? "for 的初始动作、继续条件和更新动作之间需要两个分号。" : text === "=" ? "给变量一个初始值，例如 let coins = 2。" : "看看左右括号是否配对，或者相邻的值之间是否缺少运算符。";
      fail(peek(), "parse", \`这里缺少「\${text}」\`, hint);
    }
    function name() {
      if (peek().kind !== "name")
        fail(peek(), "parse", "这里需要一个名字", "用英文字母或下划线开头，避开 let、print 等关键字。");
      return next();
    }
    function depth(n) {
      if (n > limits.depth)
        fail(peek(), "limit", "嵌套太深了", "试着把一部分算式放进变量，或者用单独的函数处理一个步骤。");
    }
    function list(read) {
      need("(");
      const items = [];
      if (!is(")")) {
        do {
          if (items.length >= limits.params)
            fail(peek(), "limit", "参数太多了", \`每个函数最多使用 \${limits.params} 个参数。\`);
          items.push(read());
        } while (take(","));
        if (peek().kind === "name" || peek().kind === "number" || is("true") || is("false"))
          fail(peek(), "parse", "两个参数之间缺少逗号", "请用英文逗号分隔参数，例如 add(a, b)。");
      }
      need(")");
      return items;
    }
    function expression(n = 1, min = 1) {
      depth(n);
      const at = peek();
      let left;
      if (at.kind === "number") {
        next();
        left = { kind: "literal", at, value: Number(at.text) };
      } else if (take("true") || take("false")) {
        left = { kind: "literal", at, value: at.text === "true" };
      } else if (at.kind === "name") {
        next();
        left = is("(") ? { kind: "call", at, args: list(() => expression(n + 1)) } : { kind: "read", at };
      } else if (take("(")) {
        left = expression(n + 1);
        need(")");
      } else if (take("-") || take("!")) {
        left = { kind: "unary", at, child: expression(n + 1, 5) };
      } else {
        fail(at, "parse", "这里缺一个值", "补上数字、true 或 false、变量名，或者能算出一个值的算式。");
      }
      while (priority(peek().text) >= min) {
        const op = next();
        left = { kind: "binary", at: op, left, right: expression(n + 1, priority(op.text) + 1) };
      }
      if (is("="))
        fail(
          peek(),
          "parse",
          "这里出现了赋值号",
          "判断是否相等请用 ==。想修改变量时，单独写一条赋值语句。"
        );
      if (is("===") || is("!=="))
        fail(
          peek(),
          "parse",
          \`「\${peek().text}」是 JavaScript 的写法\`,
          \`小岛语用「\${peek().text.slice(0, 2)}」比较两个同类型的值。\`
        );
      return left;
    }
    function condition() {
      need("(");
      const test = expression();
      need(")");
      return test;
    }
    function finish() {
      if (take(";") || is("}") || is("") || words[i - 1].line < peek().line) return;
      fail(
        peek(),
        "parse",
        "两句话挤在一起了",
        "每句话各占一行，或用英文分号隔开。如果想做运算，记得写运算符。"
      );
    }
    function write(canDeclare) {
      const declare = canDeclare && take("let");
      const at = name();
      if (!declare && (is("++") || is("--"))) {
        const op = next();
        return {
          kind: "set",
          at,
          value: {
            kind: "binary",
            at: { ...op, text: op.text[0] },
            left: { kind: "read", at },
            right: { kind: "literal", at: op, value: 1 }
          }
        };
      }
      if (is("==") || is("==="))
        fail(
          peek(),
          "parse",
          "这里用了比较符号",
          \`给变量赋值只用一个「=」。要显示比较结果，可以写 print(\${at.text} == 1)。\`
        );
      if (!declare && ["+", "-", "*", "/", "%"].includes(peek().text)) {
        const op = peek().text;
        const rhsIndex = words[i + 1].text === "=" ? i + 2 : i + 1;
        const rhs = words[rhsIndex];
        const following = words[rhsIndex + 1];
        const simple = (rhs.kind === "number" || rhs.kind === "name") && (following.line > rhs.line || [";", ")", "}", ""].includes(following.text));
        fail(
          peek(),
          "parse",
          "更新变量时要写回结果",
          simple ? \`可以写 \${at.text} = \${at.text} \${op} \${rhs.text}。如果只想看结果，可以用 print(…)。\` : \`写成 \${at.text} = \${at.text} \${op} (…)，括号里放右边的完整算式。\`
        );
      }
      need("=");
      return { kind: declare ? "let" : "set", at, value: expression() };
    }
    function block(n) {
      depth(n);
      const at = peek();
      need("{");
      const body = [];
      while (!is("}") && !is("")) {
        if (!take(";")) body.push(statement(n + 1));
      }
      need("}");
      return { kind: "block", at, body };
    }
    function statement(n) {
      depth(n);
      const at = peek();
      if (is("{")) return block(n);
      if (take("if")) {
        const test = condition();
        const yes = block(n);
        const no = take("else") ? is("if") ? statement(n + 1) : block(n) : void 0;
        return { kind: "if", at, test, yes, no };
      }
      if (take("while")) return { kind: "loop", at, test: condition(), body: block(n) };
      if (take("for")) {
        need("(");
        const initial = write(true);
        need(";");
        const test = expression();
        need(";");
        const update = write(false);
        need(")");
        const loop = { kind: "loop", at, test, body: block(n), update };
        return { kind: "block", at, body: [initial, loop] };
      }
      let result;
      if (take("return")) result = { kind: "return", at, value: expression() };
      else if (take("print")) result = { kind: "print", at, value: condition() };
      else if (at.kind === "name" && words[i + 1].text === "(")
        result = {
          kind: "discard",
          at,
          value: { kind: "call", at: next(), args: list(() => expression()) }
        };
      else if (at.kind === "name" || is("let")) result = write(true);
      else if (is("function"))
        fail(at, "parse", "函数写到另一个代码块里了", "请把 function 声明移到程序最外层。");
      else if (is("}")) fail(at, "parse", "多了一个右大括号", "检查上面的代码块是否已经结束。");
      else fail(at, "parse", "这里应当写一条语句", "想看一个算式的结果，可以把它放进 print(…) 里。");
      finish();
      return result;
    }
    const main = [];
    const functions = [];
    let end = words[0];
    while (!is("")) {
      if (take("function")) {
        const at = name();
        functions.push({ at, params: list(name), body: block(1).body });
      } else if (!take(";")) {
        main.push(statement(1));
        end = words[i - 1];
      }
    }
    if (!main.length && !functions.length)
      fail(peek(), "parse", "还没有写程序", "先写 print(2 + 3 * 4) 看看。");
    return { main, functions, end };
  }

  // src/advanced/engine/check.ts
  var describe = (type) => type === "num" ? "数字" : "布尔值";
  function check(program, hooks, symbols) {
    const slots = /* @__PURE__ */ new Map();
    const signatures = /* @__PURE__ */ new Map();
    for (const fn of program.functions) {
      const name = fn.at.text;
      if (signatures.has(name))
        fail(fn.at, "type", \`函数 \${name} 重复声明\`, "保留一份声明，或给第二个函数换个名字。");
      signatures.set(name, fn.params.length);
      symbols.push({ name, line: fn.at.line, depth: 0, type: "fn" });
    }
    function checkFrame(body, fn, params = []) {
      const scopes = [/* @__PURE__ */ new Map()];
      let nextSlot = 0;
      function declare(at, type) {
        const name = at.text;
        const scope = scopes[scopes.length - 1];
        if (scope.has(name))
          fail(
            at,
            "type",
            \`同一层重复声明了 \${name}\`,
            "如果只是修改原来的值，去掉第二个 let。参数名也不能重复。"
          );
        if (signatures.has(name))
          fail(at, "type", \`\${name} 已经是函数名\`, "给变量或参数换个名字，函数和变量要分开取名。");
        if (nextSlot >= limits.slots)
          fail(
            at,
            "limit",
            "这段代码里的变量太多了",
            \`主程序和每个函数各有 \${limits.slots} 格，请复用变量或拆分函数。\`
          );
        slots.set(at, nextSlot);
        scope.set(name, { type, slot: nextSlot++ });
        symbols.push({ name, type, line: at.line, depth: scopes.length - (fn ? 0 : 1) });
      }
      function resolve(at) {
        const name = at.text;
        const index = callHook(
          at,
          "lookupScope",
          () => hooks.lookupScope(
            scopes.map((s) => [...s.keys()]),
            name
          )
        );
        if (index === -1) {
          const hint = fn ? "在函数里先用 let 声明，或把主程序里的值作为参数传进来。" : "先用 let 声明它。检查拼写，并确认没有走出声明它的那对大括号。";
          fail(at, "type", \`这里找不到变量 \${name}\`, hint);
        }
        if (!Number.isInteger(index)) badHook(at, "lookupScope");
        const binding = scopes[index]?.get(name);
        if (!binding) badHook(at, "lookupScope");
        slots.set(at, binding.slot);
        return binding.type;
      }
      function expect(at, got, want, why) {
        if (got !== want) fail(at, "type", \`这里需要\${describe(want)}，却拿到了\${describe(got)}\`, why);
      }
      function infer(expr, depth = 1) {
        const { at } = expr;
        if (depth > limits.depth)
          fail(at, "limit", "算式的层数太多了", "先用变量存下算式的一部分，再继续算。");
        switch (expr.kind) {
          case "literal":
            return typeof expr.value === "number" ? "num" : "bool";
          case "read":
            return resolve(at);
          case "unary": {
            const type = at.text === "-" ? "num" : "bool";
            expect(at, infer(expr.child, depth + 1), type, "负号放在数字前，逻辑取反 ! 放在布尔值前。");
            return type;
          }
          case "binary": {
            const a = infer(expr.left, depth + 1);
            const b = infer(expr.right, depth + 1);
            let result;
            try {
              result = hooks.binaryType(at.text, a, b);
            } catch {
              fail(
                at,
                "type",
                \`\${describe(a)}和\${describe(b)}不能这样用「\${at.text}」运算\`,
                at.text === "==" || at.text === "!=" ? "比较是否相等时，两边要同为数字或同为布尔值。" : "算术和大小比较都需要两个数字。检查括号里的表达式是否先算成了 true 或 false。"
              );
            }
            if (result !== "num" && result !== "bool") badHook(at, "binaryType");
            return result;
          }
          case "call": {
            const arity = signatures.get(at.text);
            if (arity === void 0)
              fail(at, "type", \`找不到函数 \${at.text}\`, "检查拼写，用 function 在最外层定义这个函数。");
            if (arity !== expr.args.length)
              fail(
                at,
                "type",
                \`\${at.text} 需要 \${arity} 个参数，这里给了 \${expr.args.length} 个\`,
                "把调用括号里的值和定义时的参数名一一对应。"
              );
            for (const arg of expr.args)
              expect(arg.at, infer(arg, depth + 1), "num", "小岛语函数只接收数字参数。");
            return "num";
          }
        }
      }
      function visit(statement) {
        const { at } = statement;
        switch (statement.kind) {
          case "let":
            declare(at, infer(statement.value));
            break;
          case "set":
            expect(
              at,
              infer(statement.value),
              resolve(at),
              "赋值不能改变变量的类型。需要另一种类型时，请另取一个名字。"
            );
            break;
          case "print":
          case "discard":
            infer(statement.value);
            break;
          case "return":
            if (!fn) fail(at, "type", "return 只能写在函数里", "主程序想显示一个值时，请用 print(…)。");
            expect(at, infer(statement.value), "num", "小岛语函数要用 return 交回一个数字。");
            return true;
          case "block": {
            scopes.push(/* @__PURE__ */ new Map());
            const returns = sequence(statement.body);
            scopes.pop();
            return returns;
          }
          case "if":
          case "loop": {
            expect(
              statement.test.at,
              infer(statement.test),
              "bool",
              "条件要能回答是或否，例如 i <= 10 或 count != 0。"
            );
            if (statement.kind === "if") {
              const yes = visit(statement.yes);
              const no = statement.no ? visit(statement.no) : false;
              return yes && no;
            }
            visit(statement.body);
            if (statement.update) visit(statement.update);
            break;
          }
        }
        return false;
      }
      function sequence(statements) {
        let returns = false;
        for (const statement of statements) {
          if (visit(statement)) returns = true;
        }
        return returns;
      }
      for (const param of params) declare(param, "num");
      if (!sequence(body) && fn)
        fail(
          fn,
          "type",
          \`函数 \${fn.text} 有路径缺少 return\`,
          "想想条件不成立、循环一次也没执行时应该交回哪个数字。在函数末尾补上 return。"
        );
    }
    checkFrame(program.main);
    for (const fn of program.functions) checkFrame(fn.body, fn.at, fn.params);
    return slots;
  }

  // src/advanced/engine/hooks.ts
  var opcodes = Object.freeze({
    HALT: 0,
    PUSH: 1,
    TRUE: 2,
    FALSE: 3,
    LOAD: 4,
    STORE: 5,
    ADD: 6,
    SUB: 7,
    MUL: 8,
    DIV: 9,
    MOD: 10,
    NEG: 11,
    EQ: 12,
    NE: 13,
    LT: 14,
    LE: 15,
    GT: 16,
    GE: 17,
    NOT: 18,
    JMP: 19,
    JZ: 20,
    CALL: 21,
    RET: 22,
    PRINT: 23,
    POP: 24
  });
  var defaultHooks = {
    lookupScope(scopes, name) {
      for (let i = scopes.length - 1; i >= 0; i--) {
        if (scopes[i].includes(name)) return i;
      }
      return -1;
    },
    jumpIfFalse(flag, next, target) {
      return flag ? next : target;
    },
    bindArgs(names2, values) {
      if (names2.length !== values.length) throw new Error("参数个数不匹配");
      return values.slice();
    },
    binaryType(op, left, right) {
      if (left === "num" && right === "num") {
        if (["+", "-", "*", "/", "%"].includes(op)) return "num";
        if (["<", "<=", ">", ">=", "==", "!="].includes(op)) return "bool";
      }
      if (left === "bool" && right === "bool" && ["==", "!="].includes(op)) return "bool";
      throw new Error("运算符两边的类型不符合规则");
    },
    foldBinary(op, left, right) {
      let value;
      if (op === "+") value = left + right;
      else if (op === "-") value = left - right;
      else if (op === "*") value = left * right;
      else if (op === "/" && right !== 0) value = left / right;
      else if (op === "%" && right !== 0) value = left % right;
      else return null;
      return Number.isFinite(value) ? value : null;
    },
    opcode(name) {
      if (!Object.prototype.hasOwnProperty.call(opcodes, name)) throw new Error("不认识这条指令");
      return opcodes[name];
    }
  };

  // src/advanced/engine/bytecode.ts
  var names = [];
  for (const [name, code] of Object.entries(opcodes)) names[code] = name;
  var hasIndex = (op) => op === "LOAD" || op === "STORE" || op === "JMP" || op === "JZ" || op === "CALL";
  function encodeInstruction({ op, operand, arity }, opcode = opcodes[op]) {
    if (!Number.isInteger(opcode) || opcode < 0 || opcode > 255) throw new Error("操作码需要占一个字节");
    if (op === "PUSH") {
      if (operand === void 0 || !Number.isFinite(operand)) throw new Error("PUSH 需要一个有限的数字");
      const bytes = new Uint8Array(8);
      new DataView(bytes.buffer).setFloat64(0, operand, true);
      return [opcode, ...bytes];
    }
    if (hasIndex(op)) {
      if (operand === void 0 || !Number.isInteger(operand) || operand < 0 || operand > 65535)
        throw new Error("槽号或地址需要占两个字节");
      const bytes = [opcode, operand & 255, operand >>> 8];
      if (op === "CALL") {
        if (arity === void 0 || !Number.isInteger(arity) || arity < 0 || arity > 255)
          throw new Error("参数个数需要占一个字节");
        bytes.push(arity);
      }
      return bytes;
    }
    return [opcode];
  }
  function decodeInstruction(bytes) {
    const op = names[bytes[0]];
    if (!op) throw new Error("遇到了无效的操作码");
    const size = op === "PUSH" ? 9 : op === "CALL" ? 4 : hasIndex(op) ? 3 : 1;
    if (bytes.length !== size) throw new Error(\`\${op} 应有 \${size} 个字节\`);
    for (const b of bytes) {
      if (!Number.isInteger(b) || b < 0 || b > 255) throw new Error("遇到了无效的机器字节");
    }
    if (op === "PUSH") {
      const operand = new DataView(Uint8Array.from(bytes).buffer).getFloat64(1, true);
      if (!Number.isFinite(operand)) throw new Error("PUSH 中的数字超出范围");
      return { op, operand };
    }
    if (hasIndex(op)) {
      const operand = bytes[1] + bytes[2] * 256;
      if (op === "CALL") return { op, operand, arity: bytes[3] };
      return { op, operand };
    }
    return { op };
  }

  // src/advanced/engine/emit.ts
  var binaryOps = {
    "+": "ADD",
    "-": "SUB",
    "*": "MUL",
    "/": "DIV",
    "%": "MOD",
    "==": "EQ",
    "!=": "NE",
    "<": "LT",
    "<=": "LE",
    ">": "GT",
    ">=": "GE"
  };
  function emit(program, slots, hooks, optimize, snap) {
    const layout = { scopes: [], functions: /* @__PURE__ */ new Map() };
    const addresses = /* @__PURE__ */ new Map();
    const code = [];
    let visible = [];
    function add(at, op, operand, comment = "") {
      const draft = { at, op, operand, comment };
      code.push(draft);
      layout.scopes.push(visible);
      return draft;
    }
    function fold(expr) {
      if (expr.kind === "unary") return { ...expr, child: fold(expr.child) };
      if (expr.kind === "call") return { ...expr, args: expr.args.map(fold) };
      if (expr.kind !== "binary") return expr;
      const { at } = expr;
      const left = fold(expr.left);
      const right = fold(expr.right);
      if (left.kind === "literal" && typeof left.value === "number" && right.kind === "literal" && typeof right.value === "number" && ["+", "-", "*", "/", "%"].includes(at.text)) {
        const a = left.value, b = right.value;
        const value2 = callHook(at, "foldBinary", () => hooks.foldBinary(at.text, a, b));
        if (value2 !== null) {
          if (!Number.isFinite(value2)) badHook(at, "foldBinary");
          snap.folds.push({
            line: at.line,
            before: \`\${left.value} \${at.text} \${right.value}\`,
            after: String(value2)
          });
          return { kind: "literal", at, value: value2 };
        }
      }
      return { ...expr, left, right };
    }
    function expression(expr) {
      const { at } = expr;
      switch (expr.kind) {
        case "literal":
          if (typeof expr.value === "number") add(at, "PUSH", expr.value);
          else add(at, expr.value ? "TRUE" : "FALSE");
          break;
        case "read":
          add(at, "LOAD", slots.get(at), at.text);
          break;
        case "call":
          expr.args.forEach(expression);
          add(at, "CALL", void 0, at.text).arity = expr.args.length;
          break;
        case "unary":
          expression(expr.child);
          add(at, at.text === "-" ? "NEG" : "NOT");
          break;
        case "binary":
          expression(expr.left);
          expression(expr.right);
          add(at, binaryOps[at.text]);
          break;
      }
    }
    function value(expr) {
      expression(optimize ? fold(expr) : expr);
    }
    function statement(s) {
      const { at } = s;
      switch (s.kind) {
        case "let":
        case "set": {
          value(s.value);
          const slot = slots.get(at);
          if (s.kind === "let") visible = [...visible, { name: at.text, slot }];
          add(at, "STORE", slot, at.text);
          break;
        }
        case "return":
          value(s.value);
          add(at, "RET");
          return true;
        case "discard":
        case "print":
          value(s.value);
          add(at, s.kind === "print" ? "PRINT" : "POP");
          break;
        case "block": {
          const outer = visible;
          const returns = sequence(s.body);
          visible = outer;
          return returns;
        }
        case "if": {
          value(s.test);
          const skip = add(at, "JZ");
          const yesReturns = statement(s.yes);
          const done = s.no && !yesReturns ? add(at, "JMP") : void 0;
          skip.operand = code.length;
          const noReturns = s.no ? statement(s.no) : false;
          if (done) done.operand = code.length;
          return yesReturns && noReturns;
        }
        case "loop": {
          const condition = code.length;
          value(s.test);
          const exit = add(at, "JZ");
          statement(s.body);
          if (s.update) statement(s.update);
          add(at, "JMP", condition);
          exit.operand = code.length;
          break;
        }
      }
      return false;
    }
    function sequence(body) {
      for (const s of body) {
        if (statement(s)) return true;
      }
      return false;
    }
    sequence(program.main);
    add(program.end, "HALT");
    for (const fn of program.functions) {
      const name = fn.at.text;
      const params = fn.params.map((p) => p.text);
      addresses.set(name, code.length);
      layout.functions.set(code.length, { name, params });
      visible = params.map((name2, slot) => ({ name: name2, slot }));
      sequence(fn.body);
    }
    for (const draft of code) {
      const { op, at, comment, arity } = draft;
      if (op === "CALL") draft.operand = addresses.get(comment);
      const text = [op, draft.operand, arity].filter((x) => x !== void 0).join(" ");
      const byte = callHook(at, "opcode", () => hooks.opcode(op));
      if (!Number.isInteger(byte)) badHook(at, "opcode");
      try {
        const bytes = encodeInstruction(draft, byte);
        snap.instructions.push({ line: at.line, column: at.column, op, text, comment, bytes });
      } catch {
        fail(at, "emit", \`无法为 \${op} 编码\`, "检查 opcode 是否为每条指令返回正确的字节。");
      }
    }
    return layout;
  }

  // src/advanced/engine/vm.ts
  function decode(instruction) {
    let decoded;
    try {
      decoded = decodeInstruction(instruction.bytes);
    } catch {
      fail(instruction, "emit", \`无法读回指令 \${instruction.text}\`, "请检查 opcode 中的指令表顺序。");
    }
    if (decoded.op !== instruction.op)
      fail(
        instruction,
        "emit",
        \`\${instruction.op} 的编码被读成了 \${decoded.op}\`,
        "检查操作码表，注意从 0 开始编号。"
      );
    return decoded;
  }
  function execute(code, layout, hooks, trace, snap) {
    const frames = [{ name: "", resume: -1, locals: [], stack: [] }];
    let frame = frames[0];
    let pc = 0;
    function pop() {
      const result = frame.stack.pop();
      if (result === void 0)
        fail(snap.instructions[pc], "run", "栈上的值不够了", "检查跳转地址和函数调用前的参数。");
      return result;
    }
    function number() {
      const value = pop();
      if (typeof value !== "number")
        fail(snap.instructions[pc], "run", "栈顶不是数字", "检查二元运算的类型规则。");
      return value;
    }
    function flag() {
      const value = pop();
      if (typeof value !== "boolean")
        fail(snap.instructions[pc], "run", "栈顶不是布尔值", "检查条件的类型规则。");
      return value;
    }
    function record(next) {
      snap.stepCount++;
      if (!trace) return;
      if (snap.steps.length >= limits.trace) {
        snap.truncated = true;
        return;
      }
      const op = code[pc].op;
      const visible = layout.scopes[op === "CALL" ? next : op === "RET" ? next - 1 : pc];
      const locals = Object.fromEntries(visible.map(({ name, slot }) => [name, frame.locals[slot]]));
      snap.steps.push({
        line: snap.instructions[pc].line,
        pc,
        next,
        locals,
        stack: frame.stack.slice(),
        calls: frames.slice(1).map((f) => f.name),
        output: snap.output.slice()
      });
    }
    while (pc !== -1) {
      const at = snap.instructions[pc];
      if (snap.stepCount >= limits.steps)
        fail(
          at,
          "limit",
          "执行的步数太多了",
          \`已在 \${limits.steps} 步后停止。看看循环里的计数变量有没有前进，或换个小一点的输入。\`
        );
      const { op, operand = 0, arity = 0 } = code[pc];
      const stack = frame.stack;
      let next = pc + 1;
      switch (op) {
        case "HALT":
          next = -1;
          break;
        case "PUSH":
          stack.push(operand);
          break;
        case "TRUE":
        case "FALSE":
          stack.push(op === "TRUE");
          break;
        case "LOAD":
          if (frame.locals[operand] === void 0)
            fail(at, "run", "这个槽里还没有值", "检查变量第一次存入的位置。");
          stack.push(frame.locals[operand]);
          break;
        case "STORE":
          frame.locals[operand] = pop();
          break;
        case "POP":
          pop();
          break;
        case "NEG":
          stack.push(-number());
          break;
        case "NOT":
          stack.push(!flag());
          break;
        case "EQ":
        case "NE": {
          const right = pop();
          const left = pop();
          stack.push(op === "EQ" ? left === right : left !== right);
          break;
        }
        case "ADD":
        case "SUB":
        case "MUL":
        case "DIV":
        case "MOD":
        case "LT":
        case "LE":
        case "GT":
        case "GE": {
          const b = number();
          const a = number();
          if ((op === "DIV" || op === "MOD") && b === 0)
            fail(
              at,
              "run",
              op === "DIV" ? "不能除以 0" : "不能对 0 取余",
              "先看看右边的值怎么变成了 0，可以在运算前用 if 判断。"
            );
          let result;
          if (op === "ADD") result = a + b;
          else if (op === "SUB") result = a - b;
          else if (op === "MUL") result = a * b;
          else if (op === "DIV") result = a / b;
          else if (op === "MOD") result = a % b;
          else if (op === "LT") result = a < b;
          else if (op === "LE") result = a <= b;
          else if (op === "GT") result = a > b;
          else result = a >= b;
          if (typeof result === "number" && !Number.isFinite(result))
            fail(at, "run", "结果超出了范围", "请改用小一点的数字。");
          stack.push(result);
          break;
        }
        case "JMP":
          next = operand;
          break;
        case "JZ": {
          const condition = flag();
          const target = callHook(at, "jumpIfFalse", () => hooks.jumpIfFalse(condition, next, operand));
          if (target !== next && target !== operand) badHook(at, "jumpIfFalse");
          next = target;
          break;
        }
        case "CALL": {
          if (frames.length > limits.calls)
            fail(
              at,
              "limit",
              "函数调用的层数太多了",
              \`最多同时打开 \${limits.calls} 层调用。检查递归有没有接近停止条件。\`
            );
          const fn = layout.functions.get(operand);
          const values = stack.splice(stack.length - arity, arity);
          const args = callHook(at, "bindArgs", () => hooks.bindArgs(fn.params.slice(), values));
          if (!Array.isArray(args) || args.length !== arity || ![...args].every(Number.isFinite))
            badHook(at, "bindArgs");
          frame = { name: fn.name, resume: next, locals: args.slice(), stack: [] };
          frames.push(frame);
          next = operand;
          break;
        }
        case "RET": {
          const result = number();
          next = frame.resume;
          frames.pop();
          frame = frames[frames.length - 1];
          frame.stack.push(result);
          break;
        }
        case "PRINT":
          if (snap.output.length >= limits.output)
            fail(
              at,
              "limit",
              "输出区装不下了",
              \`最多打印 \${limits.output} 个值。可以只在循环结束后打印一次。\`
            );
          snap.output.push(pop());
          break;
      }
      if (frame.stack.length > limits.stack)
        fail(at, "limit", "栈上暂存的值太多了", "试着用变量把算式分成几段。");
      record(next);
      pc = next;
    }
  }

  // src/advanced/engine/index.ts
  function compileProgram(source, options = {}) {
    return processProgram(source, options, false);
  }
  function inspectProgram(source, options = {}) {
    return processProgram(source, options, true);
  }
  function processProgram(source, options, run) {
    const snap = {
      steps: [],
      stepCount: 0,
      truncated: false,
      instructions: [],
      output: [],
      symbols: [],
      folds: []
    };
    try {
      const hooks = { ...defaultHooks, ...options.hooks };
      const program = parseProgram(source);
      const slots = check(program, hooks, snap.symbols);
      const layout = emit(program, slots, hooks, options.optimize ?? false, snap);
      const code = snap.instructions.map(decode);
      if (run) execute(code, layout, hooks, options.trace ?? true, snap);
    } catch (error) {
      const problem = error;
      snap.error = problem?.stage && problem.line && problem.column && problem.message && problem.hint ? problem : {
        stage: "run",
        line: 1,
        column: 1,
        message: "编译器零件没有正常结束",
        hint: "请分开测试各个零件，检查它们是否遵守接口约定。"
      };
    }
    return snap;
  }
  return __toCommonJS(index_exports);
})();
`,P=[{asm:"mov eax, 7",options:["05 07 00 00 00","B8 00 00 00 07","B8 07 00 00 00"],expected:"B8 07 00 00 00"},{asm:"add eax, 5",options:["05 05 00 00 00","B8 05 00 00 00","05 00 00 00 05"],expected:"05 05 00 00 00"},{asm:"ret",options:["05","C3","B8"],expected:"C3"}];function H(s,e){const[t,...c]=s.split(" ").map(o=>parseInt(o,16));if(t===195)return{value:e,note:"返回调用处"};if(c.length!==4)return{value:e,note:"这条指令还需要 4 个字节的立即数。"};const l=new DataView(Uint8Array.from(c).buffer).getUint32(0,!0);return{value:t===184?l:e+l>>>0,note:l>255?"把高位写在前面，读到的数会变成 "+l+"。低位要放在前面。":t===184?"B8 把新数字直接写入 EAX。":"05 把数字加到原有的 EAX 上。"}}function xn({lesson:s}){const{finish:e}=S(),[t,c]=f.useState(0),[l,a]=f.useState(""),o=P[t],p=P.slice(0,t).reduce((r,i)=>H(i.expected,r).value,0),d=new Uint8Array(4);return new DataView(d.buffer).setUint32(0,p,!0),n.jsxs("div",{className:"native",children:[n.jsxs("div",{className:"chip-panel",children:[n.jsxs("h3",{children:[n.jsx(mn,{size:19})," x86-64 · EAX 模拟器"]}),n.jsxs("div",{className:"chip-data",children:[n.jsx("strong",{children:"EAX"}),n.jsx("div",{children:Array.from(d).reverse().map((r,i)=>n.jsx("code",{children:rn(r)},i))}),n.jsxs("b",{children:["= ",p]})]}),n.jsx("small",{children:"寄存器按高位在左显示，初值设为 0。下面的立即数按低位在前写入。"})]}),n.jsx("div",{className:"byte-board",children:P.map(({asm:r,expected:i},h)=>n.jsxs("div",{className:h===t?"active":"",children:[n.jsx("code",{children:r}),n.jsx("code",{children:h<t?i:i.replace(/[A-F0-9]{2}/g,"··")}),h<t&&n.jsx(U,{size:17})]},h))}),o?n.jsxs(n.Fragment,{children:[n.jsxs("p",{children:["为 ",n.jsx("code",{children:o.asm})," 选一段机器码"]}),n.jsx("div",{className:"binary-choices",children:o.options.map(r=>n.jsx("button",{className:l===r?"mistake":"",onClick:()=>{if(r!==o.expected){a(r);return}a(""),c(t+1),t+1===P.length&&e(s.id)},children:r},r))}),l&&n.jsxs("p",{className:"failure",role:"status",children:[H(l,p).note," 再核对动作和字节顺序。"]})]}):n.jsx(A,{lesson:s}),t>0&&n.jsxs("button",{className:"mode-link",onClick:()=>{a(""),c(0)},children:[n.jsx(q,{size:17}),"重新排列"]})]})}const kn=f.lazy(()=>F(()=>import("./Editor-CJZHtZWc.js"),__vite__mapDeps([0,1,2,3]),import.meta.url)),bn=f.lazy(()=>F(()=>import("./ProjectTrial-BGLBJa-8.js"),__vite__mapDeps([4,1,2,5,6,7,8,9,10]),import.meta.url));function gn({a:s,lesson:e}){const{finish:t}=S(),[c,l]=f.useState(),a=c===s.answer,[o,u]=f.useState();return n.jsxs(n.Fragment,{children:[!a&&n.jsx(an,{source:s.source}),n.jsx("div",{className:"adv-answers",children:s.options.map(([p],d)=>n.jsxs("button",{disabled:a,"aria-pressed":c===d,className:c===d?a?"right":"wrong":"",onClick:()=>{l(d),d===s.answer&&(t(e.id),u(J(s.source,{optimize:s.optimize})))},children:[n.jsx("b",{children:String.fromCharCode(65+d)}),n.jsx("span",{children:n.jsx($,{children:p})})]},d))}),c!==void 0&&n.jsxs("div",{className:a?"prediction-ok":"try-again",role:"status",children:[n.jsx(W,{size:18}),n.jsx("p",{children:n.jsx($,{children:s.options[c][1]})})]}),a&&o&&n.jsxs(n.Fragment,{children:[n.jsx(A,{lesson:e}),n.jsx("p",{className:"pro-tip",children:"再看一遍实际过程，核对你刚才的推理。"}),n.jsx(B,{snap:o,source:s.source,initialTab:e.chapter===11?3:0})]})]})}function yn(){const{progress:s}=S(),e=on();return n.jsxs("div",{className:"contracts",children:[n.jsxs("div",{className:"parts-group",children:[n.jsxs("p",{children:["已通过的零件 ",e.filter(t=>s.solved[`level${t.id}`]).length," / 6 · 点名字重做单关"]}),n.jsx("div",{children:e.map(({id:t,exercise:c})=>{const l=!!s.solved[`level${t}`];return n.jsxs("a",{href:Y(t),className:l?"part done":"part",children:[l&&n.jsx(U,{size:13}),c.fn]},t)})})]}),n.jsxs("details",{children:[n.jsxs("summary",{children:["六个零件怎么接到框架里？ ",n.jsx(z,{size:17})]}),n.jsx("p",{children:"每次验收都会把下面六个函数交给课程提供的编译器框架。缺少的零件先载入未完成的练习，单关通过后点「重新组装」载入最新代码。"}),e.map(({exercise:t,id:c})=>n.jsxs("div",{className:"part-contract",children:[n.jsx("code",{children:t.reference.split("{")[0]}),n.jsx("p",{children:t.cases[0].rejects?"无效输入应主动报错":JSON.stringify(t.cases[0].args)+" → "+JSON.stringify(t.cases[0].expected)})]},c)),n.jsx("p",{children:"想独立重写？可以换成白纸草稿。请先在学习护照里备份现有代码。"})]})]})}function vn({outcome:s,lesson:e,optimize:t,code:c,locate:l}){const{samples:a,ok:o,missing:u}=s,p=a.findIndex(m=>!m.ok),[d,r]=f.useState(Math.max(0,p)),i=a[d],h=i.snap.error,y=i.sample.prefix,w=y===void 0?0:y.split(/\r\n?|\n|\u2028|\u2029/).length,b=(h?.line??0)-w,_=b>0&&b<=c.split(/\r\n?|\n|\u2028|\u2029/).length,v=f.useMemo(()=>d===0?i.snap:J(i.program,{optimize:t}),[d,i,t]);return n.jsxs("div",{className:"test-area",children:[n.jsxs("div",{role:"status",className:o?"test-status success-color":"test-status",children:[n.jsx("strong",{children:o?"全部通过":"还需要调整"}),n.jsxs("b",{children:[a.filter(m=>m.ok).length," / ",a.length," 组输出"]})]}),!o&&n.jsxs("div",{className:"failure",children:[p>=0&&n.jsxs("p",{children:["第 ",p+1," 组 ·"," ",a[p].snap.error?dn(a[p].snap.error):"期望 "+JSON.stringify(a[p].sample.output)+"，实际 "+JSON.stringify(a[p].snap.output)]}),u.length>0&&n.jsxs("p",{children:["这关还需要用到 ",u.join("、"),"。"]}),n.jsx("p",{children:"点下方的样例查看完整程序。行号包含练习提供的代码。"})]}),n.jsx("div",{className:"sample-strip",children:a.map((m,k)=>n.jsxs("button",{className:m.ok?"good":"","aria-pressed":k===d,onClick:()=>r(k),children:[m.ok?"✓":"×"," ",m.sample.label??"样例 "+(k+1)]},k))}),n.jsxs("p",{className:"pro-tip",children:["预期输出 ",n.jsx("code",{children:JSON.stringify(i.sample.output)})]}),n.jsx(B,{source:i.program,snap:v,initialTab:e.chapter===10?2:0,errorAction:h&&(_?n.jsxs("button",{className:"trace-fix",onClick:()=>l(b,h.column),children:["去修改编辑器第 ",b," 行"]}):n.jsx("p",{children:"这行由练习自动添加。请检查你写的代码是否满足样例要求。"}))},d),o&&n.jsx(A,{lesson:e})]})}function jn({lesson:s,a:e}){const{progress:t,saveError:c,edit:l,finish:a}=S(),o=`level${s.id}`,u=e.kind==="project",p=e.kind==="program",d=u?D(t.solved):e.starter,r=t.drafts[o]??d,[i,h]=f.useState(),y=f.useRef(null),[w,b]=f.useState(),[_,v]=f.useState(!1),[m,k]=f.useState(),O=f.useRef(null);f.useEffect(()=>()=>O.current?.abort(),[]);function C(){O.current?.abort(),v(!1),h(void 0),b(void 0)}function I(x){C(),l(o,x)}const L=i&&!i.report.issue&&i.checks.length===i.report.results.length&&i.report.results.every(x=>x.ok);async function T(){if(_)return;if(C(),p){const E=cn(e,r);b(E),E.ok&&(l(o,r),a(s.id,{task:o,code:r}));return}const x=new AbortController;O.current=x,v(!0);const j=u?ln():pn(e),N=await sn(r,j,x.signal,u?hn+`
`+un:"");x.signal.aborted||(v(!1),h({checks:j,report:N}),!N.issue&&j.length===N.results.length&&N.results.every(E=>E.ok)&&(l(o,r),a(s.id,{task:o,code:r})))}const M=u?"重新组装":"重置代码",R=m==="blank"?"从白纸重写":M,g=p?e.samples[0]:null;return n.jsxs(n.Fragment,{children:[u&&n.jsx(yn,{}),g&&n.jsxs("div",{className:"harness",children:[n.jsx("b",{children:"样例 1 · 编辑器外自动加上"}),g.prefix&&n.jsxs("div",{children:["开头 ",n.jsx("code",{children:g.prefix})]}),g.suffix&&n.jsxs("div",{children:["结尾 ",n.jsx("code",{children:g.suffix})]}),n.jsxs("div",{children:["应输出 ",n.jsx("code",{children:JSON.stringify(g.output)})]})]}),e.kind==="part"&&n.jsxs("p",{className:"pro-tip",children:["试试看"," ",n.jsxs("code",{children:[e.fn,"(",e.cases[0].args.map(x=>JSON.stringify(x)).join(", "),")"]})," ","→ ",n.jsx("code",{children:e.cases[0].rejects?"主动报错":JSON.stringify(e.cases[0].expected)})]}),n.jsxs("div",{className:"editor-box",children:[n.jsxs("div",{className:"editor-head",children:[n.jsxs("span",{children:[n.jsx(fn,{size:15}),p?"main.island":u?"my-island.js":e.fn+".js"]}),n.jsxs("button",{onClick:()=>k("reset"),disabled:r===d,children:[u?n.jsx(nn,{size:15}):n.jsx(X,{size:15}),M]})]}),n.jsx(kn,{ref:y,value:r,label:p?"小岛语练习编辑器":"JavaScript 练习编辑器",onChange:I,onRun:T})]}),n.jsxs("div",{className:"run-row",children:[n.jsxs("div",{children:[n.jsx("strong",{children:c?"仅当前页面可用":t.drafts[o]!==void 0?"草稿已保存":p?"小岛语练习":"JavaScript 练习"}),n.jsx("small",{children:"Ctrl / ⌘ + Enter 运行测试"})]}),_?n.jsxs("button",{className:"button",onClick:C,children:[n.jsx(en,{size:16}),"停止"]}):n.jsxs("button",{className:"button yellow",onClick:T,children:[n.jsx(Q,{size:16,fill:"currentColor"}),"运行测试"]})]}),u&&n.jsx("button",{className:"mode-link",onClick:()=>k("blank"),children:"从白纸重写"}),w&&n.jsx(vn,{outcome:w,code:r,locate:(x,j)=>y.current?.locate(x,j),lesson:s,optimize:e.kind==="program"&&e.optimize}),i&&n.jsx(tn,{...i}),L&&n.jsx(A,{lesson:s}),L&&u&&n.jsx(f.Suspense,{fallback:n.jsx("p",{children:"正在准备试运行和下载…"}),children:n.jsx(bn,{code:r})}),!u&&n.jsxs("details",{className:"reference",children:[n.jsxs("summary",{children:["卡住了？对照参考写法 ",n.jsx(z,{size:16})]}),n.jsx("p",{children:"先说说哪一行会改变结果，合上参考再试一遍。"}),n.jsx("pre",{children:n.jsx("code",{children:e.reference})})]}),m&&n.jsxs(K,{title:R,close:()=>k(void 0),children:[n.jsxs("p",{children:[m==="blank"?"只保留六个函数签名的提示。":u?"用已经通过的零件重新组装。":"恢复这关的初始代码。","这会替换当前草稿。已获得的星星和通过的零件都会保留。"]}),n.jsxs("div",{className:"backup-buttons",children:[n.jsx("button",{className:"button ghost",onClick:()=>k(void 0),children:"取消"}),n.jsxs("button",{className:"button primary",onClick:()=>{I(m==="blank"?D({},!0):d),k(void 0)},children:["确认",R]})]})]})]})}function wn({lesson:s}){const e=s.activity,t=e.kind==="predict"?"读程序 · 先猜再验证":e.kind==="program"?"小岛语 · 编写程序":e.kind==="native"?"指令编码 · 动手模拟":e.kind==="project"?"JavaScript · 进阶联调":"JavaScript · 制作零件";return n.jsxs("div",{className:"panel coding-desk advanced-desk",children:[n.jsxs("div",{className:"task-goal",children:[n.jsx(Z,{size:20}),t]}),n.jsx("p",{className:"challenge-prompt",children:n.jsx($,{children:s.goal})}),e.kind==="predict"?n.jsx(gn,{a:e,lesson:s}):e.kind==="native"?n.jsx(xn,{lesson:s}):e.kind==="program"||e.kind==="part"||e.kind==="project"?n.jsx(jn,{lesson:s,a:e}):null]})}const Sn=Object.freeze(Object.defineProperty({__proto__:null,default:wn},Symbol.toStringTag,{value:"Module"}));export{Sn as A,hn as c};
