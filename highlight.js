'use strict';
(function () {
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const span = (cls, text) => `<span class="tk-${cls}">${esc(text)}</span>`;

  function lexer(rules, flags = '') {
    const source = rules.map(([re]) => `(${re.source})`).join('|');
    return code => {
      const re = new RegExp(source, 'g' + flags);
      let out = '', last = 0, m;
      while ((m = re.exec(code))) {
        if (m[0] === '') { re.lastIndex++; continue; }
        out += esc(code.slice(last, m.index));
        let g = 1, idx = 0;
        for (let i = 0; i < rules.length; i++) {
          if (m[g] !== undefined) { idx = i; break; }
          g += 1 + new RegExp(rules[i][0].source + '|').exec('').length - 1;
        }
        out += span(rules[idx][1], m[0]);
        last = re.lastIndex;
      }
      return out + esc(code.slice(last));
    };
  }

  const words = list => new RegExp(`\\b(?:${list})\\b`);

  const js = lexer([
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//, 'com'],
    [/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/, 'str'],
    [words('const|let|var|function|return|if|else|for|while|do|break|continue|new|class|this|typeof|of|in|switch|case|default|try|catch|throw|async|await|import|export'), 'key'],
    [words('true|false|null|undefined|NaN'), 'num'],
    [/\b\d+(?:\.\d+)?\b/, 'num'],
    [/\b[A-Za-z_$][\w$]*(?=\s*\()/, 'fn']
  ]);

  const python = lexer([
    [/#[^\n]*/, 'com'],
    [/[fFrR]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/, 'str'],
    [words('def|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|class|try|except|finally|with|lambda|pass|break|continue|global|yield|del'), 'key'],
    [words('True|False|None'), 'num'],
    [/\b\d+(?:\.\d+)?\b/, 'num'],
    [/\b[A-Za-z_]\w*(?=\s*\()/, 'fn']
  ]);

  const sql = lexer([
    [/--[^\n]*/, 'com'],
    [/'(?:''|[^'])*'/, 'str'],
    [words('SELECT|FROM|WHERE|AND|OR|NOT|ORDER|BY|ASC|DESC|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|JOIN|INNER|LEFT|RIGHT|OUTER|ON|AS|GROUP|HAVING|DISTINCT|LIKE|IN|BETWEEN|IS|NULL|PRIMARY|KEY|FOREIGN|REFERENCES|INTEGER|TEXT|REAL|DATE|UNIQUE|DEFAULT'), 'key'],
    [words('COUNT|SUM|AVG|MIN|MAX|ROUND|UPPER|LOWER|LENGTH'), 'fn'],
    [/\b\d+(?:\.\d+)?\b/, 'num']
  ], 'i');

  const cpp = lexer([
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//, 'com'],
    [/#\s*\w+[^\n]*/, 'pre'],
    [/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])'/, 'str'],
    [words('int|double|float|char|bool|void|string|long|short|unsigned|const|auto|return|if|else|for|while|do|switch|case|default|break|continue|using|namespace|class|struct|new|delete|true|false|cout|cin|endl|getline'), 'key'],
    [/\b\d+(?:\.\d+)?\b/, 'num'],
    [/\b[A-Za-z_]\w*(?=\s*\()/, 'fn']
  ]);

  const css = lexer([
    [/\/\*[\s\S]*?\*\//, 'com'],
    [/"[^"\n]*"|'[^'\n]*'/, 'str'],
    [/@[\w-]+/, 'key'],
    [/[^{};\n][^{};]*?(?=\s*\{)/, 'sel'],
    [/[\w-]+(?=\s*:(?!:)[^;{}]*[;}\n])/, 'prop'],
    [/#[0-9a-fA-F]{3,8}\b|-?\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|fr|s|ms|deg)?/, 'num']
  ]);

  const clike = lexer([
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//, 'com'],
    [/#\s*(?:include|define|pragma)[^\n]*/, 'pre'],
    [/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/, 'str'],
    [words('abstract|as|async|await|bool|boolean|break|byte|case|catch|char|class|const|continue|data|def|default|defer|do|double|dynamic|else|enum|export|extends|false|final|finally|float|fn|for|from|func|fun|go|if|impl|implements|import|in|int|interface|is|let|long|map|match|mod|mut|namespace|new|nil|null|object|override|package|private|protected|pub|public|range|readonly|return|self|short|static|string|String|struct|super|switch|this|throw|throws|trait|true|try|type|typeof|undefined|use|using|val|var|void|when|where|while|with|yield'), 'key'],
    [/\$[A-Za-z_]\w*/, 'attr'],
    [/\b\d+(?:\.\d+)?\b/, 'num'],
    [/\b[A-Za-z_]\w*!?(?=\s*\()/, 'fn']
  ]);

  const script = lexer([
    [/#[^\n]*/, 'com'],
    [/"(?:\\.|[^"\\\n])*"|'[^'\n]*'/, 'str'],
    [words('if|then|else|elif|fi|for|while|do|done|in|case|esac|function|return|def|end|class|module|puts|print|echo|require|unless|until|yield|nil|true|false|TRUE|FALSE|NULL|library|git|docker|sudo|cd|ls|mkdir|FROM|RUN|COPY|WORKDIR|CMD|EXPOSE|ENV'), 'key'],
    [/\$\{?[A-Za-z_]\w*\}?|--?[a-zA-Z][\w-]*/, 'attr'],
    [/\b\d+(?:\.\d+)?\b/, 'num'],
    [/\b[A-Za-z_.]\w*(?=\s*\()/, 'fn']
  ]);

  function tag(text) {
    const m = /^(<\/?)([\w-]+)([\s\S]*?)(\/?>)$/.exec(text);
    if (!m) return span('tag', text);
    const attrs = m[3].replace(/([\w-:]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)?|([^\s]+)/g, (all, name, eq, val) => {
      if (!name) return esc(all);
      return `<span class="tk-attr">${esc(name)}</span>${esc(eq || '')}${val ? `<span class="tk-val">${esc(val)}</span>` : ''}`;
    });
    return span('tag', m[1] + m[2]) + attrs + span('tag', m[4]);
  }

  function html(code) {
    let out = '', last = 0;
    const re = /<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<(style|script)\b[^>]*>([\s\S]*?)<\/\1\s*>|<\/?[a-zA-Z][^<>]*>/gi;
    let m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const t = m[0];
      if (t.startsWith('<!--')) out += span('com', t);
      else if (/^<!DOCTYPE/i.test(t)) out += span('pre', t);
      else if (m[1]) {
        const open = t.slice(0, t.indexOf('>') + 1);
        const close = t.slice(t.lastIndexOf('<'));
        out += tag(open) + (m[1].toLowerCase() === 'style' ? css(m[2]) : js(m[2])) + tag(close);
      } else out += tag(t);
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  const langs = { html, web: html, css, javascript: js, js, python, sql, cpp, clike, script, json: js };

  window.ECO = window.ECO || {};
  window.ECO.highlight = (code, lang) => {
    const fn = langs[lang];
    try { return fn ? fn(code) : esc(code); } catch { return esc(code); }
  };
  window.ECO.langOf = courseId => ({ html: 'html', css: 'html', javascript: 'html', python: 'python', pandas: 'python', sql: 'sql', postgresql: 'sql', cpp: 'cpp',
    java: 'clike', csharp: 'clike', typescript: 'js', php: 'clike', go: 'clike', rust: 'clike', swift: 'clike', kotlin: 'clike', dart: 'clike',
    nodejs: 'js', json: 'js', mongodb: 'js', react: 'js', vue: 'html', bootstrap: 'html', tailwind: 'html',
    ruby: 'script', r: 'script', bash: 'script', linux: 'script', git: 'script', docker: 'script' })[courseId] || null;
})();
