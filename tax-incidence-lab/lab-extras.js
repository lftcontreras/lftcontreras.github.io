/* Tax Incidence Lab: research presets, headline findings and a researcher toolkit.
   Uses only the global functions of the page (render, compare, switchTab, saved, sections). */
(function () {
  'use strict';
  const lang = (document.documentElement.lang || 'pt').slice(0, 2);
  const T = {
    pt: {
      researchTitle: 'Resultados da pesquisa',
      researchSub: 'Microssimulação da reforma tributária do consumo com a POF 2024–2025. Resultados preliminares da pesquisa de mestrado (PPGE/UFF), sujeitos a revisão.',
      kAtual: 'Kakwani · sistema atual', kRef: 'Kakwani · reforma sem cashback', kRefcb: 'Kakwani · reforma com cashback',
      reduction: 'Redução da regressividade', reductionNote: 'em relação ao sistema atual, com cashback',
      gini: 'Gini da renda per capita', eligible: 'População elegível ao cashback',
      negNote: 'Negativo: tributo regressivo em relação à renda',
      scenarios: 'Cenários da pesquisa', compareAll: 'Comparar os regimes', demoBtn: 'Explorar exemplo fictício',
      loaded: 'Cenário carregado: ', notice: 'RESULTADOS PRELIMINARES DA PESQUISA. Microssimulação estática com a POF 2024–2025 (IBGE), sem resposta comportamental. Os números podem mudar até a versão final da dissertação. Cite a fonte e a versão.',
      demoK: 'Não calculado no exemplo',
      toolkitTab: 'Para pesquisadores',
      toolkitTitle: 'Use o laboratório com os seus dados',
      toolkitSub: 'O laboratório funciona com qualquer microssimulação de tributo e devolução. Os dados ficam no seu navegador: nada é enviado a servidores.',
      step1: 'Prepare um CSV', step1t: 'Uma linha por unidade de análise (pessoa ou domicílio), com quatro colunas: renda pré-tributação, tributo do cenário, devolução do mesmo cenário e peso de expansão. Renda e peso positivos; 0 ≤ devolução ≤ tributo.',
      step2: 'Calcule os agregados', step2t: 'Rode o módulo em Python (sem bibliotecas externas). Ele calcula a carga por décimo com pesos, o Gini e o índice de Kakwani nas observações e exporta só agregados.',
      step3: 'Carregue e compare', step3t: 'Carregue o JSON no painel, guarde até quatro cenários na aba de comparação e exporte tabelas em CSV, JSON ou PDF.',
      template: 'Baixar modelo de CSV', copy: 'Copiar', copied: 'Copiado',
      stataTitle: 'Exportar do Stata', pyTitle: 'Rodar o módulo', citeTitle: 'Como citar',
      citeNote: 'Se usar o laboratório ou os resultados, cite a ferramenta e a versão dos dados.',
      contact: 'Sugestões, dúvidas ou parcerias de pesquisa: ',
      faqTitle: 'Perguntas frequentes',
      faq: [
        ['Posso usar outra pesquisa domiciliar além da POF?', 'Sim. O módulo não codifica nenhuma lei nem base de dados. Basta harmonizar renda, tributo, devolução e pesos na mesma unidade e período.'],
        ['Como comparar desenhos de cashback?', 'Gere um JSON por desenho, mantendo a mesma população e a mesma renda de referência, e guarde os cenários na aba de comparação.'],
        ['Por que os décimos podem diferir dos do Stata?', 'O módulo divide proporcionalmente os grupos que cruzam a fronteira de cada décimo, garantindo exatamente 10% da população em cada um. Comandos que alocam cada observação inteira a um décimo podem gerar pequenas diferenças.'],
        ['O laboratório calcula erros-padrão?', 'Não. Ele produz estimativas pontuais. Para inferência, use o desenho amostral (estratos, UPAs ou pesos de replicação) no seu software estatístico.']
      ]
    },
    en: {
      researchTitle: 'Research results',
      researchSub: "Microsimulation of Brazil's consumption-tax reform with the 2024–2025 Household Budget Survey (POF). Preliminary results of the master's research (PPGE/UFF), subject to revision.",
      kAtual: 'Kakwani · current system', kRef: 'Kakwani · reform without cashback', kRefcb: 'Kakwani · reform with cashback',
      reduction: 'Reduction in regressivity', reductionNote: 'relative to the current system, with cashback',
      gini: 'Gini of per capita income', eligible: 'Population eligible for cashback',
      negNote: 'Negative: tax is regressive relative to income',
      scenarios: 'Research scenarios', compareAll: 'Compare regimes', demoBtn: 'Explore fictitious example',
      loaded: 'Scenario loaded: ', notice: 'PRELIMINARY RESEARCH RESULTS. Static microsimulation with the 2024–2025 POF (IBGE), without behavioral response. Figures may change until the final dissertation. Cite the source and version.',
      demoK: 'Not computed in the example',
      toolkitTab: 'For researchers',
      toolkitTitle: 'Use the lab with your own data',
      toolkitSub: 'The lab works with any microsimulation of a tax and a rebate. Data stay in your browser: nothing is sent to a server.',
      step1: 'Prepare a CSV', step1t: 'One row per unit of analysis (person or household), with four columns: pre-tax income, scenario tax, rebate in the same scenario and expansion weight. Positive income and weight; 0 ≤ rebate ≤ tax.',
      step2: 'Compute the aggregates', step2t: 'Run the Python module (no external libraries). It computes weighted burden by decile, the Gini and the Kakwani index on the observations, and exports aggregates only.',
      step3: 'Load and compare', step3t: 'Load the JSON in the dashboard, save up to four scenarios in the comparison tab and export tables as CSV, JSON or PDF.',
      template: 'Download CSV template', copy: 'Copy', copied: 'Copied',
      stataTitle: 'Export from Stata', pyTitle: 'Run the module', citeTitle: 'How to cite',
      citeNote: 'If you use the lab or its results, cite the tool and the data version.',
      contact: 'Suggestions, questions or research partnerships: ',
      faqTitle: 'Frequently asked questions',
      faq: [
        ['Can I use a household survey other than the POF?', 'Yes. The module encodes no law and no dataset. Just harmonize income, tax, rebate and weights in the same unit and period.'],
        ['How do I compare cashback designs?', 'Produce one JSON per design, keeping the same population and reference income, and save the scenarios in the comparison tab.'],
        ['Why may deciles differ from Stata?', 'The module splits groups that straddle a decile boundary proportionally, so each decile holds exactly 10% of the population. Commands that assign whole observations to deciles may give small differences.'],
        ['Does the lab compute standard errors?', 'No. It produces point estimates. For inference, use the survey design (strata, PSUs or replicate weights) in your statistical software.']
      ]
    },
    es: {
      researchTitle: 'Resultados de la investigación',
      researchSub: 'Microsimulación de la reforma tributaria del consumo en Brasil con la POF 2024–2025. Resultados preliminares de la investigación de maestría (PPGE/UFF), sujetos a revisión.',
      kAtual: 'Kakwani · sistema actual', kRef: 'Kakwani · reforma sin devolución', kRefcb: 'Kakwani · reforma con devolución',
      reduction: 'Reducción de la regresividad', reductionNote: 'respecto al sistema actual, con devolución',
      gini: 'Gini del ingreso per cápita', eligible: 'Población elegible para la devolución',
      negNote: 'Negativo: impuesto regresivo respecto al ingreso',
      scenarios: 'Escenarios de la investigación', compareAll: 'Comparar regímenes', demoBtn: 'Explorar ejemplo ficticio',
      loaded: 'Escenario cargado: ', notice: 'RESULTADOS PRELIMINARES DE LA INVESTIGACIÓN. Microsimulación estática con la POF 2024–2025 (IBGE), sin respuesta de comportamiento. Las cifras pueden cambiar hasta la versión final de la tesis. Cite la fuente y la versión.',
      demoK: 'No calculado en el ejemplo',
      toolkitTab: 'Para investigadores',
      toolkitTitle: 'Use el laboratorio con sus datos',
      toolkitSub: 'El laboratorio funciona con cualquier microsimulación de un impuesto y una devolución. Los datos quedan en su navegador: nada se envía a servidores.',
      step1: 'Prepare un CSV', step1t: 'Una fila por unidad de análisis (persona u hogar), con cuatro columnas: ingreso antes de impuestos, impuesto del escenario, devolución del mismo escenario y factor de expansión. Ingreso y peso positivos; 0 ≤ devolución ≤ impuesto.',
      step2: 'Calcule los agregados', step2t: 'Ejecute el módulo en Python (sin bibliotecas externas). Calcula la carga por decil con pesos, el Gini y el índice de Kakwani sobre las observaciones, y exporta solo agregados.',
      step3: 'Cargue y compare', step3t: 'Cargue el JSON en el panel, guarde hasta cuatro escenarios en la pestaña de comparación y exporte tablas en CSV, JSON o PDF.',
      template: 'Descargar plantilla CSV', copy: 'Copiar', copied: 'Copiado',
      stataTitle: 'Exportar desde Stata', pyTitle: 'Ejecutar el módulo', citeTitle: 'Cómo citar',
      citeNote: 'Si usa el laboratorio o sus resultados, cite la herramienta y la versión de los datos.',
      contact: 'Sugerencias, dudas o colaboraciones de investigación: ',
      faqTitle: 'Preguntas frecuentes',
      faq: [
        ['¿Puedo usar otra encuesta de hogares además de la POF?', 'Sí. El módulo no codifica ninguna ley ni base de datos. Basta armonizar ingreso, impuesto, devolución y pesos en la misma unidad y período.'],
        ['¿Cómo comparar diseños de devolución?', 'Genere un JSON por diseño, manteniendo la misma población e ingreso de referencia, y guarde los escenarios en la pestaña de comparación.'],
        ['¿Por qué los deciles pueden diferir de Stata?', 'El módulo divide proporcionalmente los grupos que cruzan el límite de cada decil, de modo que cada decil tiene exactamente el 10% de la población. Los comandos que asignan observaciones enteras a un decil pueden dar pequeñas diferencias.'],
        ['¿El laboratorio calcula errores estándar?', 'No. Produce estimaciones puntuales. Para la inferencia, use el diseño muestral (estratos, UPM o pesos de replicación) en su software estadístico.']
      ]
    }
  }[lang] || null;
  const t = T || {};
  const NL = String.fromCharCode(10), BS = String.fromCharCode(92);
  const nf = (x, n = 3) => (x === null || x === undefined) ? '—' : x.toLocaleString(lang === 'en' ? 'en-US' : lang === 'es' ? 'es-ES' : 'pt-BR', { minimumFractionDigits: n, maximumFractionDigits: n });
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  /* ---------- styles ---------- */
  const css = [
    '.research{margin:22px 0 8px;padding:26px;border-radius:14px;background:linear-gradient(135deg,#0f3138,#17545a);color:#eaf4f1;box-shadow:0 10px 30px #0f313822}',
    '.research h2{margin:0;font-family:Georgia,"Times New Roman",serif;font-size:26px;letter-spacing:-.02em;font-weight:500}',
    '.research .sub{margin:8px 0 20px;font-size:13px;line-height:1.7;color:#bfd8d3;max-width:820px}',
    '.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}',
    '.kpi{background:#ffffff10;border:1px solid #ffffff1f;border-radius:10px;padding:14px 16px}',
    '.kpi b{display:block;font-size:26px;font-weight:650;letter-spacing:-.02em;color:#fff;font-variant-numeric:tabular-nums}',
    '.kpi span{display:block;font-size:11px;line-height:1.5;color:#b8d2cd;margin-top:4px}',
    '.kpi.hl{background:#dcaa6926;border-color:#dcaa6966}.kpi.hl b{color:#f3d29f}',
    '.kbar{margin:18px 0 4px;display:grid;gap:8px}',
    '.kbar div{display:grid;grid-template-columns:200px 1fr 64px;align-items:center;gap:10px;font-size:12px;color:#cfe3df}',
    '.kbar i{display:block;height:12px;border-radius:6px;background:#dcaa69;transform-origin:left;animation:grow .9s ease-out both}',
    '.kbar div:nth-child(1) i{background:#e07a5f}.kbar div:nth-child(3) i{background:#7fc8b3}',
    '@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}',
    '.kbar em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}',
    '.knote{font-size:11px;color:#9fbdb7;margin:0 0 16px}',
    '.scen{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.scen>span{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#a9c9c3;margin-right:4px}',
    '.scen button{border:1px solid #ffffff40;background:transparent;color:#eaf4f1;border-radius:7px;padding:9px 14px;cursor:pointer}',
    '.scen button[aria-pressed=true]{background:#eaf4f1;color:#123e45}',
    '.scen button.cta{background:#dcaa69;border-color:#dcaa69;color:#1b2f33}',
    '.toolkit{display:grid;gap:18px}',
    '.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}',
    '.step{background:#fff;border:1px solid #dbe5e4;border-radius:12px;padding:20px;position:relative}',
    '.step b{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#187b77;color:#fff;font-size:13px;margin-bottom:10px}',
    '.step h3{margin:0 0 6px;font-size:15px}.step p{margin:0;font-size:12.5px;line-height:1.7;color:#4f6a6e}',
    '.codebox{background:#0f2a30;color:#d8ece7;border-radius:12px;padding:16px 18px;position:relative}',
    '.codebox h3{margin:0 0 10px;font-size:13px;color:#a9d0c8;font-weight:600}',
    '.codebox pre{margin:0;white-space:pre-wrap;word-break:break-word;font:12px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
    '.codebox button{position:absolute;top:12px;right:12px;background:#ffffff14;color:#d8ece7;border:1px solid #ffffff30;border-radius:6px;padding:5px 10px;cursor:pointer}',
    '.twocol{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}',
    '.toolkit .dl{justify-self:start;background:#187b77;color:#fff;border:0;border-radius:8px;padding:11px 16px;cursor:pointer}',
    '.faq details{background:#fff;border:1px solid #dbe5e4;border-radius:10px;padding:12px 16px;margin:8px 0}',
    '.faq summary{cursor:pointer;font-weight:600;font-size:13px}.faq p{font-size:12.5px;line-height:1.7;color:#4f6a6e;margin:8px 0 0}',
    '.toolkit .note{font-size:12px;color:#5d777a}',
    '@media(max-width:700px){.kbar div{grid-template-columns:1fr 70px}.kbar div>span{grid-column:1/-1}}',
    '@media(prefers-reduced-motion:reduce){.kbar i{animation:none}}',
    '@media print{.research{background:#fff;color:#000;box-shadow:none;border:1px solid #ccc}.scen{display:none}}'
  ].join(NL);
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);

  /* ---------- demo: clearer Kakwani label ---------- */
  const prevRender = window.render || render;
  const wrapRender = function (d) {
    prevRender(d);
    if (d && d.demo) {
      const k = document.getElementById('kakwani'); if (k) k.textContent = t.demoK;
      document.querySelectorAll('#progressivity text').forEach(n => { if (/Indefinid|Undefined/.test(n.textContent)) n.textContent = t.demoK; });
    }
  };
  render = wrapRender; // eslint-disable-line no-global-assign

  /* ---------- toolkit tab ---------- */
  function copyBtn(box, text) {
    const b = el('button', null, t.copy);
    b.onclick = async () => { try { await navigator.clipboard.writeText(text); b.textContent = t.copied; setTimeout(() => b.textContent = t.copy, 1500); } catch (e) { /* ignore */ } };
    box.append(b);
  }
  function code(title, text) { const box = el('div', 'codebox'); box.append(el('h3', null, title)); const pre = el('pre'); pre.textContent = text; box.append(pre); copyBtn(box, text); return box; }
  function addToolkit() {
    if (typeof sections === 'undefined' || !sections) return;
    const id = 'toolkit';
    const nav = document.querySelector('nav.tabs');
    const b = el('button', null, t.toolkitTab); b.id = 'tab-' + id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'panel-' + id);
    b.addEventListener('click', () => switchTab(id)); nav.append(b);
    const panel = el('div'); panel.id = 'panel-' + id; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', b.id); panel.hidden = true;
    sections[id] = panel; document.querySelector('main').insertBefore(panel, document.querySelector('footer'));
    const wrap = el('div', 'toolkit');
    const head = el('div', 'view-heading'); const hh = el('div'); hh.append(el('h2', null, t.toolkitTitle), el('p', null, t.toolkitSub)); head.append(hh); wrap.append(head);
    const steps = el('div', 'steps');
    [[t.step1, t.step1t], [t.step2, t.step2t], [t.step3, t.step3t]].forEach(([h, p], i) => { const s = el('div', 'step'); s.append(el('b', null, String(i + 1)), el('h3', null, h), el('p', null, p)); steps.append(s); });
    wrap.append(steps);
    const dl = el('button', 'dl', t.template);
    dl.onclick = () => { const csv = ['income,tax_before,cashback,weight', '850.00,119.00,38.50,1520.4', '1430.00,171.60,0,1388.9', '5200.00,312.00,0,1012.7', ''].join(NL); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); const a = document.createElement('a'); a.href = url; a.download = 'modelo_incidencia.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
    wrap.append(dl);
    const stata = [lang === 'en' ? '* One row per person (or household), after the simulation' : lang === 'es' ? '* Una fila por persona (u hogar), después de la simulación' : '* Uma linha por pessoa (ou domicílio), depois da simulação',
      'keep if renda_pc > 0', 'gen double income     = renda_pc', 'gen double tax_before = trib_pc', 'gen double cashback   = trib_pc - trib_liq_pc', 'gen double weight     = peso_pes',
      'export delimited income tax_before cashback weight ///', '    using "cenario.csv", replace datafmt'].join(NL);
    const py = ['python incidence.py cenario.csv --output cenario.json ' + BS, '  --source "POF 2024-2025 (IBGE); versão do processamento" ' + BS,
      '  --scenario "Reforma IBS/CBS 26,5%, cashback LC 214/2025" ' + BS, '  --unit "Pessoa; R$/mês per capita; peso de pessoas"'].join(NL);
    const two = el('div', 'twocol'); two.append(code(t.stataTitle, stata), code(t.pyTitle, py)); wrap.append(two);
    const year = new Date().getFullYear();
    const abnt = 'CONTRERAS, Luis Felipe Tarouquela. Tax Incidence Lab: cashback e incidência tributária. Niterói: PPGE/UFF, ' + year + '. Disponível em: https://lftcontreras.github.io/tax-incidence-lab/. Acesso em: ' + new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }) + '.';
    const bib = ['@misc{contreras_taxincidencelab_' + year + ',', '  author = {Contreras, Luis Felipe Tarouquela},', '  title  = {Tax Incidence Lab: cashback e incid{' + BS + '^e}ncia tribut{' + BS + "'a}ria},",
      '  year   = {' + year + '},', '  howpublished = {' + BS + 'url{https://lftcontreras.github.io/tax-incidence-lab/}},', '  note   = {PPGE/UFF}', '}'].join(NL);
    const cite = el('div', 'twocol'); cite.append(code(t.citeTitle + ' · ABNT', abnt), code(t.citeTitle + ' · BibTeX', bib)); wrap.append(cite);
    wrap.append(el('p', 'note', t.citeNote));
    const faq = el('div', 'faq'); faq.append(el('h3', null, t.faqTitle));
    t.faq.forEach(([q, a]) => { const d = el('details'); d.append(el('summary', null, q), el('p', null, a)); faq.append(d); });
    wrap.append(faq);
    const c = el('p', 'note', t.contact); const a = el('a', null, 'lftcontreras@id.uff.br'); a.href = 'mailto:lftcontreras@id.uff.br'; c.append(a); wrap.append(c);
    panel.append(wrap);
  }

  /* ---------- research presets ---------- */
  async function loadResearch() {
    let man;
    try { const r = await fetch('data/manifest.json', { cache: 'no-cache' }); if (!r.ok) return; man = await r.json(); } catch (e) { return; }
    const files = {};
    if (man.data) Object.assign(files, man.data);
    else await Promise.all(man.scenarios.map(async s => { const r = await fetch('data/' + s.file, { cache: 'no-cache' }); files[s.id] = await r.json(); }));
    const label = s => s['label_' + lang] || s.label_pt;
    const box = el('section', 'research');
    box.append(el('h2', null, t.researchTitle), el('p', 'sub', t.researchSub));
    const h = man.headline, k = el('div', 'kpis');
    const kpi = (v, l, hl) => { const d = el('div', 'kpi' + (hl ? ' hl' : '')); d.append(el('b', null, v), el('span', null, l)); return d; };
    k.append(kpi(nf(h.k_atual), t.kAtual), kpi(nf(h.k_ref), t.kRef), kpi(nf(h.k_refcb), t.kRefcb),
      kpi(nf(h.reducao_pct, 1) + '%', t.reduction + ' · ' + t.reductionNote, true), kpi(nf(h.gini), t.gini), kpi(nf(h.elegiveis_pct, 1) + '%', t.eligible));
    box.append(k);
    const bars = el('div', 'kbar'), m = Math.max(Math.abs(h.k_atual), Math.abs(h.k_ref), Math.abs(h.k_refcb));
    [[t.kAtual, h.k_atual], [t.kRef, h.k_ref], [t.kRefcb, h.k_refcb]].forEach(([l, v]) => { const d = el('div'); const i = el('i'); i.style.width = (100 * Math.abs(v) / m) + '%'; const tr = el('span'); tr.append(i); d.append(el('span', null, l), tr, el('em', null, nf(v))); bars.append(d); });
    box.append(bars, el('p', 'knote', t.negNote + (man.note ? ' · ' + (man['note_' + lang] || man.note) : '')));
    const sc = el('div', 'scen'); sc.append(el('span', null, t.scenarios));
    const btns = [];
    man.scenarios.forEach(s => { const b = el('button', null, label(s)); b.onclick = () => show(s.id); b.dataset.id = s.id; btns.push(b); sc.append(b); });
    const cmp = el('button', 'cta', t.compareAll);
    const local = id => { const o = JSON.parse(JSON.stringify(files[id])); if (lang !== 'pt') o.scenario = label(man.scenarios.find(x => x.id === id)); return o; };
    cmp.onclick = () => { saved.length = 0; man.compare.forEach(id => saved.push(local(id))); compare(); switchTab('compare'); };
    sc.append(cmp); box.append(sc);
    const tb = document.querySelector('.toolbar'); tb.parentNode.insertBefore(box, tb);
    function show(id) {
      render(local(id));
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
      document.getElementById('notice').textContent = t.notice;
      const s = man.scenarios.find(x => x.id === id); document.getElementById('status').textContent = t.loaded + label(s) + ' | ' + files[id].source + ' | ' + files[id].unit;
    }
    if (new URLSearchParams(location.search).get('demo') !== '1') show(man.default);
  }

  addToolkit();
  loadResearch();
  // the page may have rendered the demo before this module loaded
  if (new URLSearchParams(location.search).get('demo') === '1') { const d = document.getElementById('demo'); if (d) d.click(); }
})();
