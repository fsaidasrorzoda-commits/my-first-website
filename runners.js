'use strict';
/* ECOCODE runners: everything needed to run code in the Try it / Code Lab page. */
(function () {
  const ECO = window.ECO = window.ECO || {};
  const CDN = 'https://cdn.jsdelivr.net/npm/';

  /* ---------- modes ---------- */
  const MODES = {
    web: { kind: 'web', label: 'HTML / CSS / JS', hl: 'html', ext: 'html' },
    react: { kind: 'web', label: 'React', hl: 'js', ext: 'jsx' },
    vue: { kind: 'web', label: 'Vue', hl: 'html', ext: 'vue' },
    bootstrap: { kind: 'web', label: 'Bootstrap', hl: 'html', ext: 'html' },
    tailwind: { kind: 'web', label: 'Tailwind CSS', hl: 'html', ext: 'html' },
    python: { kind: 'python', label: 'Python', hl: 'python', ext: 'py' },
    sql: { kind: 'sql', label: 'SQL', hl: 'sql', ext: 'sql' },
    cpp: { kind: 'remote', label: 'C++', hl: 'cpp', ext: 'cpp', lang: 'C++', file: 'prog.cc' },
    java: { kind: 'remote', label: 'Java', hl: 'clike', ext: 'java', lang: 'Java', file: 'prog.java' },
    csharp: { kind: 'remote', label: 'C#', hl: 'clike', ext: 'cs', lang: 'C#', file: 'prog.cs' },
    typescript: { kind: 'ts', label: 'TypeScript', hl: 'js', ext: 'ts' },
    node: { kind: 'remote', label: 'Node.js', hl: 'js', ext: 'js', lang: 'JavaScript', file: 'prog.js' },
    php: { kind: 'remote', label: 'PHP', hl: 'clike', ext: 'php', lang: 'PHP', file: 'prog.php' },
    ruby: { kind: 'remote', label: 'Ruby', hl: 'script', ext: 'rb', lang: 'Ruby', file: 'prog.rb' },
    go: { kind: 'goplay', label: 'Go', hl: 'clike', ext: 'go' },
    rust: { kind: 'remote', label: 'Rust', hl: 'clike', ext: 'rs', lang: 'Rust', file: 'prog.rs' },
    swift: { kind: 'remote', label: 'Swift', hl: 'clike', ext: 'swift', lang: 'Swift', file: 'prog.swift', link: 'https://swiftfiddle.com' },
    r: { kind: 'remote', label: 'R', hl: 'script', ext: 'R', lang: 'R', file: 'prog.R' },
    bash: { kind: 'remote', label: 'Bash / Linux', hl: 'script', ext: 'sh', lang: 'Bash script', file: 'prog.sh' },
    kotlin: { kind: 'kotlin', label: 'Kotlin', hl: 'clike', ext: 'kt' },
    json: { kind: 'json', label: 'JSON', hl: 'js', ext: 'json' },
    mongo: { kind: 'mongo', label: 'MongoDB', hl: 'js', ext: 'js' },
    git: { kind: 'git', label: 'Git', hl: 'script', ext: 'sh' },
    docker: { kind: 'docker', label: 'Docker', hl: 'script', ext: 'sh' },
    dart: { kind: 'none', label: 'Dart', hl: 'clike', ext: 'dart', link: 'https://dartpad.dev' }
  };

  const STARTERS = {
    web: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { font-family: Arial, sans-serif; padding: 20px; }\n  h1 { color: forestgreen; }\n  button { background: #8f00ff; color: white; border: 0; padding: 10px 16px; border-radius: 6px; }\n</style>\n</head>\n<body>\n  <h1>Hello, ECOCODE!</h1>\n  <p id="text">Change this code and click Run.</p>\n  <button onclick="document.getElementById(\'text\').innerHTML = \'You clicked the button!\'">Click me</button>\n  <script>\n    console.log("The page is ready");\n  </script>\n</body>\n</html>',
    react: 'function App() {\n  const [count, setCount] = React.useState(0);\n  return (\n    <div style={{ fontFamily: "Arial", padding: 20 }}>\n      <h1>Hello, React!</h1>\n      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>\n    </div>\n  );\n}',
    vue: '<script setup>\nconst title = "Hello, Vue!"\nconst count = ref(0)\n</script>\n\n<template>\n  <h1>{{ title }}</h1>\n  <button @click="count++">Clicked {{ count }} times</button>\n</template>',
    bootstrap: '<div class="container py-4">\n  <h1 class="text-success">Hello, Bootstrap!</h1>\n  <p class="lead">Bootstrap is loaded for you.</p>\n  <button class="btn btn-primary">Start</button>\n  <div class="alert alert-warning mt-3">This is an alert.</div>\n</div>',
    tailwind: '<div class="p-6 max-w-sm mx-auto bg-green-100 rounded-xl shadow">\n  <h1 class="text-2xl font-bold text-green-800">Hello, Tailwind!</h1>\n  <p class="text-gray-700 mt-2">Tailwind CSS is loaded for you.</p>\n  <button class="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg">Start</button>\n</div>',
    python: 'name = "ECOCODE"\nfor i in range(1, 4):\n    print(f"{i}. Hello from {name}!")',
    sql: 'SELECT name, city, score\nFROM Students\nORDER BY score DESC;',
    cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n  string name;\n  cin >> name;\n  cout << "Hello, " << name << "!" << endl;\n  return 0;\n}',
    java: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, ECOCODE!");\n    for (int i = 1; i <= 3; i++) {\n      System.out.println("Line " + i);\n    }\n  }\n}',
    csharp: 'using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hello, ECOCODE!");\n  }\n}',
    typescript: 'function greet(name: string): string {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet("ECOCODE"));',
    node: 'const students = ["Ali", "Madina", "Zarina"];\nstudents.forEach((s, i) => console.log(`${i + 1}. ${s}`));',
    php: '<?php\n$name = "ECOCODE";\necho "Hello, $name!\\n";\nfor ($i = 1; $i <= 3; $i++) {\n  echo "Line $i\\n";\n}',
    ruby: 'name = "ECOCODE"\nputs "Hello, #{name}!"\n3.times { |i| puts "Line #{i + 1}" }',
    go: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, ECOCODE!")\n}',
    rust: 'fn main() {\n    let name = "ECOCODE";\n    println!("Hello, {}!", name);\n}',
    swift: 'let name = "ECOCODE"\nprint("Hello, \\(name)!")',
    r: 'scores <- c(88, 95, 72, 91)\nprint(mean(scores))\nprint(max(scores))',
    bash: 'echo "Hello, ECOCODE!"\npwd\nmkdir projects\nls',
    kotlin: 'fun main() {\n    val name = "ECOCODE"\n    println("Hello, $name!")\n}',
    json: '{\n  "course": "ECOCODE",\n  "level": "beginner",\n  "lessons": 48,\n  "free": true,\n  "topics": ["HTML", "CSS", "JavaScript"]\n}',
    mongo: 'db.students.find({ grade: { $gte: 90 } })\n\ndb.students.countDocuments()',
    git: 'git status\ngit add .\ngit commit -m "First commit"\ngit log --oneline',
    docker: 'docker build -t ecocode .\ndocker run ecocode\ndocker ps -a',
    dart: 'void main() {\n  print("Hello, ECOCODE!");\n}'
  };

  /* which mode a course runs in */
  const COURSE_MODE = {
    html: 'web', css: 'web', javascript: 'web', python: 'python', pandas: 'python', sql: 'sql', postgresql: 'sql', cpp: 'cpp',
    java: 'java', csharp: 'csharp', typescript: 'typescript', php: 'php', ruby: 'ruby', go: 'go', rust: 'rust', swift: 'swift',
    kotlin: 'kotlin', dart: 'dart', r: 'r', bash: 'bash', linux: 'bash', git: 'git', react: 'react', nodejs: 'node', json: 'json',
    mongodb: 'mongo', bootstrap: 'bootstrap', tailwind: 'tailwind', docker: 'docker', vue: 'vue'
  };

  /* ---------- web documents ---------- */
  function boot(runId, stored, msg) {
    /* runs inside the sandboxed result frame */
    const send = (level, values) => {
      const text = values.map(v => {
        if (typeof v === 'string') return v;
        if (v instanceof Error) return v.name + ': ' + v.message;
        try { return JSON.stringify(v); } catch { return String(v); }
      }).join(' ').slice(0, 2000);
      parent.postMessage({ type: 'ecocode-console', runId, level, text }, '*');
    };
    const noise = /in-browser Babel transformer|cdn\.tailwindcss\.com should not be used|development build of Vue|Download the React DevTools|You are running Vue in development mode/i;
    ['log', 'info', 'warn', 'error'].forEach(level => {
      const original = console[level].bind(console);
      console[level] = (...values) => { original(...values); if (!noise.test(String(values[0]))) send(level, values); };
    });
    window.addEventListener('error', e => {
      if (e.target && e.target !== window && e.target.tagName) return;
      send('error', [e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')]);
    });
    window.addEventListener('unhandledrejection', e => send('error', ['Promise error: ' + (e.reason && e.reason.message || e.reason)]));

    /* localStorage / sessionStorage that work in the sandbox */
    function makeStore(data, persist) {
      const api = {
        getItem: k => (Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null),
        setItem: (k, v) => { data[String(k)] = String(v); save(); },
        removeItem: k => { delete data[k]; save(); },
        clear: () => { Object.keys(data).forEach(k => delete data[k]); save(); },
        key: i => Object.keys(data)[i] ?? null,
        get length() { return Object.keys(data).length; }
      };
      function save() { if (persist) parent.postMessage({ type: 'ecocode-storage', data }, '*'); }
      return new Proxy(api, {
        get: (o, k) => (k in o ? o[k] : (typeof k === 'string' && k in data ? data[k] : undefined)),
        set: (o, k, v) => { api.setItem(k, v); return true; },
        deleteProperty: (o, k) => { api.removeItem(k); return true; }
      });
    }
    try { Object.defineProperty(window, 'localStorage', { value: makeStore(stored || {}, true), configurable: true }); } catch (e) { /* ignore */ }
    try { Object.defineProperty(window, 'sessionStorage', { value: makeStore({}, false), configurable: true }); } catch (e) { /* ignore */ }

    /* forms: show what would be sent instead of leaving the page */
    window.addEventListener('submit', e => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      const parts = [];
      try { for (const [k, v] of new FormData(e.target)) parts.push(k + ' = ' + (v && v.name !== undefined ? v.name : v)); } catch (err) { /* ignore */ }
      console.info(msg.form + (parts.length ? ': ' + parts.join(', ') : ''));
    });

    /* links: other sites open in a new tab, #links scroll, other pages explained */
    window.addEventListener('click', e => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || e.defaultPrevented) return;
      const href = a.getAttribute('href');
      if (/^(https?:)?\/\//i.test(href)) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); }
      else if (href === '#' || href === '') e.preventDefault();
      else if (href.startsWith('#')) {
        e.preventDefault();
        const id = decodeURIComponent(href.slice(1));
        const el = document.getElementById(id) || document.getElementsByName(id)[0];
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (!/^(javascript|mailto|tel|data|blob):/i.test(href)) {
        e.preventDefault();
        console.info(msg.page.replace('{f}', href));
      }
    });

    /* pictures, sounds and videos that are not uploaded: show samples */
    const told = {};
    window.addEventListener('error', e => {
      const el = e.target;
      if (!el || !el.tagName || el.dataset.ecoSample) return;
      const tag = el.tagName;
      const raw = el.getAttribute('src') || '';
      if (!raw || /^(https?:|data:|blob:)/i.test(raw) || /no-such|missing|broken|not-?found/i.test(raw)) return;
      const name = raw.split('/').pop();
      let media = el;
      if (tag === 'SOURCE') media = el.parentElement;
      if (tag === 'IMG') {
        el.dataset.ecoSample = '1';
        el.src = 'https://picsum.photos/seed/' + encodeURIComponent(name) + '/' + (el.getAttribute('width') || 320) + '/' + (el.getAttribute('height') || 200);
      } else if (media && (media.tagName === 'AUDIO' || media.tagName === 'VIDEO')) {
        if (media.dataset.ecoSample) return;
        media.dataset.ecoSample = '1';
        media.src = media.tagName === 'AUDIO'
          ? 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3'
          : 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
        media.load();
      } else return;
      if (!told[name]) { told[name] = 1; console.info(msg.sample.replace('{f}', name)); }
    }, true);
  }

  const LIBS = {
    react: `<script src="${CDN}react@18.3.1/umd/react.development.js"><\/script><script src="${CDN}react-dom@18.3.1/umd/react-dom.development.js"><\/script><script src="${CDN}@babel/standalone@7.26.4/babel.min.js"><\/script>`,
    vue: `<script src="${CDN}vue@3.5.13/dist/vue.global.prod.js"><\/script>`,
    bootstrap: `<link rel="stylesheet" href="${CDN}bootstrap@5.3.3/dist/css/bootstrap.min.css"><script src="${CDN}bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>`,
    tailwind: '<script src="https://cdn.tailwindcss.com"><\/script>'
  };

  const safeScript = text => text.replace(/<\/script/gi, '<\\/script');
  const isFullHtml = code => /<!DOCTYPE|<html[\s>]|<head[\s>]|<body[\s>]/i.test(code);

  function reactBody(code) {
    if (/<script[\s>]/i.test(code)) return { head: '', body: code };
    let src = code.replace(/^\s*import\s[^\n]*$/gm, '');
    src = src.replace(/export\s+default\s+function/g, 'function').replace(/export\s+default\s+/g, 'const __Default = ').replace(/^\s*export\s+/gm, '');
    if (!/createRoot|ReactDOM\.render/.test(src)) {
      const names = [...src.matchAll(/(?:^|\n)\s*(?:function\s+([A-Z]\w*)|(?:const|let|var)\s+([A-Z]\w*)\s*=)/g)].map(m => m[1] || m[2]);
      const pick = names.includes('App') ? 'App' : names.includes('__Default') ? '__Default' : names[names.length - 1];
      if (pick) src += `\n\nReactDOM.createRoot(document.getElementById('root')).render(<${pick} />);`;
      else if (/^\s*</.test(src)) src = `ReactDOM.createRoot(document.getElementById('root')).render(<>${src}</>);`;
    }
    const prelude = 'const { useState, useEffect, useRef, useMemo, useCallback, useContext, createContext, Fragment } = React;\n';
    return { head: '', body: `<div id="root"></div>\n<script type="text/babel" data-presets="env,react">\n${safeScript(prelude + src)}\n<\/script>` };
  }

  function vueBody(code) {
    if (/createApp\s*\(/.test(code) && /<script[\s>]/i.test(code)) return { head: '', body: code };
    const tplStart = code.search(/<template[\s>]/i);
    const tplEnd = code.lastIndexOf('</template>');
    const styles = (code.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) || []).join('\n');
    const scriptMatch = /<script\b([^>]*)>([\s\S]*?)<\/script>/i.exec(code);
    let template;
    if (tplStart >= 0 && tplEnd > tplStart) template = code.slice(code.indexOf('>', tplStart) + 1, tplEnd);
    else template = code.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
    const prelude = 'const { ref, reactive, computed, watch, watchEffect, onMounted, onUnmounted, nextTick, h, defineComponent } = Vue;\n';
    let comp;
    if (scriptMatch && /\bsetup\b/.test(scriptMatch[1])) {
      const body = scriptMatch[2].replace(/^\s*import\s[^\n]*$/gm, '');
      const names = [...new Set([...body.matchAll(/^\s*(?:const|let|var|function|async\s+function)\s+([A-Za-z_$][\w$]*)/gm)].map(m => m[1]))];
      comp = `{ setup() {\n${body}\nreturn { ${names.join(', ')} };\n}, template: ${JSON.stringify(template)} }`;
    } else if (scriptMatch) {
      const body = scriptMatch[2].replace(/^\s*import\s[^\n]*$/gm, '').replace(/export\s+default\s*/, 'const __comp = ');
      comp = `(() => { ${body}\n; return Object.assign(typeof __comp !== 'undefined' ? __comp : {}, { template: ${JSON.stringify(template)} }); })()`;
    } else comp = `{ template: ${JSON.stringify(template)} }`;
    return { head: styles, body: `<div id="app"></div>\n<script>\n${safeScript(prelude + 'Vue.createApp(' + comp + ').mount("#app");')}\n<\/script>` };
  }

  /* builds the srcdoc for the result frame */
  function webDoc(mode, code, runId, stored, msg, extra = {}) {
    const bootTag = `<script>(${boot.toString()})(${runId}, ${JSON.stringify(stored || {})}, ${JSON.stringify(msg)});<\/script>`;
    const style = '<style>body{font-family:Arial,Helvetica,sans-serif}</style>';
    let head = bootTag + (extra.head || '') + (LIBS[mode] || '');
    let body = code;
    if (mode === 'react') { const r = reactBody(code); body = r.body; head += style; }
    else if (mode === 'vue') { const r = vueBody(code); body = r.body; head += r.head + style; }
    let doc;
    if (isFullHtml(body)) {
      doc = /<head[^>]*>/i.test(body) ? body.replace(/<head[^>]*>/i, m => m + head) : head + body;
    } else doc = `<!DOCTYPE html><html><head><meta charset="utf-8">${head}</head><body>${body}</body></html>`;
    return doc + (extra.tail || '');
  }

  /* runs checks (JS expressions) inside a hidden copy of the student's page */
  function checkWeb(mode, code, checks, stored, msg) {
    return new Promise(resolve => {
      const token = 'chk' + Math.random().toString(36).slice(2);
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts allow-forms');
      frame.setAttribute('aria-hidden', 'true');
      frame.tabIndex = -1;
      frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1200px;height:900px;border:0;visibility:hidden';
      let done = false;
      const finish = results => {
        if (done) return;
        done = true;
        window.removeEventListener('message', onMessage);
        frame.remove();
        resolve(results);
      };
      const onMessage = e => {
        if (e.source === frame.contentWindow && e.data && e.data.type === 'ecocode-check' && e.data.token === token) finish(e.data.results);
      };
      window.addEventListener('message', onMessage);
      const json = v => JSON.stringify(v).replace(/</g, '\\u003c');
      const head = '<script>window.__ecoLogs=[];["log","info","warn","error"].forEach(function(l){var o=console[l];console[l]=function(){try{window.__ecoLogs.push([].slice.call(arguments).map(function(v){return typeof v==="string"?v:JSON.stringify(v)}).join(" "))}catch(e){}return o.apply(console,arguments)}});<\/script>';
      const tail = `<script>(function(){var CH=${json(checks)},SRC=${json(code)},TOKEN=${json(token)};
function run(){var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var css=function(s,p){var e=typeof s==='string'?$(s):s;return e?getComputedStyle(e)[p]:''};
var text=function(s){var e=$(s);return e?e.textContent.trim():''};var count=function(s){return $$(s).length};
var px=function(v){return parseFloat(v)||0};var click=function(s){var e=$(s);if(e)e.click();return !!e};
var styles=$$('style').map(function(x){return x.textContent}).join('\\n');
var res=CH.map(function(c){try{return !!(new Function('$','$$','css','text','count','px','src','styles','logs','click','return ('+c+');'))($,$$,css,text,count,px,SRC,styles,window.__ecoLogs||[],click)}catch(e){return false}});
parent.postMessage({type:'ecocode-check',token:TOKEN,results:res},'*');}
setTimeout(run,600);})();<\/script>`;
      frame.srcdoc = webDoc(mode, code, -1, stored, msg, { head, tail });
      document.body.append(frame);
      setTimeout(() => finish(checks.map(() => false)), 8000);
    });
  }

  /* ---------- wrapping short snippets so they compile ---------- */
  function takeLines(code, re) {
    const top = [], rest = [];
    code.split('\n').forEach(line => (re.test(line) ? top : rest).push(line));
    return [top, rest.join('\n')];
  }
  const indent = (text, pad) => text.split('\n').map(l => (l.trim() ? pad + l : l)).join('\n');

  function wrap(mode, code) {
    let out = code, offset = 0;
    if (mode === 'cpp' && !/\bmain\s*\(/.test(code)) {
      const [top, rest] = takeLines(code, /^\s*(#|using\s+namespace)/);
      const head = ['#include <bits/stdc++.h>', 'using namespace std;', ...top.filter(l => !/bits\/stdc|using\s+namespace\s+std/.test(l)), '', 'int main() {'];
      out = head.join('\n') + '\n' + indent(rest, '  ') + '\n  return 0;\n}';
      offset = head.length - top.length;
    } else if (mode === 'java') {
      if (!/\b(class|interface|enum|record)\s+\w+/.test(code)) {
        const [top, rest] = takeLines(code, /^\s*import\s/);
        const head = [...top, 'class Main {', '  public static void main(String[] args) throws Exception {'];
        out = head.join('\n') + '\n' + indent(rest, '    ') + '\n  }\n}';
        offset = head.length - top.length;
      }
      out = out.replace(/\bpublic\s+(?=(?:final\s+|abstract\s+)?(?:class|interface|enum|record)\b)/g, '');
    } else if (mode === 'csharp' && !/\bclass\s+\w+/.test(code) && !/static\s+\w+\s+Main/.test(code)) {
      const [top, rest] = takeLines(code, /^\s*using\s+[\w.]+\s*;/);
      const head = ['using System;', 'using System.Collections.Generic;', 'using System.Linq;', ...top.filter(l => !/using\s+System(\.Collections\.Generic|\.Linq)?\s*;/.test(l)), 'class Program {', '  static void Main() {'];
      out = head.join('\n') + '\n' + indent(rest, '    ') + '\n  }\n}';
      offset = head.length - top.length;
    } else if (mode === 'go' && !/^\s*package\s/m.test(code)) {
      if (/func\s+main\s*\(/.test(code)) { out = 'package main\n' + code; offset = 1; }
      else {
        const [top, rest] = takeLines(code, /^\s*import\s/);
        const imports = top.length ? top : (/\bfmt\./.test(code) ? ['import "fmt"'] : []);
        const head = ['package main', ...imports, 'func main() {'];
        out = head.join('\n') + '\n' + indent(rest, '\t') + '\n}';
        offset = head.length - top.length;
      }
    } else if (mode === 'rust' && !/fn\s+main\s*\(/.test(code)) {
      const [top, rest] = takeLines(code, /^\s*use\s/);
      const head = [...top, 'fn main() {'];
      out = head.join('\n') + '\n' + indent(rest, '    ') + '\n}';
      offset = head.length - top.length;
    } else if (mode === 'kotlin' && !/fun\s+main\s*\(/.test(code)) {
      const [top, rest] = takeLines(code, /^\s*import\s/);
      const head = [...top, 'fun main() {'];
      out = head.join('\n') + '\n' + indent(rest, '    ') + '\n}';
      offset = head.length - top.length;
    } else if (mode === 'php' && !/<\?(php|=)?/.test(code)) {
      out = '<?php\n' + code; offset = 1;
    }
    return { code: out, offset };
  }

  function fixLines(text, offset) {
    if (!text) return '';
    let s = text.replace(/prog\.(?:cc|java|cs|ts|js|php|rb|go|rs|swift|R|sh)\(?(?::|\()?(\d+)/g, (all, n) => 'line ' + Math.max(1, Number(n) - offset));
    s = s.replace(/File\.kt/g, 'line');
    return s;
  }

  /* ---------- wandbox.org: real compilers ---------- */
  const WANDBOX = 'https://wandbox.org/api/';
  const FALLBACK = { 'C++': 'gcc-13.2.0', Java: 'openjdk-jdk-22+36', 'C#': 'mono-6.12.0.199', TypeScript: 'typescript-5.6.2', JavaScript: 'nodejs-20.17.0', PHP: 'php-8.3.12', Ruby: 'ruby-3.4.9', Go: 'go-1.26.11', Rust: 'rust-1.99.1', Swift: 'swift-6.0.1', R: 'r-4.4.1', 'Bash script': 'bash' };
  let listPromise = null;
  function compilerFor(lang) {
    if (!listPromise) {
      listPromise = fetch(WANDBOX + 'list.json').then(r => r.json()).then(list => {
        const map = {};
        list.forEach(c => { if (!map[c.language] && !/head/i.test(c.name)) map[c.language] = c.name; });
        return map;
      }).catch(() => { listPromise = null; return {}; });
    }
    return listPromise.then(map => map[lang] || FALLBACK[lang]);
  }

  async function runRemote(mode, source, stdin, signal) {
    const m = MODES[mode];
    const { code, offset } = wrap(mode, source);
    const compiler = await compilerFor(m.lang);
    const options = mode === 'cpp' ? 'warning,gnu++17' : '';
    let res;
    for (let attempt = 0; attempt < 4; attempt++) {
      res = await fetch(WANDBOX + 'compile.json', {
        method: 'POST', signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ compiler, code, stdin: stdin || '', options, save: false })
      });
      if (res.status !== 429 && res.status < 500) break;
      const wait = Math.min(10, Number(res.headers.get('Retry-After')) || 3 + attempt * 2);
      await new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, wait * 1000);
        signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new Error('aborted')); }, { once: true });
      });
    }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    if (/catatonit|failed to exec pid1/.test(j.program_error || '')) throw new Error('service down');
    const parts = [];
    const status = String(j.status ?? '');
    const compileErr = fixLines(j.compiler_error || '', offset);
    const hasError = /\berror\b/i.test(compileErr);
    if (compileErr && (hasError || !j.program_output)) parts.push({ text: compileErr.trim(), cls: hasError ? 'err' : 'muted' });
    if (j.program_output) parts.push({ text: j.program_output.replace(/\n$/, '') });
    if (j.program_error) parts.push({ text: fixLines(j.program_error, offset).trim(), cls: 'err' });
    if (j.signal) parts.push({ text: 'Signal: ' + j.signal, cls: 'err' });
    return { parts, status, wrapped: offset > 0 };
  }


  /* ---------- Go: the official Go Playground ---------- */
  async function runGo(source, stdin, signal) {
    const { code, offset } = wrap('go', source);
    const res = await fetch('https://play.golang.org/compile', {
      method: 'POST', signal,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ version: '2', body: code, withVet: 'false' })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    const parts = [];
    if (j.Errors) parts.push({ text: fixLines(j.Errors, offset).trim(), cls: 'err' });
    const out = (j.Events || []).map(e => ({ text: e.Message, cls: e.Kind === 'stderr' ? 'err' : '' }));
    out.forEach(p => { const last = parts[parts.length - 1]; if (last && last.cls === p.cls && last.go) last.text += p.text; else parts.push({ ...p, go: true }); });
    parts.forEach(p => { p.text = p.text.replace(/\n$/, ''); delete p.go; });
    return { parts, status: j.Status ? String(j.Status) : '0' };
  }

  /* ---------- Kotlin: JetBrains runner ---------- */
  let kotlinVersion = null;
  async function runKotlin(source, stdin, signal) {
    const { code, offset } = wrap('kotlin', source);
    if (!kotlinVersion) {
      const list = await (await fetch('https://api.kotlinlang.org/versions', { signal })).json();
      kotlinVersion = (list.find(v => v.latestStable) || list[list.length - 1]).version;
    }
    const res = await fetch(`https://api.kotlinlang.org/api/${kotlinVersion}/compiler/run`, {
      method: 'POST', signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ args: '', files: [{ name: 'File.kt', text: code, publicId: '' }], confType: 'java' })
    });
    const j = await res.json();
    const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    const parts = [];
    const errors = Object.values(j.errors || {}).flat().filter(e => e.severity === 'ERROR');
    errors.forEach(e => parts.push({ text: `line ${Math.max(1, (e.interval?.start?.line ?? 0) + 1 - offset)}: ${e.message}`, cls: 'err' }));
    const text = j.text || '';
    const out = [...text.matchAll(/<outStream>([\s\S]*?)<\/outStream>/g)].map(m => m[1]).join('');
    const err = [...text.matchAll(/<errStream>([\s\S]*?)<\/errStream>/g)].map(m => m[1]).join('');
    if (out) parts.push({ text: decode(out).replace(/\n$/, '') });
    if (err) parts.push({ text: decode(err).trim(), cls: 'err' });
    if (j.exception) parts.push({ text: (j.exception.fullName || 'Exception') + ': ' + (j.exception.message || ''), cls: 'err' });
    return { parts };
  }


  /* ---------- TypeScript: types removed in the browser, then run ---------- */
  let babelPromise = null;
  function loadBabel() {
    if (window.Babel) return Promise.resolve(window.Babel);
    if (!babelPromise) {
      babelPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = CDN + '@babel/standalone@7.26.4/babel.min.js';
        s.onload = () => resolve(window.Babel);
        s.onerror = () => { babelPromise = null; reject(new Error('load failed')); };
        document.head.append(s);
      });
    }
    return babelPromise;
  }
  function runJsSandbox(js, stdin) {
    return new Promise(resolve => {
      const id = 'eco' + Math.random().toString(36).slice(2);
      const parts = [];
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.style.display = 'none';
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        window.removeEventListener('message', onMessage);
        frame.remove();
        resolve({ parts });
      };
      const onMessage = e => {
        if (e.source !== frame.contentWindow || !e.data || e.data.id !== id) return;
        if (e.data.type === 'out') parts.push({ text: e.data.text, cls: e.data.err ? 'err' : '' });
        if (e.data.type === 'done') setTimeout(finish, 400);
      };
      window.addEventListener('message', onMessage);
      const inputs = String(stdin || '').split('\n');
      const prelude = `const __id=${JSON.stringify(id)};const __send=(t,e)=>parent.postMessage({id:__id,type:'out',text:t,err:e},'*');
const __fmt=v=>typeof v==='string'?v:(()=>{try{return JSON.stringify(v)}catch(e){return String(v)}})();
['log','info','warn','error','table'].forEach(l=>{console[l]=(...a)=>__send(a.map(__fmt).join(' '),l==='error'||l==='warn')});
const __inputs=${JSON.stringify(inputs)};window.prompt=()=>__inputs.shift()??'';
window.onerror=(m,s,l)=>{__send(String(m).replace(/^Uncaught /,'')+(l?' (line '+l+')':''),true)};
window.addEventListener('unhandledrejection',e=>__send('Promise error: '+(e.reason&&e.reason.message||e.reason),true));`;
      frame.srcdoc = `<script>${prelude}<\/script><script>${js.replace(/<\/script/gi, '<\\/script')}\n<\/script><script>setTimeout(()=>parent.postMessage({id:${JSON.stringify(id)},type:'done'},'*'),50)<\/script>`;
      document.body.append(frame);
      setTimeout(finish, 8000);
    });
  }
  async function runTypeScript(code, stdin) {
    const Babel = await loadBabel();
    let js;
    try {
      js = Babel.transform(code, { filename: 'prog.ts', presets: [['typescript', { allExtensions: true }]], sourceType: 'script' }).code;
    } catch (e) {
      const m = /\((\d+):(\d+)\)/.exec(e.message);
      return { parts: [{ text: 'SyntaxError' + (m ? ` (line ${m[1]}, column ${Number(m[2]) + 1})` : '') + ': ' + e.message.replace(/^.*?:\s/, '').split('\n')[0], cls: 'err' }] };
    }
    return runJsSandbox(js, stdin);
  }

  /* ---------- JSON checker ---------- */
  function runJson(code, msg) {
    const text = code.trim();
    if (!text) return { parts: [{ text: msg.jsonEmpty, cls: 'muted' }] };
    try {
      const value = JSON.parse(text);
      const kind = Array.isArray(value) ? msg.jsonArray.replace('{n}', value.length)
        : value && typeof value === 'object' ? msg.jsonObject.replace('{n}', Object.keys(value).length)
          : msg.jsonValue.replace('{t}', typeof value);
      const rows = [];
      (function walk(v, path) {
        if (v && typeof v === 'object') {
          const keys = Object.keys(v);
          if (!keys.length) rows.push(path + ' = ' + (Array.isArray(v) ? '[]' : '{}'));
          keys.forEach(k => walk(v[k], Array.isArray(v) ? `${path}[${k}]` : path ? `${path}.${k}` : k));
        } else rows.push((path || '(value)') + ' = ' + JSON.stringify(v) + '   (' + (v === null ? 'null' : typeof v) + ')');
      })(value, '');
      return { parts: [{ text: '✓ ' + msg.jsonOk + ' — ' + kind, cls: 'good' }, { text: JSON.stringify(value, null, 2) }, { text: msg.jsonPaths + '\n' + rows.slice(0, 200).join('\n'), cls: 'muted' }] };
    } catch (e) {
      let where = '';
      const pos = /position (\d+)/.exec(e.message);
      const lc = /line (\d+) column (\d+)/.exec(e.message);
      if (lc) where = ` (line ${lc[1]}, column ${lc[2]})`;
      else if (pos) {
        const before = text.slice(0, Number(pos[1]));
        where = ` (line ${before.split('\n').length}, column ${before.length - before.lastIndexOf('\n')})`;
      }
      const hints = [];
      if (/'/.test(text)) hints.push(msg.jsonHintQuotes);
      if (/,\s*[}\]]/.test(text)) hints.push(msg.jsonHintComma);
      if (/[{,]\s*[A-Za-z_]\w*\s*:/.test(text)) hints.push(msg.jsonHintKeys);
      return { parts: [{ text: '✖ ' + msg.jsonBad + where + '\n' + e.message, cls: 'err' }, ...hints.map(h => ({ text: '💡 ' + h, cls: 'muted' }))] };
    }
  }

  /* ---------- statements splitter (MongoDB shell) ---------- */
  function splitStatements(code) {
    const out = [];
    let cur = '', depth = 0, quote = null, i = 0;
    const push = () => { if (cur.trim()) out.push(cur.trim()); cur = ''; };
    while (i < code.length) {
      const ch = code[i], next = code[i + 1];
      if (quote) {
        cur += ch;
        if (ch === '\\') { cur += next || ''; i += 2; continue; }
        if (ch === quote) quote = null;
        i++; continue;
      }
      if (ch === '/' && next === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
      if (ch === '/' && next === '*') { const end = code.indexOf('*/', i + 2); i = end < 0 ? code.length : end + 2; continue; }
      if (ch === '"' || ch === "'" || ch === '`') { quote = ch; cur += ch; i++; continue; }
      if ('([{'.includes(ch)) depth++;
      if (')]}'.includes(ch)) depth--;
      if (depth <= 0 && ch === ';') { push(); i++; continue; }
      if (depth <= 0 && ch === '\n') {
        const rest = code.slice(i + 1);
        const nextChar = (rest.match(/^\s*(\S)/) || [])[1];
        if (nextChar === '.' || /[+\-*/,=&|?:(]$/.test(cur.trim())) { cur += ch; i++; continue; }
        push(); i++; continue;
      }
      cur += ch; i++;
    }
    push();
    return out;
  }

  /* ---------- MongoDB practice shell ---------- */
  let oidCounter = 0;
  class ObjectId {
    constructor(hex) { this.hex = hex || (Math.floor(Date.now() / 1000).toString(16) + 'ec0c0de' + (++oidCounter).toString(16).padStart(9, '0')).slice(0, 24); }
    toString() { return this.hex; }
  }
  const isPlain = v => v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date) && !(v instanceof RegExp) && !(v instanceof ObjectId);
  const getPath = (doc, path) => path.split('.').reduce((o, k) => (o == null ? undefined : Array.isArray(o) && !/^\d+$/.test(k) ? o.map(x => x && x[k]).flat() : o[k]), doc);
  function setPath(doc, path, value) {
    const keys = path.split('.');
    let o = doc;
    keys.slice(0, -1).forEach(k => { if (!isPlain(o[k]) && !Array.isArray(o[k])) o[k] = {}; o = o[k]; });
    o[keys[keys.length - 1]] = value;
  }
  function unsetPath(doc, path) {
    const keys = path.split('.');
    const o = getPath(doc, keys.slice(0, -1).join('.')) ?? (keys.length === 1 ? doc : undefined);
    if (o && typeof o === 'object') delete o[keys[keys.length - 1]];
  }
  const norm = v => (v instanceof ObjectId ? 'oid:' + v.hex : v instanceof Date ? 'date:' + v.getTime() : v);
  const same = (a, b) => (isPlain(a) || Array.isArray(a) ? JSON.stringify(a) === JSON.stringify(b) : norm(a) === norm(b));
  const cmp = (a, b) => { a = norm(a); b = norm(b); return a < b ? -1 : a > b ? 1 : 0; };
  function valueMatches(value, cond) {
    if (cond instanceof RegExp) return Array.isArray(value) ? value.some(v => cond.test(v)) : typeof value === 'string' && cond.test(value);
    if (isPlain(cond) && Object.keys(cond).some(k => k.startsWith('$'))) {
      return Object.entries(cond).every(([op, arg]) => {
        const any = fn => (Array.isArray(value) ? value.some(fn) || fn(value) : fn(value));
        switch (op) {
          case '$eq': return any(v => same(v, arg));
          case '$ne': return !any(v => same(v, arg));
          case '$gt': return any(v => v != null && cmp(v, arg) > 0);
          case '$gte': return any(v => v != null && cmp(v, arg) >= 0);
          case '$lt': return any(v => v != null && cmp(v, arg) < 0);
          case '$lte': return any(v => v != null && cmp(v, arg) <= 0);
          case '$in': return arg.some(a => (a instanceof RegExp ? valueMatches(value, a) : any(v => same(v, a))));
          case '$nin': return !arg.some(a => any(v => same(v, a)));
          case '$exists': return (value !== undefined) === Boolean(arg);
          case '$regex': return valueMatches(value, new RegExp(arg, cond.$options || ''));
          case '$options': return true;
          case '$size': return Array.isArray(value) && value.length === arg;
          case '$all': return Array.isArray(value) && arg.every(a => value.some(v => same(v, a)));
          case '$elemMatch': return Array.isArray(value) && value.some(v => (isPlain(v) ? matches(v, arg) : valueMatches(v, arg)));
          case '$not': return !valueMatches(value, arg);
          case '$type': return typeof value === arg || (arg === 'array' && Array.isArray(value));
          default: throw new Error('Unknown query operator ' + op);
        }
      });
    }
    if (Array.isArray(value) && !Array.isArray(cond)) return value.some(v => same(v, cond));
    return same(value, cond);
  }
  function matches(doc, query = {}) {
    return Object.entries(query || {}).every(([k, cond]) => {
      if (k === '$and') return cond.every(q => matches(doc, q));
      if (k === '$or') return cond.some(q => matches(doc, q));
      if (k === '$nor') return !cond.some(q => matches(doc, q));
      if (k === '$expr') throw new Error('$expr is not supported in this practice shell');
      return valueMatches(getPath(doc, k), cond);
    });
  }
  const clone = v => (v instanceof ObjectId || v instanceof Date || v instanceof RegExp ? v : Array.isArray(v) ? v.map(clone) : isPlain(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])) : v);
  function project(doc, proj) {
    if (!proj || !Object.keys(proj).length) return clone(doc);
    const keys = Object.keys(proj).filter(k => k !== '_id');
    const include = keys.some(k => proj[k] && proj[k] !== 0);
    let out;
    if (include) {
      out = {};
      if (proj._id !== 0 && proj._id !== false && doc._id !== undefined) out._id = doc._id;
      keys.forEach(k => {
        if (typeof proj[k] === 'string' && proj[k].startsWith('$')) setPath(out, k, clone(getPath(doc, proj[k].slice(1))));
        else if (proj[k]) { const v = getPath(doc, k); if (v !== undefined) setPath(out, k, clone(v)); }
      });
    } else {
      out = clone(doc);
      Object.keys(proj).forEach(k => { if (!proj[k]) unsetPath(out, k); });
    }
    return out;
  }
  function sortDocs(docs, spec) {
    const keys = Object.entries(spec || {});
    return docs.sort((a, b) => {
      for (const [k, dir] of keys) {
        const c = cmp(getPath(a, k), getPath(b, k));
        if (c) return c * (dir < 0 ? -1 : 1);
      }
      return 0;
    });
  }

  class Cursor {
    constructor(docs, proj) { this.docs = docs; this.proj = proj; this._sort = null; this._skip = 0; this._limit = 0; }
    sort(s) { this._sort = s; return this; }
    skip(n) { this._skip = n; return this; }
    limit(n) { this._limit = n; return this; }
    pretty() { return this; }
    toArray() {
      let d = this.docs.slice();
      if (this._sort) sortDocs(d, this._sort);
      d = d.slice(this._skip, this._limit ? this._skip + Math.abs(this._limit) : undefined);
      return d.map(x => project(x, this.proj));
    }
    count() { return this.toArray().length; }
    itcount() { return this.count(); }
    size() { return this.count(); }
    forEach(fn) { this.toArray().forEach(fn); }
    map(fn) { return this.toArray().map(fn); }
    hasNext() { return this.count() > 0; }
    next() { return this.toArray()[0] ?? null; }
  }

  function applyUpdate(doc, update, isUpsertInsert) {
    if (Array.isArray(update)) throw new Error('Update pipelines are not supported in this practice shell');
    const ops = Object.keys(update);
    if (!ops.some(k => k.startsWith('$'))) { const id = doc._id; Object.keys(doc).forEach(k => delete doc[k]); Object.assign(doc, clone(update), { _id: id }); return; }
    for (const [op, fields] of Object.entries(update)) {
      for (const [path, val] of Object.entries(fields)) {
        const cur = getPath(doc, path);
        switch (op) {
          case '$set': setPath(doc, path, clone(val)); break;
          case '$setOnInsert': if (isUpsertInsert) setPath(doc, path, clone(val)); break;
          case '$unset': unsetPath(doc, path); break;
          case '$inc': setPath(doc, path, (cur || 0) + val); break;
          case '$mul': setPath(doc, path, (cur || 0) * val); break;
          case '$min': if (cur === undefined || cmp(val, cur) < 0) setPath(doc, path, val); break;
          case '$max': if (cur === undefined || cmp(val, cur) > 0) setPath(doc, path, val); break;
          case '$rename': { if (cur !== undefined) { unsetPath(doc, path); setPath(doc, val, cur); } break; }
          case '$push': {
            const arr = Array.isArray(cur) ? cur : [];
            if (isPlain(val) && val.$each) arr.push(...val.$each.map(clone)); else arr.push(clone(val));
            setPath(doc, path, arr); break;
          }
          case '$addToSet': {
            const arr = Array.isArray(cur) ? cur : [];
            (isPlain(val) && val.$each ? val.$each : [val]).forEach(v => { if (!arr.some(x => same(x, v))) arr.push(clone(v)); });
            setPath(doc, path, arr); break;
          }
          case '$pull': if (Array.isArray(cur)) setPath(doc, path, cur.filter(x => !(isPlain(val) ? (isPlain(x) ? matches(x, val) : valueMatches(x, val)) : same(x, val)))); break;
          case '$pop': if (Array.isArray(cur)) { if (val < 0) cur.shift(); else cur.pop(); } break;
          default: throw new Error('Unknown update operator ' + op);
        }
      }
    }
  }

  function evalExpr(doc, expr) {
    if (typeof expr === 'string' && expr.startsWith('$')) return getPath(doc, expr.slice(1));
    if (isPlain(expr)) {
      const [op] = Object.keys(expr);
      const args = expr[op];
      const vals = Array.isArray(args) ? args.map(a => evalExpr(doc, a)) : [evalExpr(doc, args)];
      switch (op) {
        case '$add': return vals.reduce((a, b) => a + b, 0);
        case '$subtract': return vals[0] - vals[1];
        case '$multiply': return vals.reduce((a, b) => a * b, 1);
        case '$divide': return vals[0] / vals[1];
        case '$concat': return vals.join('');
        case '$toUpper': return String(vals[0] ?? '').toUpperCase();
        case '$toLower': return String(vals[0] ?? '').toLowerCase();
        case '$size': return Array.isArray(vals[0]) ? vals[0].length : 0;
        case '$round': return Number(Number(vals[0]).toFixed(vals[1] || 0));
        default: return Object.fromEntries(Object.entries(expr).map(([k, v]) => [k, evalExpr(doc, v)]));
      }
    }
    return expr;
  }

  function aggregate(docs, pipeline) {
    let d = docs.map(clone);
    for (const stage of pipeline) {
      const [op] = Object.keys(stage);
      const arg = stage[op];
      if (op === '$match') d = d.filter(x => matches(x, arg));
      else if (op === '$sort') d = sortDocs(d, arg);
      else if (op === '$limit') d = d.slice(0, arg);
      else if (op === '$skip') d = d.slice(arg);
      else if (op === '$count') d = [{ [arg]: d.length }];
      else if (op === '$unwind') {
        const path = (typeof arg === 'string' ? arg : arg.path).slice(1);
        d = d.flatMap(x => { const v = getPath(x, path); return Array.isArray(v) ? v.map(item => { const c = clone(x); setPath(c, path, item); return c; }) : []; });
      } else if (op === '$project' || op === '$addFields' || op === '$set') {
        d = d.map(x => {
          if (op === '$project') {
            const out = {};
            if (arg._id !== 0 && arg._id !== false) out._id = x._id;
            Object.entries(arg).forEach(([k, v]) => { if (k === '_id') return; if (v === 1 || v === true) { const val = getPath(x, k); if (val !== undefined) setPath(out, k, val); } else if (v !== 0 && v !== false) setPath(out, k, evalExpr(x, v)); });
            return out;
          }
          const out = clone(x);
          Object.entries(arg).forEach(([k, v]) => setPath(out, k, evalExpr(x, v)));
          return out;
        });
      } else if (op === '$group') {
        const groups = new Map();
        d.forEach(x => {
          const key = evalExpr(x, arg._id);
          const id = JSON.stringify(key ?? null);
          if (!groups.has(id)) groups.set(id, { _id: key ?? null, rows: [] });
          groups.get(id).rows.push(x);
        });
        d = [...groups.values()].map(({ _id, rows }) => {
          const out = { _id };
          Object.entries(arg).forEach(([k, acc]) => {
            if (k === '_id') return;
            const [aop] = Object.keys(acc);
            const vals = rows.map(r => evalExpr(r, acc[aop]));
            const nums = vals.filter(v => typeof v === 'number');
            switch (aop) {
              case '$sum': out[k] = nums.reduce((a, b) => a + b, 0); break;
              case '$avg': out[k] = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null; break;
              case '$min': out[k] = vals.filter(v => v != null).sort(cmp)[0] ?? null; break;
              case '$max': out[k] = vals.filter(v => v != null).sort(cmp).pop() ?? null; break;
              case '$count': out[k] = rows.length; break;
              case '$push': out[k] = vals; break;
              case '$addToSet': out[k] = vals.filter((v, i) => vals.findIndex(w => same(w, v)) === i); break;
              case '$first': out[k] = vals[0]; break;
              case '$last': out[k] = vals[vals.length - 1]; break;
              default: throw new Error('Unknown accumulator ' + aop);
            }
          });
          return out;
        });
      } else if (op === '$lookup') {
        throw new Error('$lookup: use another collection by name, e.g. db.courses (supported in the full version later)');
      } else throw new Error('Unknown pipeline stage ' + op);
    }
    return new Cursor(d);
  }

  class Collection {
    constructor(name, docs) { this.name = name; this.docs = docs; }
    find(q = {}, proj) { return new Cursor(this.docs.filter(d => matches(d, q)), proj); }
    findOne(q = {}, proj) { const d = this.docs.find(x => matches(x, q)); return d ? project(d, proj) : null; }
    insertOne(doc) { const d = clone(doc); if (d._id === undefined) d._id = new ObjectId(); this.check(d); this.docs.push(d); return { acknowledged: true, insertedId: d._id }; }
    insertMany(list) { const ids = {}; list.forEach((doc, i) => { ids[i] = this.insertOne(doc).insertedId; }); return { acknowledged: true, insertedIds: ids }; }
    insert(doc) { return Array.isArray(doc) ? this.insertMany(doc) : this.insertOne(doc); }
    check(d) { if (this.docs.some(x => same(x._id, d._id))) throw new Error('E11000 duplicate key error: _id ' + d._id); }
    update(q, u, many, opts = {}) {
      const hits = this.docs.filter(d => matches(d, q));
      const list = many ? hits : hits.slice(0, 1);
      list.forEach(d => applyUpdate(d, u));
      const res = { acknowledged: true, matchedCount: list.length, modifiedCount: list.length, upsertedCount: 0 };
      if (!list.length && opts.upsert) {
        const doc = {};
        Object.entries(q).forEach(([k, v]) => { if (!k.startsWith('$') && !isPlain(v)) setPath(doc, k, v); });
        applyUpdate(doc, u, true);
        res.upsertedId = this.insertOne(doc).insertedId; res.upsertedCount = 1;
      }
      return res;
    }
    updateOne(q, u, o) { return this.update(q, u, false, o); }
    updateMany(q, u, o) { return this.update(q, u, true, o); }
    replaceOne(q, doc, o) { return this.update(q, doc, false, o); }
    deleteOne(q = {}) { const i = this.docs.findIndex(d => matches(d, q)); if (i >= 0) this.docs.splice(i, 1); return { acknowledged: true, deletedCount: i >= 0 ? 1 : 0 }; }
    deleteMany(q = {}) { const before = this.docs.length; for (let i = this.docs.length - 1; i >= 0; i--) if (matches(this.docs[i], q)) this.docs.splice(i, 1); return { acknowledged: true, deletedCount: before - this.docs.length }; }
    remove(q) { return this.deleteMany(q); }
    countDocuments(q = {}) { return this.docs.filter(d => matches(d, q)).length; }
    count(q) { return this.countDocuments(q); }
    estimatedDocumentCount() { return this.docs.length; }
    distinct(field, q = {}) { const out = []; this.docs.filter(d => matches(d, q)).forEach(d => { const v = getPath(d, field); (Array.isArray(v) ? v : [v]).forEach(x => { if (x !== undefined && !out.some(y => same(y, x))) out.push(x); }); }); return out; }
    aggregate(p) { return aggregate(this.docs, p || []); }
    createIndex(spec) { return Object.entries(spec).map(([k, v]) => k + '_' + v).join('_'); }
    drop() { this.docs.length = 0; this.dropped = true; return true; }
  }

  function mongoSeed() {
    const students = [
      ['Ali', 12, 'Dushanbe', 88, ['ICT', 'Math']], ['Madina', 11, 'Khujand', 95, ['ICT', 'English']], ['Farrukh', 13, 'Kulob', 72, ['Math']],
      ['Zarina', 12, 'Dushanbe', 91, ['ICT', 'Physics']], ['Rustam', 13, 'Bokhtar', 65, ['English']], ['Nigina', 11, 'Khujand', 84, ['ICT', 'Math']],
      ['Behruz', 12, 'Kulob', 58, []], ['Sitora', 13, 'Dushanbe', 99, ['ICT', 'English', 'Physics']]
    ].map(([name, age, city, grade, subjects], i) => ({ _id: i + 1, name, age, city, grade, subjects }));
    const courses = [['ICT', 'Saidova', 2], ['Math', 'Rahimov', 4], ['English', 'Karimova', 3], ['Physics', 'Nazarov', 2]]
      .map(([title, teacher, hours], i) => ({ _id: i + 1, title, teacher, hours }));
    return { students, courses };
  }

  function inspect(v, depth = 0) {
    const pad = '  '.repeat(depth);
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    if (v instanceof ObjectId) return `ObjectId('${v.hex}')`;
    if (v instanceof Date) return `ISODate('${v.toISOString()}')`;
    if (v instanceof RegExp) return String(v);
    if (typeof v === 'string') return depth ? `'${v.replace(/'/g, "\\'")}'` : v;
    if (typeof v !== 'object') return String(v);
    const isArr = Array.isArray(v);
    const items = isArr ? v.map(x => inspect(x, depth + 1)) : Object.entries(v).map(([k, x]) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : `'${k}'`) + ': ' + inspect(x, depth + 1));
    const open = isArr ? '[' : '{', close = isArr ? ']' : '}';
    if (!items.length) return open + close;
    const line = `${open} ${items.join(', ')} ${close}`;
    if (line.length + pad.length <= 76 && !line.includes('\n')) return line;
    return `${open}\n${items.map(i => pad + '  ' + i).join(',\n')}\n${pad}${close}`;
  }
  const inspectTop = v => (typeof v === 'string' ? v : inspect(v, 0).replace(/^'|'$/g, ''));

  function runMongo(code, msg) {
    const data = mongoSeed();
    const lines = [];
    let dbName = 'school';
    const print = (...a) => lines.push({ text: a.map(x => (typeof x === 'string' ? x : inspect(x, 1))).join(' ') });
    const coll = name => { if (!data[name]) data[name] = []; return new Collection(name, data[name]); };
    const db = new Proxy({
      getCollection: coll,
      getCollectionNames: () => Object.keys(data).filter(k => data[k].length),
      createCollection: name => { coll(name); return { ok: 1 }; },
      getName: () => dbName,
      dropDatabase: () => { Object.keys(data).forEach(k => delete data[k]); return { ok: 1, dropped: dbName }; }
    }, { get: (o, k) => (k in o ? o[k] : typeof k === 'string' ? coll(k) : undefined) });
    const show = v => {
      if (v === undefined) return;
      if (v instanceof Cursor) {
        const docs = v.toArray();
        if (!docs.length) { lines.push({ text: msg.mongoNone, cls: 'muted' }); return; }
        lines.push({ text: docs.length === 1 ? inspect(docs[0], 0) : '[\n' + docs.map(d => '  ' + inspect(d, 1)).join(',\n') + '\n]' });
      } else if (v instanceof Collection) lines.push({ text: dbName + '.' + v.name });
      else lines.push({ text: inspectTop(v) });
    };
    const statements = splitStatements(code);
    let body = '';
    statements.forEach(st => {
      const cmd = /^(show|use|it)\b\s*(\S*)/.exec(st);
      if (cmd && !/[(.=]/.test(st)) {
        body += `__cmd(${JSON.stringify(cmd[1])}, ${JSON.stringify(cmd[2])});\n`;
      } else if (/^(const|let|var|function|if|for|while|do|switch|try|return|class|throw|\{)\b/.test(st) || /^[\w$.\[\]'"]+\s*[-+*/]?=(?!=)/.test(st)) {
        body += st + ';\n';
      } else body += `__show((${st}));\n`;
    });
    const cmdFn = (c, arg) => {
      if (c === 'use') { dbName = arg || dbName; lines.push({ text: 'switched to db ' + dbName }); }
      else if (c === 'show' && /^(dbs|databases)$/.test(arg)) lines.push({ text: 'admin   40.00 KiB\nconfig  12.00 KiB\nlocal   40.00 KiB\n' + dbName.padEnd(8) + '72.00 KiB' });
      else if (c === 'show' && /^(collections|tables)$/.test(arg)) lines.push({ text: Object.keys(data).filter(k => data[k].length).join('\n') });
      else if (c === 'it') lines.push({ text: msg.mongoNone, cls: 'muted' });
      else throw new Error(c + ' ' + arg + ': command not supported here');
    };
    try {
      const fn = new Function('db', 'print', 'printjson', 'console', 'ObjectId', 'ISODate', '__show', '__cmd', '"use strict";\n' + body);
      fn(db, print, v => lines.push({ text: inspect(v, 0) }), { log: print, info: print, error: (...a) => lines.push({ text: a.join(' '), cls: 'err' }) },
        hex => new ObjectId(hex), s => (s ? new Date(s) : new Date()), show, cmdFn);
    } catch (e) {
      lines.push({ text: (e instanceof SyntaxError ? 'SyntaxError: ' : 'MongoServerError: ') + e.message, cls: 'err' });
    }
    if (!lines.length) lines.push({ text: msg.noOutput, cls: 'muted' });
    return { parts: lines };
  }

  /* ---------- shell helpers for Git and Docker simulators ---------- */
  function tokenize(line) {
    const out = [];
    const re = /"((?:\\.|[^"\\])*)"|'([^']*)'|(\S+)/g;
    let m;
    while ((m = re.exec(line))) out.push(m[1] !== undefined ? m[1].replace(/\\(.)/g, '$1') : m[2] !== undefined ? m[2] : m[3]);
    return out;
  }
  function shellLines(code) {
    const cmds = [];
    code.split('\n').forEach(raw => {
      const line = raw.replace(/^\s*\$\s+/, '').trim();
      if (!line || line.startsWith('#')) return;
      line.split(/\s*&&\s*|\s*;\s*/).forEach(part => { if (part) cmds.push(part); });
    });
    return cmds;
  }
  function seededHash(seed) {
    let h = 2166136261 ^ seed.length;
    for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    let out = '';
    for (let i = 0; i < 5; i++) { h = Math.imul(h ^ (h >>> 15), 2246822507); out += ((h >>> 0).toString(16)).padStart(8, '0'); }
    return out.slice(0, 40);
  }

  /* basic file commands shared by both simulators */
  function fileCommand(fs, argv, out, state) {
    const [cmd, ...args] = argv;
    const redirect = args.findIndex(a => a === '>' || a === '>>');
    if (cmd === 'echo') {
      if (redirect >= 0) {
        const file = args[redirect + 1];
        const text = args.slice(0, redirect).join(' ') + '\n';
        fs[file] = args[redirect] === '>>' ? (fs[file] || '') + text : text;
      } else out(args.join(' '));
      return true;
    }
    if (cmd === 'touch') { args.forEach(f => { if (!(f in fs)) fs[f] = ''; }); return true; }
    if (cmd === 'ls') { out(Object.keys(fs).filter(f => !f.includes('/')).sort().join('  ') + (state.dirs.length ? '  ' + state.dirs.map(d => d + '/').join('  ') : '')); return true; }
    if (cmd === 'cat') { args.forEach(f => (f in fs ? out(fs[f].replace(/\n$/, '')) : out(`cat: ${f}: No such file or directory`, 'err'))); return true; }
    if (cmd === 'rm') { args.filter(a => !a.startsWith('-')).forEach(f => delete fs[f]); return true; }
    if (cmd === 'mkdir') { args.filter(a => !a.startsWith('-')).forEach(d => state.dirs.push(d)); return true; }
    if (cmd === 'pwd') { out('/home/student/' + state.cwd); return true; }
    if (cmd === 'cd') { if (args[0] && args[0] !== '..' && args[0] !== '~') state.cwd = args[0]; return true; }
    if (cmd === 'clear') return true;
    return false;
  }

  /* ---------- Git practice simulator ---------- */
  function runGit(code, msg) {
    const parts = [{ text: msg.gitSim, cls: 'note' }];
    const out = (text, cls = '') => { if (text !== undefined && text !== '') parts.push({ text, cls }); };
    const fs = { 'index.html': '<h1>Hello, ECOCODE!</h1>\n', 'style.css': 'h1 { color: green; }\n', 'README.md': '# My project\n' };
    const state = { cwd: 'my-project', dirs: [] };
    let inited = true, branch = 'main', remote = null, counter = 0;
    const branches = { main: null };
    const commits = {};
    let index = {};
    const headFiles = () => (branches[branch] ? commits[branches[branch]].files : {});
    const short = h => h.slice(0, 7);
    const changes = () => {
      const head = headFiles();
      const staged = [], unstaged = [], untracked = [];
      const names = new Set([...Object.keys(fs), ...Object.keys(index), ...Object.keys(head)]);
      [...names].sort().forEach(f => {
        const inIndex = f in index, inHead = f in head, inWork = f in fs;
        if (inIndex && (!inHead || index[f] !== head[f])) staged.push([inHead ? 'modified' : 'new file', f]);
        if (!inIndex && inHead) staged.push(['deleted', f]);
        if (inWork && !inIndex && !inHead) untracked.push(f);
        else if (inIndex && inWork && fs[f] !== index[f]) unstaged.push(['modified', f]);
        else if (inIndex && !inWork) unstaged.push(['deleted', f]);
      });
      return { staged, unstaged, untracked };
    };
    const needRepo = () => { if (!inited) { out('fatal: not a git repository (or any of the parent directories): .git', 'err'); return false; } return true; };
    const commitNow = (message, all) => {
      if (all) Object.keys(index).forEach(f => { if (f in fs) index[f] = fs[f]; else delete index[f]; });
      const { staged } = changes();
      if (!staged.length) { out(`On branch ${branch}\nnothing to commit, working tree clean`); return; }
      const parent = branches[branch];
      const hash = seededHash(message + (++counter) + branch);
      commits[hash] = { hash, message, parent, files: { ...index }, branch };
      branches[branch] = hash;
      const ins = staged.reduce((n, [, f]) => n + ((index[f] || '').split('\n').length - 1), 0);
      out(`[${branch}${parent ? '' : ' (root-commit)'} ${short(hash)}] ${message}\n ${staged.length} file${staged.length > 1 ? 's' : ''} changed, ${ins} insertion${ins === 1 ? '' : 's'}(+)` +
        staged.filter(([k]) => k === 'new file').map(([, f]) => `\n create mode 100644 ${f}`).join(''));
    };
    const history = from => { const list = []; let h = from; const seen = new Set(); while (h && !seen.has(h)) { seen.add(h); list.push(commits[h]); h = commits[h].parent; } return list; };

    for (const line of shellLines(code)) {
      parts.push({ text: '$ ' + line, cls: 'cmd' });
      const argv = tokenize(line);
      if (argv[0] !== 'git') {
        if (!fileCommand(fs, argv, out, state)) out(`${argv[0]}: command not found`, 'err');
        continue;
      }
      const [, sub, ...a] = argv;
      const flag = f => a.includes(f);
      const valueOf = f => { const i = a.indexOf(f); return i >= 0 ? a[i + 1] : undefined; };
      switch (sub) {
        case undefined: case 'help': case '--help': out('usage: git <command> [<args>]\n   init, clone, add, status, commit, log, branch, switch, checkout, merge, diff, remote, push, pull'); break;
        case '--version': case 'version': out('git version 2.47.1'); break;
        case 'config': if (a.length === 1 || flag('--get')) out(a[a.length - 1] === 'user.name' ? 'Student' : a[a.length - 1] === 'user.email' ? 'student@ecocode.tj' : ''); break;
        case 'init':
          out(inited && Object.keys(commits).length ? `Reinitialized existing Git repository in /home/student/${state.cwd}/.git/` : `Initialized empty Git repository in /home/student/${state.cwd}/.git/`);
          inited = true; break;
        case 'clone': {
          const url = a.find(x => !x.startsWith('-')) || '';
          const name = (a.filter(x => !x.startsWith('-'))[1]) || url.split('/').pop().replace(/\.git$/, '') || 'project';
          out(`Cloning into '${name}'...\nremote: Enumerating objects: 42, done.\nremote: Counting objects: 100% (42/42), done.\nReceiving objects: 100% (42/42), 8.10 KiB | 2.7 MiB/s, done.\nResolving deltas: 100% (9/9), done.`);
          state.dirs.push(name); break;
        }
        case 'status': {
          if (!needRepo()) break;
          const { staged, unstaged, untracked } = changes();
          if (flag('-s') || flag('--short')) {
            staged.forEach(([k, f]) => out((k === 'new file' ? 'A ' : k === 'deleted' ? 'D ' : 'M ') + ' ' + f));
            unstaged.forEach(([k, f]) => out(' ' + (k === 'deleted' ? 'D' : 'M') + ' ' + f));
            untracked.forEach(f => out('?? ' + f));
            break;
          }
          let s = `On branch ${branch}\n`;
          if (!branches[branch]) s += '\nNo commits yet\n';
          if (staged.length) s += '\nChanges to be committed:\n  (use "git restore --staged <file>..." to unstage)\n' + staged.map(([k, f]) => `\t${(k + ':').padEnd(12)}${f}`).join('\n') + '\n';
          if (unstaged.length) s += '\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n' + unstaged.map(([k, f]) => `\t${(k + ':').padEnd(12)}${f}`).join('\n') + '\n';
          if (untracked.length) s += '\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n' + untracked.map(f => '\t' + f).join('\n') + '\n';
          if (!staged.length && !unstaged.length && !untracked.length) s += branches[branch] ? 'nothing to commit, working tree clean' : '\nnothing to commit (create/copy files and use "git add" to track)';
          else if (!staged.length && !unstaged.length) s += '\nnothing added to commit but untracked files present (use "git add" to track)';
          else if (!staged.length) s += '\nno changes added to commit (use "git add" and/or "git commit -a")';
          out(s.trimEnd()); break;
        }
        case 'add': {
          if (!needRepo()) break;
          const targets = a.filter(x => !x.startsWith('-'));
          if (!targets.length && !flag('-A') && !flag('--all')) { out('Nothing specified, nothing added.\nhint: Maybe you wanted to say \'git add .\'?', 'err'); break; }
          const all = flag('-A') || flag('--all') || targets.includes('.') || targets.includes('*');
          const list = all ? [...new Set([...Object.keys(fs), ...Object.keys(index)])] : targets;
          for (const f of list) {
            if (f in fs) index[f] = fs[f];
            else if (f in index) delete index[f];
            else { out(`fatal: pathspec '${f}' did not match any files`, 'err'); break; }
          }
          break;
        }
        case 'restore': case 'reset': {
          if (!needRepo()) break;
          const files = a.filter(x => !x.startsWith('-'));
          const head = headFiles();
          if (sub === 'restore' && !flag('--staged')) { files.forEach(f => { if (f in index) fs[f] = index[f]; }); break; }
          (files.length ? files : Object.keys(index)).forEach(f => { if (f in head) index[f] = head[f]; else delete index[f]; });
          if (sub === 'reset' && !files.length) out('Unstaged changes after reset.');
          break;
        }
        case 'rm': { a.filter(x => !x.startsWith('-')).forEach(f => { delete fs[f]; delete index[f]; out(`rm '${f}'`); }); break; }
        case 'commit': {
          if (!needRepo()) break;
          const m = valueOf('-m') ?? valueOf('-am') ?? valueOf('--message');
          if (m === undefined) { out('error: please write a message with -m "your message"', 'err'); break; }
          commitNow(m, flag('-a') || flag('-am')); break;
        }
        case 'log': {
          if (!needRepo()) break;
          if (!branches[branch]) { out(`fatal: your current branch '${branch}' does not have any commits yet`, 'err'); break; }
          const list = history(branches[branch]);
          const n = Number((a.find(x => /^-\d+$/.test(x)) || '-0').slice(1)) || list.length;
          if (flag('--oneline')) out(list.slice(0, n).map((c, i) => `${short(c.hash)} ${i === 0 ? `(HEAD -> ${branch}) ` : ''}${c.message}`).join('\n'));
          else out(list.slice(0, n).map((c, i) => `commit ${c.hash}${i === 0 ? ` (HEAD -> ${branch})` : ''}\nAuthor: Student <student@ecocode.tj>\nDate:   Wed Dec 23 10:${String(10 + counter - i).padStart(2, '0')}:00 2026 +0500\n\n    ${c.message}`).join('\n\n'));
          break;
        }
        case 'branch': {
          if (!needRepo()) break;
          const names = a.filter(x => !x.startsWith('-'));
          if (flag('-d') || flag('-D')) { names.forEach(n => { if (n === branch) out(`error: cannot delete branch '${n}' used by worktree`, 'err'); else if (n in branches) { delete branches[n]; out(`Deleted branch ${n}.`); } else out(`error: branch '${n}' not found`, 'err'); }); break; }
          if (names.length) {
            if (!branches[branch]) { out(`fatal: not a valid object name: '${branch}'`, 'err'); break; }
            if (names[0] in branches) out(`fatal: a branch named '${names[0]}' already exists`, 'err'); else branches[names[0]] = branches[branch];
            break;
          }
          out(Object.keys(branches).sort().map(b => (b === branch ? '* ' : '  ') + b).join('\n')); break;
        }
        case 'checkout': case 'switch': {
          if (!needRepo()) break;
          const create = flag('-b') || flag('-c') || flag('-B');
          const name = a.filter(x => !x.startsWith('-'))[0];
          if (!name) { out('fatal: missing branch name', 'err'); break; }
          if (sub === 'checkout' && !create && !(name in branches) && name in fs) { if (name in index) fs[name] = index[name]; out('Updated 1 path from the index'); break; }
          if (create) {
            if (name in branches) { out(`fatal: a branch named '${name}' already exists`, 'err'); break; }
            branches[name] = branches[branch]; branch = name; out(`Switched to a new branch '${name}'`); break;
          }
          if (!(name in branches)) { out(`error: pathspec '${name}' did not match any file(s) known to git`, 'err'); break; }
          branch = name;
          if (branches[name]) { const files = commits[branches[name]].files; Object.keys(fs).forEach(f => { if (f in index && !(f in files)) delete fs[f]; }); Object.assign(fs, files); index = { ...files }; }
          out(`Switched to branch '${name}'`); break;
        }
        case 'merge': {
          if (!needRepo()) break;
          const other = a.find(x => !x.startsWith('-'));
          if (!(other in branches)) { out(`merge: ${other} - not something we can merge`, 'err'); break; }
          const ours = branches[branch], theirs = branches[other];
          if (!theirs || theirs === ours || (ours && history(ours).some(c => c.hash === theirs))) { out('Already up to date.'); break; }
          if (!ours || history(theirs).some(c => c.hash === ours)) {
            branches[branch] = theirs; const files = commits[theirs].files; Object.assign(fs, files); index = { ...files };
            out(`Updating ${short(ours || theirs)}..${short(theirs)}\nFast-forward\n ${Object.keys(files).length} files in the project`); break;
          }
          const merged = { ...commits[ours].files, ...commits[theirs].files };
          const hash = seededHash('merge' + other + (++counter));
          commits[hash] = { hash, message: `Merge branch '${other}'`, parent: ours, files: merged, branch };
          branches[branch] = hash; Object.assign(fs, merged); index = { ...merged };
          out("Merge made by the 'ort' strategy."); break;
        }
        case 'diff': {
          if (!needRepo()) break;
          const base = flag('--staged') || flag('--cached') ? headFiles() : index;
          const target = flag('--staged') || flag('--cached') ? index : fs;
          const lines = [];
          Object.keys(target).sort().forEach(f => {
            if (!(f in base) || base[f] === target[f]) return;
            lines.push(`diff --git a/${f} b/${f}\n--- a/${f}\n+++ b/${f}`);
            (base[f] || '').split('\n').filter(Boolean).forEach(l => lines.push('-' + l));
            target[f].split('\n').filter(Boolean).forEach(l => lines.push('+' + l));
          });
          out(lines.join('\n')); break;
        }
        case 'remote': {
          if (a[0] === 'add') { remote = { name: a[1], url: a[2] }; }
          else if (flag('-v')) out(remote ? `${remote.name}\t${remote.url} (fetch)\n${remote.name}\t${remote.url} (push)` : '');
          else out(remote ? remote.name : '');
          break;
        }
        case 'push': {
          if (!remote) { out("fatal: 'origin' does not appear to be a git repository\nfatal: Could not read from remote repository.", 'err'); break; }
          if (!branches[branch]) { out(`error: src refspec ${branch} does not match any`, 'err'); break; }
          out(`Enumerating objects: 5, done.\nWriting objects: 100% (5/5), 512 bytes | 512.00 KiB/s, done.\nTo ${remote.url}\n * [new branch]      ${branch} -> ${branch}` + (flag('-u') ? `\nbranch '${branch}' set up to track '${remote.name}/${branch}'.` : ''));
          break;
        }
        case 'pull': case 'fetch': out(remote ? 'Already up to date.' : "fatal: 'origin' does not appear to be a git repository", remote ? '' : 'err'); break;
        default: out(`git: '${sub}' is not a git command. See 'git --help'.`, 'err');
      }
    }
    return { parts };
  }

  /* ---------- Docker practice simulator ---------- */
  function runDocker(code, msg) {
    const parts = [{ text: msg.dockerSim, cls: 'note' }];
    const out = (text, cls = '') => { if (text) parts.push({ text, cls }); };
    const fs = {}, state = { cwd: 'my-app', dirs: [] };
    let dockerfile = 'FROM python:3.12-slim\nWORKDIR /app\nCOPY . .\nRUN pip install -r requirements.txt\nCMD ["python", "app.py"]';
    const lines = code.split('\n');
    const dfLines = lines.filter(l => /^\s*(FROM|RUN|COPY|ADD|WORKDIR|CMD|ENTRYPOINT|EXPOSE|ENV|ARG|LABEL|USER|VOLUME)\b/.test(l));
    if (dfLines.length) dockerfile = dfLines.join('\n');
    const script = lines.filter(l => !dfLines.includes(l)).join('\n');
    const images = { 'hello-world': { id: seededHash('hw').slice(0, 12), size: '13.3kB', cmd: 'hello' } };
    const containers = [];
    const known = { nginx: '192MB', python: '1.02GB', node: '1.1GB', ubuntu: '78.1MB', alpine: '7.8MB', mysql: '603MB', postgres: '438MB', redis: '117MB', 'hello-world': '13.3kB' };
    const hello = 'Hello from Docker!\nThis message shows that your installation appears to be working correctly.';
    const pull = name => {
      const base = name.split(':')[0];
      out(`Unable to find image '${name.includes(':') ? name : name + ':latest'}' locally\nlatest: Pulling from library/${base}\nDigest: sha256:${seededHash(name)}\nStatus: Downloaded newer image for ${base}:latest`);
      images[base] = { id: seededHash(base).slice(0, 12), size: known[base] || '120MB', cmd: base === 'hello-world' ? 'hello' : base };
    };
    for (const line of shellLines(script)) {
      parts.push({ text: '$ ' + line, cls: 'cmd' });
      const argv = tokenize(line);
      if (argv[0] === 'docker-compose') argv.splice(0, 1, 'docker', 'compose');
      if (argv[0] !== 'docker') { if (!fileCommand(fs, argv, out, state)) out(`${argv[0]}: command not found`, 'err'); continue; }
      const [, sub, ...a] = argv;
      const opt = f => { const i = a.indexOf(f); return i >= 0 ? a[i + 1] : undefined; };
      const positional = () => { const list = []; for (let i = 0; i < a.length; i++) { if (a[i].startsWith('-')) { if (/^-(t|p|e|v|-name|-tag|-publish|-env|-volume|w|u)$/.test(a[i])) i++; continue; } list.push(a[i]); } return list; };
      switch (sub) {
        case '--version': case 'version': out('Docker version 27.4.0, build bde2b89'); break;
        case 'build': {
          const tag = (opt('-t') || opt('--tag') || 'untitled').split(':')[0];
          const steps = dockerfile.split('\n').filter(Boolean);
          out(steps.map((s, i) => `#${i + 1} [${i + 1}/${steps.length}] ${s}` + (i === 0 ? '' : '\n#' + (i + 1) + ' DONE 0.' + (i + 2) + 's')).join('\n') + `\n#${steps.length + 1} exporting to image\n#${steps.length + 1} naming to docker.io/library/${tag}:latest done`);
          images[tag] = { id: seededHash(tag + dockerfile).slice(0, 12), size: '152MB', cmd: tag }; break;
        }
        case 'pull': { const n = positional()[0]; if (n) pull(n); break; }
        case 'images': case 'image': {
          if (sub === 'image' && a[0] !== 'ls') { out('Usage: docker image ls', 'err'); break; }
          out('REPOSITORY      TAG       IMAGE ID       SIZE\n' + Object.entries(images).map(([n, i]) => `${n.padEnd(16)}latest    ${i.id}   ${i.size}`).join('\n')); break;
        }
        case 'run': {
          const pos = positional();
          const name = (pos[0] || '').split(':')[0];
          if (!name) { out('"docker run" requires at least 1 argument.', 'err'); break; }
          if (!images[name]) pull(name);
          const id = seededHash(name + containers.length);
          const port = opt('-p') || opt('--publish');
          const c = { id: id.slice(0, 12), image: name, name: opt('--name') || ['happy_turing', 'brave_curie', 'eager_khayyam', 'calm_sino'][containers.length % 4], status: 'Up 2 seconds', ports: port ? `0.0.0.0:${port.split(':')[0]}->${port.split(':')[1] || port}/tcp` : '' };
          const detached = a.includes('-d') || a.includes('--detach') || /-\w*d/.test(a.filter(x => /^-[a-z]+$/.test(x)).join(''));
          if (images[name].cmd === 'hello') { out(hello); c.status = 'Exited (0) 1 second ago'; }
          else if (detached) out(id);
          else if (/^(ubuntu|alpine)$/.test(name)) { out(pos.slice(1).join(' ') ? '(runs: ' + pos.slice(1).join(' ') + ')' : ''); c.status = 'Exited (0) 1 second ago'; }
          else out(msg.dockerRunning.replace('{n}', name) + (port ? '\n→ http://localhost:' + port.split(':')[0] : ''));
          containers.push(c); break;
        }
        case 'ps': case 'container': {
          const all = a.includes('-a') || a.includes('--all');
          const list = containers.filter(c => all || c.status.startsWith('Up'));
          out('CONTAINER ID   IMAGE         STATUS                     PORTS                  NAMES\n' + list.map(c => `${c.id}   ${c.image.padEnd(12)}  ${c.status.padEnd(25)}  ${c.ports.padEnd(21)}  ${c.name}`).join('\n')); break;
        }
        case 'stop': case 'start': case 'restart': case 'rm': case 'logs': case 'exec': case 'kill': {
          const target = positional()[0];
          const c = containers.find(x => x.name === target || x.id.startsWith(target || '~'));
          if (!c) { out(`Error response from daemon: No such container: ${target}`, 'err'); break; }
          if (sub === 'rm') { if (c.status.startsWith('Up') && !a.includes('-f')) { out('Error: cannot remove a running container. Stop it first or use -f', 'err'); break; } containers.splice(containers.indexOf(c), 1); out(target); }
          else if (sub === 'logs') out(images[c.image]?.cmd === 'hello' ? hello : msg.dockerRunning.replace('{n}', c.image));
          else if (sub === 'exec') out('(command ran inside ' + c.name + ')');
          else { c.status = sub === 'stop' || sub === 'kill' ? 'Exited (0) 1 second ago' : 'Up 1 second'; out(target); }
          break;
        }
        case 'rmi': { const n = positional()[0]; if (images[n]) { delete images[n]; out('Untagged: ' + n + ':latest'); } else out(`Error: No such image: ${n}`, 'err'); break; }
        case 'compose': out(a[0] === 'up' ? '[+] Running 2/2\n ✔ Network my-app_default  Created\n ✔ Container my-app-web-1  Started' : a[0] === 'down' ? '[+] Running 2/2\n ✔ Container my-app-web-1  Removed\n ✔ Network my-app_default  Removed' : 'docker compose ' + a.join(' ')); break;
        default: out(`docker: '${sub}' is not a docker command.\nSee 'docker --help'`, 'err');
      }
    }
    return { parts };
  }

  ECO.run = { MODES, STARTERS, COURSE_MODE, webDoc, checkWeb, runRemote, runKotlin, runGo, runTypeScript, runJson, runMongo, runGit, runDocker, wrap, splitStatements };
})();
