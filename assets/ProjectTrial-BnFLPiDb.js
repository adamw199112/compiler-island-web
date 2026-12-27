import{u as k,a as o,j as n,y as v,V as b,X as h}from"./index-dqVQd1VM.js";import{c as p}from"./AdvancedDesk-C0yvGWNw.js";import C,{runtimeLicense as N}from"./_virtual_island-runner-CONiGd2Q.js";import{t as S}from"./Report-DXmrsxmc.js";import{s as g,b as L,e as z,a as P,g as O,h as _,f as I}from"./advanced-Dm-Q_wKZ.js";import"./desk-BgvZs7g7.js";const J=`<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; worker-src blob:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    />
    <title>我的进阶编译器 · 编译器小岛</title>
    <style>
      * {
        box-sizing: border-box;
      }
      body {
        background: #fffdf4 radial-gradient(#d9e3d7 1px, transparent 1px) 0 0/18px 18px;
        color: #192f3e;
        font:
          16px/1.7 'PingFang SC',
          'Microsoft YaHei',
          sans-serif;
        margin: 0 auto;
        width: min(92%, 830px);
        padding: 40px 0;
      }
      h1 {
        font-size: clamp(24px, 5vw, 34px);
        margin: 0;
      }
      h1 span {
        background: linear-gradient(transparent 73%, #ffdb58 73%);
      }
      h2,
      label {
        font-size: 17px;
        font-weight: 800;
        margin: 0;
      }
      article {
        background: #fffefa;
        box-shadow: 0 4px #c3d3c9;
        padding: clamp(12px, 3vw, 23px);
        border: 2px solid #192f3e;
        border-radius: 17px;
        margin: 15px 0;
      }
      textarea,
      pre {
        font: 15px/1.6 monospace;
        tab-size: 2;
        width: 100%;
        background: #172f42;
        color: #fff;
        border: 0;
        border-radius: 11px;
        padding: 13px;
        margin: 12px 0;
        overflow: auto;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        display: block;
        max-height: 360px;
      }
      button {
        font: inherit;
        font-weight: 800;
        padding: 8px 19px;
        background: #ffcf3d;
        border-radius: 10px;
        border: 2px solid;
        box-shadow: 0 3px #192f3e;
        cursor: pointer;
      }
      button:disabled {
        opacity: 0.6;
      }
      output {
        display: block;
        white-space: pre-wrap;
        font: 700 20px/1.6 monospace;
        overflow-wrap: anywhere;
        background: #dcf3e9;
        color: #13604d;
        padding: 9px 14px;
        border-radius: 10px;
        margin: 12px 0;
      }
      output.bad {
        background: #ffe8db;
        color: #7e321e;
      }
      summary {
        cursor: pointer;
        color: #106854;
        font-weight: 700;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
      }
      p {
        font-size: 14px;
        color: #4c616a;
      }
    </style>
  </head>
  <body>
    <h1>我的<span>进阶编译器</span></h1>
    <p>
      编译器小岛 · 我写的六个零件和课程提供的编译框架一起工作。输入小岛语程序，看看它发出了哪些指令。
    </p>
    <article>
      <label for="source">小岛语程序</label>
      <textarea id="source" rows="7" maxlength="4096" spellcheck="false"></textarea>
      <div class="row">
        <button id="submit">编译运行</button
        ><label><input type="checkbox" id="opt" checked />开启常量折叠</label>
      </div>
    </article>
    <article>
      <h2>程序输出</h2>
      <output></output>
      <details open>
        <summary>栈机指令与十六进制字节</summary>
        <pre id="listing"></pre>
      </details>
    </article>
    <article>
      <details>
        <summary>我写的六个函数</summary>
        <pre id="student"></pre>
      </details>
    </article>
    <details>
      <summary>运行环境许可</summary>
      <pre id="license"></pre>
    </details>
    <script type="application/json" id="data">
      __ISLAND__
    <\/script>
    <script>
      const el = (id) => document.getElementById(id)
      const data = JSON.parse(el('data').textContent),
        output = document.querySelector('output')
      el('student').textContent = data.code
      el('license').textContent = data.runtimeLicense
      el('source').value = data.sumProgram
      function run() {
        const source = el('source').value
        const opt = el('opt').checked
        el('submit').disabled = true
        output.textContent = '编译中…'
        output.className = ''
        el('listing').textContent = ''
        const url = URL.createObjectURL(new Blob([data.worker], { type: 'text/javascript' }))
        let w, timer
        function end(error, values) {
          clearTimeout(timer)
          if (w) w.terminate()
          URL.revokeObjectURL(url)
          el('submit').disabled = false
          if (error) {
            output.className = 'bad'
            output.textContent = error
            return
          }
          output.textContent = values.join('\\n') || '程序结束，没有打印。'
        }
        try {
          w = new Worker(url)
          timer = setTimeout(() => end('运行时间过长。请检查循环与递归。'), 5000)
          w.onerror = () => end('运行环境没有启动。请用支持 WebAssembly 的现代浏览器打开。')
          w.onmessage = ({ data: r }) => {
            const [out, rows] = r.results
            const problem = r.issue || out?.issue || rows?.issue
            if (problem) return end(problem)
            try {
              const values = JSON.parse(out.actual)
              try {
                el('listing').textContent = JSON.parse(rows.actual)
                  .map(
                    ([text, bytes], i) =>
                      i +
                      '   ' +
                      text +
                      '    ' +
                      bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' '),
                  )
                  .join('\\n')
              } catch {
                el('listing').textContent = '此程序的指令表太长，试试更短的输入。'
              }
              end(null, values)
            } catch {
              end('编译器返回了不能显示的结果。')
            }
          }
          w.postMessage({
            code: data.code,
            runtime: data.core + '\\n' + data.glue,
            checks: ['runProgram', 'listProgram'].map((fn) => ({ fn, args: [source, opt] })),
          })
        } catch {
          end('浏览器无法启动运行环境。')
        }
      }
      el('submit').onclick = run
      el('source').onkeydown = (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !el('submit').disabled) run()
      }
      run()
    <\/script>
  </body>
</html>
`;function M(e){const i=JSON.stringify({code:e,glue:I,worker:C,core:p,runtimeLicense:N,sumProgram:g}).replaceAll("<","\\u003c");return J.replace("__ISLAND__",()=>i)}function D({code:e}){const{progress:i,edit:w}=k(),a=i.drafts.projectInput??g,[r,m]=o.useState(!1),[t,l]=o.useState(),x=o.useRef(null);o.useEffect(()=>()=>x.current?.abort(),[]);async function y(){if(r)return;const s=x.current=new AbortController;m(!0);const f=P(a,{optimize:!0,trace:!1}),c=await S(e,[{fn:"runIsland",args:[a],expected:f.output},{fn:"compileBytes",args:[a],expected:f.instructions.flatMap(j=>j.bytes)}],s.signal,p+`
`+O);if(s.signal.aborted)return;m(!1);const[u,d]=c.results;c.issue||!u?.ok||!d?.ok?l({value:c.issue??u?.issue??d?.issue??"输出或字节与参照程序不同，请检查六个零件。",bad:!0}):l({value:JSON.parse(u.actual).map(String).join(" · ")||"程序结束，没有打印。",bytes:JSON.parse(d.actual).map(_).join(" ")})}return n.jsxs("div",{className:"trial adv-trial",children:[n.jsx("h3",{children:"试运行你的进阶编译器"}),n.jsx("p",{children:"这段小岛语会交给你的六个函数和课程框架。改一改上限，试试另一份订单。"}),n.jsx("textarea",{rows:6,"aria-label":"用我的编译器运行小岛语",value:a,disabled:r,spellCheck:!1,maxLength:L.source,onChange:s=>{w("projectInput",s.target.value),l(void 0)}}),n.jsxs("button",{className:"button primary",disabled:r,onClick:y,children:[n.jsx(v,{size:15}),r?"运行中…":"运行我的程序"]}),t&&n.jsxs(n.Fragment,{children:[n.jsx("p",{role:"status",className:t.bad?"bad":"",children:t.value}),t.bytes&&n.jsxs("details",{children:[n.jsx("summary",{children:"生成的字节码"}),n.jsx("code",{children:t.bytes})]})]}),n.jsxs("div",{className:"export-actions",children:[n.jsxs("button",{className:"button yellow",onClick:()=>h("island-compiler.html",M(e),"text/html;charset=utf-8"),children:[n.jsx(b,{size:16}),"下载进阶双击版 HTML"]}),n.jsxs("button",{className:"button yellow",onClick:()=>h("island-compiler.mjs",z(e,p),"text/javascript;charset=utf-8"),children:[n.jsx(b,{size:16}),"下载进阶源码 MJS"]})]}),n.jsxs("p",{children:["HTML 双击就能用。源码包含你写的函数和课程框架。安装 Node.js 后可运行"," ",n.jsx("code",{children:"node island-compiler.mjs --file demo.island"}),"，只执行你了解的代码。"]})]})}export{D as default};
