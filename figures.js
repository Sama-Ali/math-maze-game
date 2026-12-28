/* الرسوم التوضيحية: تُرسم من بيانات السؤال، وتستخدمها اللعبة وصفحة التعديل */
(function () {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const ar = v => window.MazeQuestions.toArabic(v);
  const num = s => parseInt(String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 10) || 0;
  const COLORS = { 'رمادي': '#a3a8b4', 'أحمر': '#f0485a', 'أزرق': '#3d8bfd', 'أخضر': '#2fb56a', 'أصفر': '#ffd02e', 'برتقالي': '#ff8f2b', 'بنفسجي': '#8f6bff', 'وردي': '#ff7fae', 'أسود': '#3c3c46', 'أبيض': '#ffffff' };

  const rows = data => String(data).split('\n').map(l => l.trim()).filter(Boolean).slice(0, 10).map(l => {
    const k = l.lastIndexOf(':');
    const raw = k < 0 ? '' : l.slice(k + 1).trim();
    return { label: (k < 0 ? l : l.slice(0, k)).trim(), raw, n: Math.min(30, num(raw)) };
  });

  function tallyMarks(n) {
    let out = '';
    for (let left = n; left > 0; left -= 5) {
      const c = Math.min(5, left), sticks = Math.min(4, c);
      let p = '';
      for (let i = 0; i < sticks; i++) p += `M${42 - i * 10} 5V35`;
      if (c === 5) p += 'M4 30L50 10';
      out += `<svg viewBox="0 0 54 40"><path d="${p}" fill="none" stroke="#d02c68" stroke-width="4" stroke-linecap="round"/></svg>`;
    }
    return out;
  }

  const draw = {
    tally: f => `<table class="fg-t"><tr><th>${esc(f.title || 'النوع')}</th><th>الإشارات</th></tr>${rows(f.data).map(r =>
      `<tr><td>${esc(r.label)}</td><td><div class="fg-tm">${tallyMarks(r.n)}</div></td></tr>`).join('')}</table>`,

    bars: f => {
      const rs = rows(f.data), max = Math.max(10, ...rs.map(r => r.n));
      const step = max > 12 ? 5 : 1, ticks = [];
      for (let i = 0; i <= max; i += step) ticks.push(i);
      return `<div class="fg-b">${f.title ? `<div class="fg-h">${esc(f.title)}</div>` : ''}<div class="fg-bg">${rs.map((r, i) =>
        `<span class="l">${esc(r.label)}</span><span class="tr" style="--n:${max}"><i style="width:${r.n / max * 100}%;background-color:${['#ff7fa6', '#5aa9ff', '#ffc928', '#ff9a3d', '#8f6bff'][i % 5]}"></i></span>`).join('')}
        <span></span><span class="ax">${ticks.map(t => `<b style="right:${t / max * 100}%">${ar(t)}</b>`).join('')}</span></div></div>`;
    },

    picto: f => {
      const rs = rows(f.data), key = rs.find(r => r.label === 'المفتاح');
      return `<div>${f.title ? `<div class="fg-h">${esc(f.title)}</div>` : ''}<table class="fg-t">${rs.filter(r => r !== key).map(r => {
        const sp = r.label.indexOf(' '), ic = sp < 0 ? '⭐' : r.label.slice(0, sp), name = sp < 0 ? r.label : r.label.slice(sp + 1);
        return `<tr><td>${esc(name)}</td><td class="fg-p">${`<span>${esc(ic)}</span>`.repeat(r.n)}</td></tr>`;
      }).join('')}</table>${key ? `<div class="fg-k">المفتاح: كل صورة = <b>${esc(key.raw)}</b></div>` : ''}</div>`;
    },

    column: f => {
      const m = String(f.data).match(/([٠-٩]+)\s*([+−×-])\s*([٠-٩]+)/);
      return m ? `<div class="fg-c"><span></span><b>${m[1]}</b><i>${m[2]}</i><b>${m[3]}</b></div>` : '';
    },

    bag: f => {
      const cubes = rows(f.data).flatMap(r => Array(r.n).fill(COLORS[r.label] || COLORS['رمادي'])).slice(0, 20);
      // ترتيب ثابت يخلط الألوان
      const mixed = cubes.map((c, i) => [c, (i * 7) % 20]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      const per = mixed.length > 12 ? 5 : 4, s = 150 / per - 4;
      return `<svg class="fg-bag" viewBox="0 0 240 250" role="img" aria-label="كيس مكعبات">
        <path d="M62 46C30 90 18 140 22 200C24 232 40 240 120 240S216 232 218 200C222 140 210 90 178 46Z" fill="#fff3da" stroke="#d9a05a" stroke-width="5"/>
        ${mixed.map((c, i) => {
          const row = Math.floor(i / per), x = 47 + (i % per) * (s + 4), y = 226 - (row + 1) * (s + 4);
          const d = s * .22;
          return `<g stroke="rgba(50,30,60,.45)" stroke-width="1.6" stroke-linejoin="round"><rect x="${x}" y="${y + d}" width="${s - d}" height="${s - d}" fill="${c}"/>
            <path d="M${x} ${y + d}l${d} ${-d}h${s - d}l${-d} ${d}z" fill="${c}"/><path d="M${x} ${y + d}l${d} ${-d}h${s - d}l${-d} ${d}z" fill="#fff" opacity=".45"/>
            <path d="M${x + s - d} ${y + d}l${d} ${-d}v${s - d}l${-d} ${d}z" fill="${c}"/><path d="M${x + s - d} ${y + d}l${d} ${-d}v${s - d}l${-d} ${d}z" fill="#000" opacity=".16"/></g>`;
        }).join('')}
        <path d="M58 48C40 20 70 12 88 22C104 8 136 8 152 22C170 12 200 20 182 48Z" fill="#ffe3ae" stroke="#d9a05a" stroke-width="5"/>
        <rect x="54" y="42" width="132" height="13" rx="6.5" fill="#ff5f8f"/></svg>`;
    },
  };

  const css = document.createElement('style');
  css.textContent = `
.fg-t{border-collapse:separate;border-spacing:0;background:#fff;border-radius:.8em;overflow:hidden;box-shadow:0 0 0 .14em #ffc2d3;font-weight:800;margin:auto}
.fg-t th{background:#ff7fa6;color:#fff;font-weight:900;padding:.45em .9em}
.fg-t td{padding:.5em .9em;border-top:.1em solid #ffe0e8}
.fg-t td+td,.fg-t th+th{border-right:.1em solid #ffe0e8}
.fg-tm{display:flex;gap:.5em;min-width:5.4em;min-height:1.9em}.fg-tm svg{height:1.9em}
.fg-p{white-space:nowrap;min-width:7em}.fg-p span{font-size:1.45em;margin-left:.2em}
.fg-h{text-align:center;font-weight:900;font-size:1.1em;margin-bottom:.45em;color:#d02c68}
.fg-k{text-align:center;margin-top:.7em;font-weight:800;background:#fff6d6;border-radius:.6em;padding:.4em .8em;box-shadow:0 0 0 .12em #ffd95e}
.fg-k b{color:#d02c68;font-size:1.2em}
.fg-b{width:100%;min-width:min(20em,100%)}
.fg-bg{display:grid;grid-template-columns:auto 1fr;gap:.45em .7em;align-items:center;background:#fff;border-radius:.8em;padding:.9em .9em .5em 1.3em;box-shadow:0 0 0 .14em #ffc2d3}
.fg-bg .l{font-weight:800;white-space:nowrap}
.fg-bg .tr{position:relative;height:1.75em;background:#fff5f7;box-shadow:0 0 0 .1em #e9c3cf;display:block}
.fg-bg .tr i{display:block;height:100%}
.fg-bg .tr::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(to left,transparent 0 calc(100%/var(--n) - 1.5px),rgba(71,32,74,.35) calc(100%/var(--n) - 1.5px) calc(100%/var(--n)))}
.fg-bg .ax{position:relative;height:1.5em}.fg-bg .ax b{position:absolute;transform:translateX(50%);font-weight:900;font-size:.95em}
.fg-c{display:inline-grid;grid-template-columns:auto auto;gap:0 .35em;align-items:center;font-family:Lalezar,cursive;font-size:3.6em;line-height:1.15;background:#fff;border-radius:.3em;padding:.2em .6em .45em;box-shadow:0 0 0 .04em #ffc2d3;direction:rtl}
.fg-c b{font-weight:400;letter-spacing:.08em;text-align:right}.fg-c i{font-style:normal;color:#ff5f8f}
.fg-c::after{content:"";grid-column:1/-1;height:.07em;background:#47204a;border-radius:9px}
.fg-bag{width:13em;max-width:100%;display:block;margin:auto}`;
  document.head.appendChild(css);

  window.MazeFigures = { html: f => (f && draw[f.type] ? draw[f.type](f) : '') };
})();
