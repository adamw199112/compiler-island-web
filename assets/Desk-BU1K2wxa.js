import{u as H,H as L,a as l,j as n,J as k,F as R,W as T,R as O,z as V,E as A,w as E,K as J,M as F,N as U,O as y,C as P,h as W,Q as B,V as K,X as M,Y as S,i as Y,Z as q,$ as X}from"./index-QeRvHq5V.js";import{W as Q,S as Z,R as $,c as G,a as _,e as I}from"./Report-_QQa0o99.js";import nn from"./Editor-B8J0PpHB.js";import en,{runtimeLicense as tn}from"./_virtual_island-runner-CONiGd2Q.js";import{F as sn}from"./desk-9-CZBdVR.js";import"./editor-DVZQKfw3.js";const rn='<svg xmlns="http://www.w3.org/2000/svg" width="54" height="54" class="" aria-hidden="true" viewBox="0 0 42 42" shape-rendering="crispEdges"><g fill="#182f3c"><path d="M20 12V8h-5V6h-3V2h7v2h2v1h2V3h2V1h7v5h-2v2h-4v1h-3v3z"></path><path d="M7 13h2v-2h24v2h2v2h2v5h2v8h-2v3h-2v2h-3v5h-2v2h-7v-4h-4v4h-7v-2h-2v-5H7v-2H5v-3H3v-8h2v-5h2z"></path></g><path fill="#87d644" d="M14 4h4v1h2v2h-4V6h-2zm10 2V5h2V3h4v2h-2v1h-2v1h-2z"></path><path fill="#039e71" d="M17 6h3v1h-3zm9-1h3v1h-3zm-2 1h2v1h-2z"></path><path fill="#e28e2a" d="M7 15h2v-2h24v2h2v16h-3v2H10v-2H7z"></path><path fill="#ffd055" d="M7 15h2v-2h23v2h2v14h-2v2H9v-2H7z"></path><path fill="#fff1a4" d="M9 13h21v1H12v1H9v4H7v-4h2z"></path><path fill="#182f3c" d="M12 16h18v2h2v10h-2v2H12v-2h-2V18h2z"></path><path fill="#284759" d="M12 18h18v2H14v3h-2z"></path><path fill="#fffdea" d="M15 20h3v5h-3zm9 0h3v5h-3z"></path><path fill="#ff946e" d="M12 25h3v2h-3zm15 0h3v2h-3z"></path><path fill="#b5f9cd" d="M19 25h1v1h2v-1h1v2h-4z"></path><path fill="#fbbb3b" d="M5 22h1v4H5zm31 0h1v4h-1zM12 33h18v1H12zm0 2h5v3h-5zm13 0h5v3h-5z"></path><path fill="#fff4c1" d="M12 35h5v1h-5zm13 0h5v1h-5z"></path></svg>',on=`<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; worker-src blob:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    />
    <title>我的算式编译器 · 编译器小岛</title>
    <style>
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        background: #fffdf4 radial-gradient(#dae4d6 1px, transparent 1px) 0 0 / 18px 18px;
        color: #192f3e;
        font:
          16px/1.7 'PingFang SC',
          'Noto Sans CJK SC',
          'Microsoft YaHei',
          sans-serif;
      }
      main {
        margin: clamp(22px, 6vw, 66px) auto;
        max-width: 750px;
        width: 92%;
      }
      header,
      form,
      .heading,
      .pair {
        display: flex;
        align-items: center;
        gap: 13px;
      }
      h1,
      h2,
      p {
        margin: 0;
      }
      h1 {
        font-size: clamp(22px, 4.5vw, 33px);
        letter-spacing: -0.04em;
      }
      p {
        font-size: 14px;
        color: #51665f;
      }
      section,
      details {
        background: #fffefa;
        border: 2px solid #192f3e;
        border-radius: 17px;
        box-shadow: 0 4px #c3d3c9;
        padding: 22px;
        margin-top: 22px;
      }
      form {
        margin: 9px 0 20px;
      }
      label,
      h2,
      summary {
        font-size: 15px;
        font-weight: 800;
      }
      input,
      button {
        font: inherit;
        color: inherit;
        padding: 9px 15px;
        border-radius: 11px;
        border: 2px solid #192f3e;
        min-height: 50px;
      }
      input {
        flex: 1;
        font-size: 18px;
        min-width: 0;
        font-family: monospace;
      }
      button {
        background: #ffda42;
        font-weight: 800;
        box-shadow: 0 3px #192f3e;
        cursor: pointer;
      }
      button:active {
        transform: translateY(2px);
        box-shadow: none;
      }
      button:disabled {
        opacity: 0.6;
      }
      .pair {
        align-items: stretch;
      }
      .heading {
        padding: 14px 19px;
        background: #192f3e;
        color: white;
        border-radius: 10px;
        justify-content: space-between;
        margin-top: 17px;
      }
      output {
        font-weight: bold;
        font-size: 23px;
        text-align: right;
        color: #ffdf76;
      }
      output.bad {
        font: 14px/1.55 sans-serif;
        color: #ffd7b7;
      }
      .step {
        padding: 15px 16px;
        background: #edf7ed;
        border-radius: 11px;
        min-width: 0;
        flex: 1;
      }
      .step h2 {
        color: #096956;
        margin-bottom: 8px;
      }
      .step code {
        display: block;
        padding: 3px 0;
        line-height: 1.8;
        font-size: 15px;
      }
      .step:last-child {
        background: #fff2cb;
      }
      .step:last-child h2 {
        color: #804713;
      }
      .instructions {
        background: #eaf2f5;
        padding: 15px 16px;
        border-radius: 11px;
        margin-top: 13px;
      }
      .instructions div {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 10px;
      }
      .instructions code {
        background: #fffefa;
        border-radius: 7px;
        box-shadow: 0 2px #c4d6db;
        padding: 4px 8px;
        font-size: 14px;
      }
      summary {
        cursor: pointer;
      }
      details {
        padding: 15px 21px;
      }
      pre {
        max-height: 55vh;
        overflow: auto;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        background: #192f3e;
        color: #dcf4ed;
        padding: 16px;
        font-size: 14px;
        border-radius: 11px;
      }
      code,
      output {
        overflow-wrap: anywhere;
      }
      footer {
        margin-top: 19px;
        text-align: center;
        font-size: 13px;
        color: #49665b;
      }
      @media (max-width: 560px) {
        .pair {
          flex-direction: column;
        }
        section,
        details {
          padding: 16px;
        }
        header svg {
          width: 46px;
          flex-shrink: 0;
        }
        form {
          gap: 8px;
        }
        button,
        input {
          padding: 7px 11px;
        }
        p {
          font-size: 13px;
        }
        .heading {
          align-items: flex-start;
        }
        .heading span {
          white-space: nowrap;
        }
        output {
          font-size: 18px;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <header>
        __MASCOT__
        <div>
          <h1>我的算式编译器</h1>
          <p>这是我在编译器小岛上写的作品。试着改一道题吧。</p>
        </div>
      </header>
      <section>
        <label for="source">小岛语算式</label>
        <form id="task">
          <input id="source" type="text" value="2 + 3 * 4" maxlength="80" spellcheck="false" /><button
            id="submit"
            type="submit"
          >
            运行
          </button>
        </form>
        <div class="pair">
          <div class="step">
            <h2>01　词块</h2>
            <code id="words"></code>
          </div>
          <div class="step">
            <h2>02　语法树</h2>
            <code id="tree"></code>
          </div>
        </div>
        <div class="instructions">
          <h2>03　生成的指令</h2>
          <div id="code"></div>
        </div>
        <div class="heading">
          <span>04　执行结果</span><output id="result" aria-live="polite">准备中</output>
        </div>
      </section>
      <details>
        <summary>查看我写的 JavaScript 代码</summary>
        <pre id="student" tabindex="0"></pre>
      </details>
      <details>
        <summary>关于这个作品</summary>
        <p>
          在浏览器里离线运行。输入可以包含非负整数、英文括号、空格和 + - *
          /。数字代表压栈，运算时先取右边的数，再取左边的数。这里的各步都调用作品里的函数。
        </p>
        <pre id="license" tabindex="0"></pre>
      </details>
      <footer>编译器小岛 · 毕业作品</footer>
    </main>
    <script id="bundle" type="application/json">
      __CONTENTS__
    <\/script>
    <script>
      const byId = (id) => document.getElementById(id)
      const { code, engine, runtimeLicense } = JSON.parse(byId('bundle').textContent)
      byId('student').textContent = code
      byId('license').textContent = runtimeLicense
      const output = byId('result')
      function run(event) {
        event?.preventDefault()
        const source = byId('source').value
        byId('submit').disabled = true
        byId('source').disabled = true
        byId('code').replaceChildren()
        byId('tree').textContent = byId('words').textContent = '—'
        output.className = ''
        output.textContent = '运行中'
        const url = URL.createObjectURL(new Blob([engine], { type: 'text/javascript' }))
        let worker
        let timeout
        function finish(note, failed = false) {
          clearTimeout(timeout)
          worker?.terminate()
          URL.revokeObjectURL(url)
          byId('submit').disabled = false
          byId('source').disabled = false
          output.className = failed ? 'bad' : ''
          output.textContent = note
        }
        try {
          worker = new Worker(url)
          timeout = setTimeout(() => finish('运行超时，请检查循环。', true), 5000)
          worker.onerror = () => finish('无法启动运行环境，请换用支持 WebAssembly 的浏览器。', true)
          worker.onmessage = ({ data }) => {
            if (data.issue) {
              finish(data.issue, true)
              return
            }
            const [words, tree, instructions, answer] = data.results
            if (!words.issue) byId('words').textContent = words.actual
            if (!tree.issue) byId('tree').textContent = tree.actual
            if (!instructions.issue) {
              try {
                const items = JSON.parse(instructions.actual)
                for (const item of items) {
                  const chip = document.createElement('code')
                  chip.textContent = typeof item === 'number' ? 'PUSH ' + item : String(item)
                  byId('code').append(chip)
                }
              } catch {
                finish('生成的指令列表有误。', true)
                return
              }
            }
            const error = data.results.find((r) => r.issue)
            if (error) finish(error.issue, true)
            else finish(answer.actual)
          }
          const checks = ['tokenize', 'tree', 'compile', 'pipeline'].map((fn) => ({
            fn,
            args: [source],
          }))
          worker.postMessage({ code, checks })
        } catch {
          finish('运行环境无法启动。', true)
        }
      }
      byId('task').addEventListener('submit', run)
      run()
    <\/script>
  </body>
</html>
`;function an(i){const e=JSON.stringify({code:i,engine:en,runtimeLicense:tn}).replaceAll("<","\\u003c");return on.replace("__MASCOT__",()=>rn).replace("__CONTENTS__",()=>e)}const ln=[["tokenize(text)",'"12+3"','[12, "+", 3]'],["parse(tokens)",'[12, "+", 3]','["+", 12, 3]'],["emit(tree)",'["+", 12, 3]','[12, 3, "ADD"]'],["run(code)",'[12, 3, "ADD"]',"15"],["compile(source)",'"12+3"','[12, 3, "ADD"]']];function dn({assembly:i}){const{progress:e}=H();return n.jsxs("div",{className:"contracts",children:[i&&n.jsxs("div",{className:"parts-group",children:[n.jsxs("p",{children:["已通过的零件 ",y.filter(t=>e.solved[t]).length," / ",y.length," ","· 点名称去练习"]}),n.jsx("div",{children:y.map(t=>n.jsxs("a",{className:e.solved[t]?"part done":"part",href:W(B(t).id),children:[e.solved[t]&&n.jsx(P,{size:14}),t]},t))})]}),n.jsxs("details",{open:!i,children:[n.jsxs("summary",{children:["五个函数的约定 ",n.jsx(E,{size:15})]}),ln.map(([t,m,r])=>n.jsxs("div",{className:"contract-row",children:[n.jsx("strong",{children:t}),n.jsxs("code",{children:[m," → ",r]})]},t)),n.jsx("p",{children:"支持非负整数、空白、四则运算和英文括号。乘除优先，同级向左结合。数字表示压栈，运算用 ADD、SUB、MUL、DIV。"}),n.jsx("p",{children:"用 throw new Error(...) 主动拒绝非法字符、语法错误和除零。除零由 run 处理。使用普通函数声明，不需要 import 或 export。"})]})]})}function cn({task:i,code:e}){const[t,m]=l.useState("(12 + 3) * 4"),[r,p]=l.useState(),[d,u]=l.useState(!1),c=l.useRef(null);l.useEffect(()=>()=>c.current?.abort(),[]);async function o(){const s=Y(t);if(s.error&&s.error.stage!=="run"){p({out:s.error.message+"。"+s.error.hint,issue:!0});return}const v=c.current=new AbortController;u(!0);const{results:h,issue:b}=await _(i,e,[I("compile",t),I("pipeline",t)],v.signal);if(v.signal.aborted)return;if(u(!1),b||h.some(a=>a.issue||!a.ok)){p({out:b||h.find(a=>a.issue)?.issue||"这个新例子还没有通过。再检查一下指令和运算顺序。",issue:!0});return}const f=JSON.parse(h[0].actual);p({out:h[1].actual,code:f.map(q).join(" → ")})}return n.jsxs("div",{className:"trial",children:[n.jsx("h3",{children:"试运行你的编译器"}),n.jsxs("div",{className:"trial-row",children:[n.jsx("input",{type:"text","aria-label":"自定义测试算式",disabled:d,value:t,maxLength:K,onChange:s=>{p(void 0),m(s.target.value)},onKeyDown:s=>{s.key==="Enter"&&!d&&o()}}),n.jsx("button",{className:"button primary",onClick:o,disabled:d,children:d?"运行中":"运行"})]}),r&&n.jsxs("p",{role:"status",className:r.issue?"bad":"",children:[r.code&&n.jsx("code",{children:r.code})," ",r.issue?"":"结果为 ",r.out]}),n.jsxs("div",{className:"download-row",children:[n.jsxs("div",{className:"export-actions",children:[n.jsxs("button",{className:"button yellow",onClick:()=>S("my-compiler.html",an(e),"text/html;charset=utf-8"),children:[n.jsx(M,{size:17}),"下载双击版 HTML"]}),n.jsxs("button",{className:"button yellow",onClick:()=>S("my-compiler.mjs",X(e),"text/javascript;charset=utf-8"),children:[n.jsx(M,{size:17}),"下载源码 MJS"]})]}),n.jsxs("details",{children:[n.jsx("summary",{children:"下载后怎么运行？"}),n.jsx("p",{children:"双击 HTML 文件就能在浏览器里运行你的作品，里面也有你写的代码。MJS 是可复用的源文件，装过 Node.js 的电脑可以在文件所在目录的终端输入下面这行命令。"}),n.jsx("code",{children:'node my-compiler.mjs "8 - 3 * 2"'}),n.jsx("p",{children:"只运行自己写过或读懂的代码。"})]})]})]})}function vn({lesson:i,task:e}){const{progress:t,saveError:m,edit:r,finish:p}=H(),d=U(e),u=L(e,t.solved),c=t.drafts[e]??u,[o,s]=l.useState(),[v,h]=l.useState(!1),[b,f]=l.useState(!1),a=l.useRef(null);l.useEffect(()=>()=>a.current?.abort(),[]);const z=!!o&&!o.report.issue&&o.report.results.length===o.checks.length&&o.report.results.every(x=>x.ok);function C(x){a.current&&a.current.abort(),h(!1),r(e,x),s(void 0)}async function N(){if(v)return;const x=a.current=new AbortController,w=G(e);h(!0),s(void 0);const g=await _(e,c,w,x.signal);x.signal.aborted||(h(!1),s({checks:w,report:g}),!g.issue&&g.results.length===w.length&&g.results.every(D=>D.ok)&&(r(e,c),p(i.id,{task:e,code:c})))}const j=e==="assemble"?"重新组装":e==="final"?"清空草稿":"重置代码";return n.jsxs("div",{className:"panel coding-desk",children:[n.jsxs("div",{className:"task-goal",children:[n.jsx(R,{size:21}),"本关任务"]}),n.jsx("p",{className:"challenge-prompt",children:n.jsx(T,{children:i.goal})}),d?n.jsx(dn,{assembly:e==="assemble"}):k[e]&&n.jsxs("p",{className:"ready",children:["已提供 ",n.jsx("code",{children:k[e]?.join("、")}),"，可以直接调用。"]}),n.jsxs("div",{className:"editor-box",children:[n.jsxs("div",{className:"editor-head",children:[n.jsxs("span",{children:[n.jsx(sn,{size:16}),d?"my-compiler":e,".js"]}),n.jsxs("button",{onClick:()=>f(!0),disabled:c===u,children:[e==="assemble"?n.jsx(Q,{size:15}):n.jsx(O,{size:15}),j]})]}),n.jsx(nn,{value:c,onChange:C,onRun:N})]}),n.jsxs("div",{className:"run-row",children:[n.jsxs("div",{children:[n.jsx("strong",{children:m?"仅当前页面可用":t.drafts[e]!==void 0?"草稿已保存":"JavaScript 练习"}),n.jsx("small",{children:"Ctrl / ⌘ + Enter 运行测试"})]}),v?n.jsxs("button",{className:"button",onClick:()=>{a.current?.abort(),h(!1)},children:[n.jsx(Z,{size:15,fill:"currentColor"}),"停止"]}):n.jsxs("button",{className:"button yellow",onClick:N,children:[n.jsx(V,{size:16,fill:"currentColor"}),"运行测试"]})]}),o&&n.jsx($,{...o}),z&&n.jsx(A,{lesson:i}),z&&d&&n.jsx(cn,{code:c,task:e}),!d&&n.jsxs("details",{className:"reference",children:[n.jsxs("summary",{children:["卡住了？对照参考写法 ",n.jsx(E,{size:16})]}),n.jsx("p",{children:"先找出和你不同的那一步，合上代码后自己再写一次。"}),n.jsx("pre",{children:n.jsx("code",{children:J[e]})})]}),b&&n.jsxs(F,{title:j,close:()=>f(!1),children:[n.jsxs("p",{children:[e==="assemble"?"用各关最新通过的零件替换这份组装草稿，缺少的零件会用练习框架补齐。":"当前草稿会被初始内容替换。","已经获得的星星不会丢失。"]}),n.jsxs("div",{className:"backup-buttons",children:[n.jsx("button",{className:"button ghost",onClick:()=>f(!1),children:"取消"}),n.jsxs("button",{className:"button primary",onClick:()=>{C(u),f(!1)},children:["确认",j]})]})]})]})}export{vn as default};
