/* 보고 화면 ②~⑤ + 단계 메뉴
 * 데이터: KR_DATA(공급 관계·시장), KR_COLDBOX(콜드박스 제조사), KR_REPORT(보고 화면 자료)
 * 원칙: 데이터에 있는 값만 표시, 빈 값은 '자료 미등록', 모든 항목에 근거 등급·출처
 */
(function () {
  const D = window.KR_DATA, CB = window.KR_COLDBOX, R = window.KR_REPORT;
  if (!D || !R) return;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EV = { FACT: '회사 공식 발표', REPORTED: '언론 보도', VERIFY: '추정·확인 필요', INTERNAL: '내부 판단 (공개자료 미확인)' };
  const ev = (e) => e ? `<span class="ev ev-${e}" title="${EV[e]}">${e}</span>` : '';
  const src = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t || '출처')}</a>` : '';
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (_) { return '출처'; } };
  const EXTRA_COL = { tnsc: '#c2185b', messer: '#6b7280', airwater: '#0e7490', yingde: '#b45309' };
  const col = (k) => (D.suppliers[k] && D.suppliers[k].color) || (CB && CB.makers[k] && CB.makers[k].color) || EXTRA_COL[k] || '#64748b';
  const num = (v) => v == null ? '<span class="missing">자료 미등록</span>' : v.toLocaleString();
  const STEP_NAMES = ['', '시장 지도', '글로벌 시장', '국내 시장', 'SK에어플러스 강점·약점', '대응방안'];

  const head = (n, title, lead, opinion, hero) => `<div class="rp-top${hero ? ' has-hero' : ''}"><header class="rp-head">
      <div class="rp-eyebrow"><b>${n} / 5</b> ${STEP_NAMES[n]} · 기준일 ${esc(R.asOf)}</div>
      <h2>${esc(title)}${opinion ? ' <span class="rp-op">제안·의견</span>' : ''}</h2>
      ${lead ? `<p class="rp-lead">${esc(lead)}</p>` : ''}</header>${hero || ''}</div>`;
  const card = (title, body, cls) => `<section class="rp-card ${cls || ''}"><h3>${title}</h3>${body}</section>`;
  const kpi = (v, t, sub) => `<div class="rp-kpi"><b>${v}</b><span>${esc(t)}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const nav = (n) => `<nav class="rp-nav">${n > 1 ? `<button class="rp-navbtn" data-step="${n - 1}">← ${n - 1}. ${STEP_NAMES[n - 1]}</button>` : '<span></span>'}
      ${n < 5 ? `<button class="rp-navbtn next" data-step="${n + 1}">다음 단계: ${n + 1}. ${STEP_NAMES[n + 1]} →</button>` : '<button class="rp-navbtn next" data-step="1">처음으로: 1. 시장 지도 ↺</button>'}</nav>`;
  const itemList = (arr) => `<ul class="rp-list">${arr.map(([t, d, e, u]) => `<li><b>${esc(t)}</b> ${ev(e)}<span class="rp-d">${esc(d)} ${u ? src(u, host(u)) : ''}</span></li>`).join('')}</ul>`;

  /* ── 각 단계 첫 화면의 큰 그림 ── */
  // ③ 국내 시장 점유율 막대 (2024)
  function heroShare() {
    const S = R.domestic.share; const sum = S.rows.reduce((a, r) => a + r.pct, 0);
    const segs = S.rows.map((r) => ({ name: r.name, pct: r.pct, label: r.label || r.pct + '%', c: col(r.key), sk: r.key === 'skairplus' }))
      .concat([{ name: '기타', pct: Math.max(0, 100 - sum), label: '나머지', c: 'var(--line)', rest: true }]);
    return `<figure class="hero">
      <figcaption>국내 산업용 일반가스 시장 <b>${esc(R.domestic.marketSize.value)}</b> · 2024년 매출 점유율</figcaption>
      <div class="stack">${segs.map((s) => `<span class="${s.sk ? 'sk' : ''}${s.rest ? ' rest' : ''}" style="flex:${s.pct};background:${s.c}" title="${esc(s.name)} ${esc(s.label)}">${s.pct >= 12 ? esc(s.label) : ''}</span>`).join('')}</div>
      <div class="stack-lab">${segs.map((s) => `<div class="${s.sk ? 'sk' : ''}"><i style="background:${s.c}"></i><b>${esc(s.label)}</b><span>${esc(s.name)}</span></div>`).join('')}</div>
      <p class="hero-src">${ev(S.ev)} 한국신용평가 · "나머지"는 그린에어·코리아에어텍 등 (개별 점유율 미확인) · 에어리퀴드 17.5%는 DIG에어가스 몫, 에어리퀴드코리아는 미확인이라 미포함</p></figure>`;
  }
  // ② 글로벌·국내 상위사 소유 구조
  function heroOwners() {
    const O = R.global.owners;
    return `<figure class="hero">
      <figcaption>국내 상위 5개사는 누구 소유인가 · 2024년 국내 점유율</figcaption>
      <div class="own">${O.rows.map((o) => `<div class="own-row ${o.key === 'skairplus' ? 'sk' : ''}">
        <div class="own-g"><i style="background:${col(o.key)}"></i><b>${esc(o.group)}</b><small>${esc(o.kind)}</small></div>
        <div class="own-arrow" aria-hidden="true"></div>
        <div class="own-s">${o.subs.map(([n, p, lab]) => `<div><span>${esc(n)}</span><em>${p == null ? '<span class="missing">미확인</span>' : `<i style="width:${(p / 30 * 62).toFixed(0)}%;background:${col(o.key)}"></i>${esc(lab || p + '%')}`}</em></div>`).join('')}</div>
      </div>`).join('')}</div>
      <p class="hero-src">${esc(O.note)} ${ev('FACT')} ${ev('REPORTED')}</p></figure>`;
  }
  // ④ 린데코리아 vs SK에어플러스 한눈에
  function heroVs() {
    const row = (t, a, b, max, fa, fb) => `<div class="vs-row"><span class="vs-t">${esc(t)}</span>
      <div class="vs-v ld"><em><i style="width:${(a / max * 100).toFixed(0)}%"></i></em><b>${fa}</b></div>
      <div class="vs-v skv"><em><i style="width:${(b / max * 100).toFixed(0)}%"></i></em><b>${fb}</b></div></div>`;
    return `<figure class="hero">
      <figcaption>린데코리아 vs SK에어플러스</figcaption>
      <div class="vs-head"><span></span><b class="ld">린데코리아</b><b class="skv">SK에어플러스</b></div>
      ${row('국내 점유율 (2024)', 28.6, 7, 30, '28.6%', '7%대')}
      ${row('매출 (2025, 억원)', 11418, 3210, 11418, '11,418', '3,210')}
      ${row('영업이익률 (2025)', 25.3, 23.1, 30, '25.3%', '23.1%')}
      <div class="vs-row"><span class="vs-t">콜드박스 설계·제작</span><div class="vs-v ld"><b class="yes">● 직접 (린데 엔지니어링)</b></div><div class="vs-v skv"><b class="no">✕ 외부 조달</b></div></div>
      <div class="vs-row"><span class="vs-t">SK 계열 매출 비중 (2025)</span><div class="vs-v ld"><b class="na">해당 없음</b></div><div class="vs-v skv"><em><i style="width:72.1%"></i></em><b>72.1%</b></div></div>
      <p class="hero-src">${ev('FACT')} DART 감사보고서·한국신용평가 · 설비 조달은 ${ev('INTERNAL')} 내부 판단</p></figure>`;
  }
  // ⑤ 협업 구조도
  function heroCollab() {
    return `<figure class="hero collab">
      <figcaption>협업 구조 <span class="rp-op sm">제안·의견</span></figcaption>
      <div class="cl-grid">
        <div class="cl-box sk"><b>SK에어플러스</b><span>가스 생산·공급·운영</span><span>SK하이닉스 장기 계약 (MTOP)</span><span>용인 클러스터 시설</span></div>
        <div class="cl-mid"><span>설비 공급 계약</span><span>기술 제휴</span><span>공동 투자</span></div>
        <div class="cl-box ns"><b>닛폰산소</b><span>ASU 설계·제작 기술</span><span>자체 팽창터빈</span><span>2007년 합작 설립 파트너</span></div>
      </div>
      <div class="cl-down" aria-hidden="true"></div>
      <div class="cl-result"><b>신규 팹 수주 경쟁력</b><span>설비 일정·원가를 직접 제시 → 용인 등 신규 팹 입찰 대응</span></div></figure>`;
  }

  /* ── ③ 국내 시장 ── */
  const hbars = (rows, max, fmt) => `<div class="hb">${rows.map((r) => `<div class="hb-row"><span class="hb-n${r.sk ? ' sk' : ''}">${r.sw ? `<span class="sw" style="background:${r.sw}"></span>` : ''}${esc(r.name)}</span>
      <span class="hb-t"><em style="width:${(r.v / max * 100).toFixed(1)}%;background:${r.c || 'var(--accent)'}"></em></span><b>${fmt(r)}</b></div>`).join('')}</div>`;
  const srcList = (arr) => arr.map(([e, u, t]) => `${ev(e)} ${src(u, t)}`).join('<br/>');

  function domestic() {
    const M = R.domestic; const rv = M.revenue; const ny = rv.years.length;
    const max = Math.max(...rv.rows.flatMap((r) => r.values.filter((v) => v != null)));
    const sites = D.demand; const linksOf = (id) => D.links.filter((l) => l.to === id);
    const noSup = sites.filter((x) => !linksOf(x.id).length);
    const top = rv.rows.map((r) => ({ r, v: r.values[ny - 1] })).filter((o) => o.v != null).sort((a, b) => b.v - a.v)[0];
    const sk = M.share.rows.find((r) => r.key === 'skairplus');
    const chart = `<div class="rv-legend">${rv.years.map((y, i) => `<span><i class="y${i}"></i>${y}</span>`).join('')}<span><i class="na"></i>자료 미등록</span></div>
      <div class="rv-chart">${rv.rows.map((r) => `<div class="rv-row">
        <div class="rv-name"><span class="sw" style="background:${col(r.key)}"></span>${esc(r.name)}${r.memo ? `<small>${esc(r.memo)}</small>` : ''}</div>
        <div class="rv-bars">${r.values.map((v, i) => v == null
          ? `<div class="rv-bar na"><span>${rv.years[i]} 미등록</span></div>`
          : `<div class="rv-bar y${i}" style="--w:${(v / max * 100).toFixed(1)}%;--c:${col(r.key)}"><em></em><span>${rv.years[i]} · ${v.toLocaleString()}</span></div>`).join('')}</div>
        <div class="rv-src">${srcList(r.srcs)}</div></div>`).join('')}</div>
      <details class="rp-note"><summary>기준·출처</summary><div>단위: ${esc(rv.unit)} · ${esc(rv.basis)}<br/>${esc(rv.note)}</div></details>`;
    const sups = Object.entries(D.suppliers).filter(([, s]) => s.kind !== 'specialty');
    const matrix = `<div class="rp-scroll"><table class="rp-table mx2"><tr><th>반도체 현장</th>${sups.map(([, s]) => `<th style="color:${s.color}">${esc(s.short)}</th>`).join('')}</tr>
      ${Object.entries(D.customers).map(([ck, c]) => `<tr class="grp"><td colspan="${sups.length + 1}" style="color:${c.color}">● ${esc(c.name)}</td></tr>` +
        sites.filter((x) => x.customer === ck).map((x) => { const L0 = linksOf(x.id);
          return `<tr><td><button class="rp-site" data-site="${x.id}">${esc(x.name.replace(/^삼성전자 |^SK하이닉스 /, ''))}</button>${L0.length ? '' : `<small class="tbd">${x.status_key === 'operating' ? '공개자료 없음' : '공급사 미발표'}</small>`}</td>
            ${sups.map(([sk2]) => { const l = L0.find((y) => y.supplier === sk2); return l ? `<td title="${esc(l.text)}">${ev(l.evidence)}</td>` : '<td class="none">·</td>'; }).join('')}</tr>`; }).join('')).join('')}</table></div>
      <details class="rp-note"><summary>기준·출처</summary><div>현장 이름을 누르면 ① 시장 지도에서 위치와 공급 관계를 보여 줍니다. 빈 칸은 "공급 안 함"이 아니라 "공개자료 없음"입니다.</div></details>`;
    const awards = `<div class="aw-list">${M.awards.map(([s, t, e, u]) => `<div class="aw ${e ? '' : 'tbd'}"><b>${esc(s)}</b><span>${esc(t)}</span><em>${e ? ev(e) + ' ' + src(u, host(u)) : '<span class="missing">차기 수주 격전지</span>'}</em></div>`).join('')}</div>`;
    const S = M.share;
    // 2025 매출 기준 비중: 공식 점유율은 2024년까지만 공개 → 주요 6개사 2025 매출 합계 대비 비중으로 계산 (INTERNAL)
    const r25 = rv.rows.map((r) => ({ name: r.name, key: r.key, v: r.values[ny - 1] })).filter((o) => o.v != null).sort((a, b) => b.v - a.v);
    const t25 = r25.reduce((a, o) => a + o.v, 0);
    const share = hbars(r25.map((o) => ({ name: o.name, v: o.v / t25 * 100, c: col(o.key), amt: o.v, sk: o.key === 'skairplus' })), 30, (o) => `${o.v.toFixed(1)}% <small>${o.amt.toLocaleString()}억</small>`) +
      `<details class="rp-note"><summary>기준·출처</summary><div>주요 5개사(에어리퀴드는 DIG에어가스+에어리퀴드코리아 합산) 2025년 매출 합계(${t25.toLocaleString()}억원) 대비 각 사 비중을 계산한 값입니다 ${ev('INTERNAL')}. 그린에어·코리아에어텍 등은 2025년 매출을 확보하지 못해 빠져 있어 실제 시장점유율보다 조금 높게 나옵니다. 매출은 DART 감사보고서 별도 기준 ${ev('FACT')}, 에어리퀴드는 두 법인 별도 매출 단순 합산(내부거래 미제거), 에어프로덕츠코리아는 9월 결산.<br/>공식 시장점유율(한국신용평가)은 2024년이 최신입니다: ${S.rows.map((x) => esc(x.name) + ' ' + esc(x.label || x.pct + '%')).join(' · ')} ${ev(S.ev)} ${src(S.src, '한국신용평가 (2025-12)')}</div></details>`;
    const P = M.profit2025;
    const profit = `<div class="rp-scroll"><table class="rp-table"><tr><th>회사</th><th class="r">매출</th><th class="r">영업이익</th><th class="r">이익률</th><th class="r">순이익</th></tr>
      ${P.rows.map(([n, s, o, m, ni]) => `<tr class="${n === 'SK에어플러스' ? 'hl' : ''}"><td>${esc(n)}</td><td class="r">${s.toLocaleString()}</td><td class="r">${o.toLocaleString()}</td><td class="r"><b>${esc(m)}</b></td><td class="r">${ni.toLocaleString()}</td></tr>`).join('')}</table></div>
      <details class="rp-note"><summary>기준·출처</summary><div>단위: ${P.unit} · ${esc(P.note)} · ${ev('FACT')}</div></details>`;
    const tl = D.market.timeline.slice().sort((a, b) => b.date.localeCompare(a.date));
    const timeline = `<div class="rp-tl">${tl.map((t) => `<div class="rp-tli"><span>${esc(t.date)}</span><div>${esc(t.text)} ${ev(t.evidence)} ${src(t.source, '원문')}</div></div>`).join('')}</div>`;
    return head(3, '4개사가 시장의 84%를 나눠 갖고, SK에어플러스는 7%대 후발입니다', M.headline, false, heroShare()) +
      `<div class="rp-kpis">${kpi(esc(M.marketSize.value), '국내 산업용 일반가스 시장 (2024)', `${ev(M.marketSize.ev)} 점유율로 역산한 추정`)}
        ${kpi(top ? (top.v / 10000).toFixed(2) + '조원' : '자료 미등록', '2025 국내 매출 1위', top ? esc(top.r.name) + ' · DART' : '')}
        ${kpi(sk ? esc(sk.label) : '자료 미등록', 'SK에어플러스 점유율 (2024)', '2025 매출 3,210억원 · 이익률 23.1%')}
        ${kpi(noSup.length + '곳', '공급사 미발표·공개자료 없음', '차기 수주 기회')}</div>` +
      `<div class="rp-grid g2">${card('시장 점유율 (2025년 매출 기준) <span class="ev ev-INTERNAL">계산값</span>', share, 'share-card')}${card('2025 실적 비교', profit, 'share-card')}</div>` +
      card('공급사 매출 추이 (2024 → 2025)', chart) +
      qSection('gantt') +
      `<div class="rp-grid g21">${card('업체별 납품 현황 (반도체 현장 × 공급사)', matrix)}${card('신규 팹 수주 경쟁 현황', awards)}</div>` +
      `<div class="rp-grid g2">${card('경쟁사 동향', itemList(M.moves))}${card('시장 구도 핵심', itemList(D.market.takeaways.map((t) => [t[0], t[1]])))}</div>` +
      card('시장 재편 타임라인', timeline) + qSection() + nav(3);
  }

  /* 사내 보고자료 반영용 보조 함수 */
  const INT = '<span class="ev ev-INTERNAL">사내 보고자료</span>';
  const pc = (a) => a && a[1] ? `${esc(a[0])} ${ev(a[1])}${a[2] ? ' ' + src(a[2], host(a[2])) : ''}` : `<span class="missing">${esc(a ? a[0] : '미확인')}</span>`;
  const bulletBlocks = (items) => `<div class="ib-list">${items.map((x) => `<div class="ib"><b>${esc(x.t)}</b><ul>${x.d.map((d) => Array.isArray(d)
    ? `<li>${d[0] ? `<em>[${esc(d[0])}]</em> ` : ''}${esc(d[1])}</li>` : `<li>${esc(d)}</li>`).join('')}</ul></div>`).join('')}</div>`;

  /* ── ③ 국내 시장: 사내 시장보고서(2026 2·3분기) 반영 블록 ── */
  function qSection(only) {
    const Q = R.q; if (!Q) return '';
    const T = (label) => `${label} ${INT}`;
    const tbl = (cols, rows, cls) => `<div class="rp-scroll"><table class="rp-table ${cls || ''}"><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${rows.join('')}</table></div>`;
    const note = (t) => `<details class="rp-note"><summary>기준·출처</summary><div>${t}</div></details>`;

    const C = Q.capa;
    const capa = `<div class="rp-grid g2 q-in"><div><p class="q-sub">공급사별 설비 (N₂·O₂·Ar, ${C.unit})</p>${hbars(C.suppliers.map(([k, n, v, p]) => ({ name: n, v: p, amt: v, c: k ? col(k) : '#94a3b8', sk: k === 'skairplus' })), 25, (r) => `${r.v}% <small>${r.amt.toLocaleString()}</small>`)}</div>
      <div><p class="q-sub">제품별 설비 · 합계 ${C.total.toLocaleString()} ${C.unit}</p>${hbars(C.products.map(([n, v, p]) => ({ name: n, v: p, amt: v, c: '#12284a' })), 80, (r) => `${r.v}% <small>${r.amt.toLocaleString()}</small>`)}</div></div>${note(esc(C.note) + ' ' + ev('INTERNAL'))}`;

    const S = Q.supply;
    const supply = `<p class="ib-head">${esc(S.head)}</p>${bulletBlocks(S.items)}${note('사내 시장보고서 2026 3Q (원 출처: 산업통상부·KOTRA 2026-09-04, Air First 2026-08-07, 가스신문 2026-09-04 등)')}`;

    const P = Q.projects;
    const yrs = ['2026', '2027', '2028', '2029', '2030', '2031'];
    const gantt = `<div class="gt"><div class="gt-h"><span></span><div class="gt-yrs">${yrs.map((y) => `<b>${y}</b>`).join('')}</div></div>
      ${P.map((p) => `<div class="gt-p"><div class="gt-name"><b>${esc(p.co)} ${esc(p.name)}</b><small>${esc(p.what)}</small><small>공급: ${esc(p.sup)} ${ev(p.ev)}${p.src ? ' ' + src(p.src, host(p.src)) : ''}</small></div>
        <div class="gt-rows">${p.rows.map(([lab, segs]) => `<div class="gt-row"><span class="gt-lab">${esc(lab)}</span><div class="gt-track">${segs.map(([s, e, k, t]) => `<i class="gt-seg ${k}" style="left:${(s / 12 * 100).toFixed(2)}%;width:${((e - s + 1) / 12 * 100).toFixed(2)}%" title="${esc(t)}">${esc(t)}</i>`).join('')}</div></div>`).join('')}</div></div>`).join('')}
      <div class="gt-leg"><span><i class="gt-seg b"></i>공사</span><span><i class="gt-seg r"></i>가동</span><span><i class="gt-seg t"></i>미정</span></div></div>
      ${note('사내 시장보고서 2026 2Q "유첨 반도체 주요 프로젝트 Timetable"을 반기 단위로 옮기고, 3Q 보고서와 SK하이닉스 발표(2026-08-07 이사회: Y2 35.2조·M17 19.1조)로 갱신했습니다. Structure 단위 공급사는 사내 자료입니다 ' + ev('INTERNAL') + '.')}`;

    const X = Q.capex;
    const capex = `<div class="rp-grid g2 q-in"><div><p class="q-sub">SK하이닉스 국내외 투자 (2026-07 국민보고회 · 08 이사회)</p>${tbl(['거점', '규모', '내용'], X.hynix.map(([a, b, c, e, u]) => `<tr><td><b>${esc(a)}</b></td><td class="r">${esc(b)}</td><td>${esc(c)} ${ev(e)}${u ? ' ' + src(u, host(u)) : ''}</td></tr>`))}</div>
      <div><p class="q-sub">삼성 국내 투자 ${esc(X.samsung.total)} ${ev(X.samsung.ev)} ${src(X.samsung.src, 'news.samsung.com')}</p>${tbl(['지역', '규모', '내용'], X.samsung.rows.map(([a, b, c]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`))}</div></div>
      ${note('삼성 2,655조원은 2026-06-29 국민보고회 발표로, 기존 투자분까지 합친 금액입니다. 지역별 금액은 사내 보고서 인용입니다.')}`;

    const M = Q.memory;
    const mt = (rows) => tbl(['회사', ...M.quarters], rows.map(([n, v]) => `<tr><td><b>${esc(n)}</b></td>${v.map((x, i) => `<td class="r${i === v.length - 1 ? ' q-last' : ''}">${x}%</td>`).join('')}</tr>`), 'q-mem');
    const E = M.earn;
    const memory = `<p class="ib-head">${esc(M.head)}</p><div class="rp-grid g2 q-in"><div><p class="q-sub">DRAM 점유율 (매출) ${ev('REPORTED')} ${src(CP_URL.d, 'Counterpoint')}</p>${mt(M.dram)}<p class="q-sub">HBM 점유율 (매출) ${ev('REPORTED')} ${src(CP_URL.d, 'Counterpoint')}</p>${mt(M.hbm)}</div>
      <div><p class="q-sub">NAND 점유율 (매출) ${ev('INTERNAL')} 보고서 인용</p>${mt(M.nand)}<p class="q-sub">분기 실적 ${ev('INTERNAL')}</p>${tbl(E.cols, E.rows.map((r) => `<tr>${r.map((x, i) => i ? `<td class="r">${esc(x)}</td>` : `<td><b>${esc(x)}</b></td>`).join('')}</tr>`))}</div></div>
      ${note(esc(M.note) + ' · ' + esc(E.note))}`;

    const awards = tbl(['공급사', '고객', '제품', '내용'], Q.awards.map(([a, b, c, d, e, u]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td><td>${esc(d)} ${ev(e)}${u ? ' ' + src(u, host(u)) : ''}</td></tr>`)) +
      `<ul class="rp-bul q-moves">${Q.moves.map(([a, b]) => `<li><b>${esc(a)}</b> — ${esc(b)}</li>`).join('')}</ul>`;
    const invest = `<p class="q-sub">국내 가스업계 증설·신규 투자</p>${tbl(['회사', '시기', '규모', '내용'], Q.invest.map(([a, b, c, d]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td class="r">${esc(c)}</td><td>${esc(d)}</td></tr>`))}
      <p class="q-sub">M&A · 지분 투자</p>${tbl(['발표', '회사', '규모', '내용'], Q.mna.map(([a, b, c, d]) => `<tr><td>${esc(a)}</td><td><b>${esc(b)}</b></td><td class="r">${esc(c)}</td><td>${esc(d)}</td></tr>`))}`;

    const nonsemi = bulletBlocks(Q.nonsemi) + `<p class="q-sub">주요 공장 신·증설 (반도체 대기업 제외)</p>${tbl(['산업', '회사', '지역', '규모', '구분', '내용'], Q.plants.map((r) => `<tr>${r.map((x, i) => `<td${i === 3 ? ' class="r"' : ''}>${i === 1 ? '<b>' + esc(x) + '</b>' : esc(x)}</td>`).join('')}</tr>`))}`;

    const K = Q.parks;
    const parks = `<p class="ib-head">${esc(K.head)}</p>${tbl(['지역', '산업', '투자비', ...K.stages, '2분기 대비'], K.rows.map((r) => `<tr>${r.map((x, i) => `<td class="${i >= 3 && i <= 6 ? 'pk ' + (x === '완료' ? 'done' : /진행|목표|예정|착공/.test(x) ? 'ing' : /지연|대기/.test(x) ? 'late' : '') : ''}${i === 7 ? (x.startsWith('▲') ? ' up' : ' dn') : ''}">${i === 0 ? '<b>' + esc(x) + '</b>' : esc(x)}</td>`).join('')}</tr>`))}`;

    const diffs = tbl(['항목', '웹 공개자료', '사내 보고서', '비고'], Q.diffs.map(([a, b, c, d]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td><td>${esc(d)}</td></tr>`));

    if (only === 'gantt') return card(T('반도체 주요 프로젝트 Timetable (2026~2031)'), gantt);
    return `<div class="q-band"><b>사내 시장보고서 반영</b><span>${esc(Q.asOf)} · 마케팅담당 영업팀 작성 · 겹치는 내용은 3분기 값 우선</span></div>` +
      card(T('3분기 수급 이슈'), supply, 'weak') +
      card(T('반도체 대기업 투자 계획'), capex) +
      card(T('전방산업 — 메모리 시장'), memory) +
      `<div class="rp-grid g2">${card(T('경쟁사 신규 수주 · 동향'), awards)}${card(T('가스업계 투자 · M&A'), invest)}</div>`;
  }
  const CP_URL = { d: 'https://counterpointresearch.com/ko/insights/global-dram-and-hbm-market-share' };

  /* ── ② 글로벌 시장 ── */
  function global() {
    const G = R.global;
    const players = G.players ? `<div class="rp-scroll"><table class="rp-table gp"><tr><th>기업 (본사)</th><th>설립</th><th>매출</th><th class="r">원화 환산</th><th>특성</th><th>설비 조달</th></tr>
      ${G.players.map((p) => `<tr class="${p.sk ? 'sk-row' : ''}"><td><span class="sw" style="background:${col(p.key)}"></span><b>${esc(p.name)}</b> <small>(${esc(p.hq)})</small></td>
        <td>${pc(p.founded)}</td><td>${pc(p.sales)}</td><td class="r">${esc(p.krw)}</td><td>${pc(p.trait)}</td><td>${pc(p.equip)}</td></tr>`).join('')}</table></div>
      <details class="rp-note"><summary>기준·출처</summary><div>사내 보고자료(Global Player 표)를 공개자료로 확인해 맞췄습니다. 매출은 각 사 발표 통화 그대로이고, "원화 환산"은 사내 보고자료의 내부 환산값입니다 ${ev('INTERNAL')} (환율 기준 미기재). 공개자료로 확인 못 한 값은 "미확인", 사내 보고자료에만 있는 내용은 INTERNAL로 표시했습니다.</div></details>` : '';
    const industry = G.industry ? `<p class="ib-head">${esc(G.industry.headline)}</p>${bulletBlocks(G.industry.items)}` : '';
    const rank = `<div class="gl-cards">${G.companies.map((c, i) => `<div class="gl-card" style="--c:${col(c.key)}">
        <div class="gl-rank">${i + 1}</div><b>${esc(c.name)}</b><small>${esc(c.hq)}</small>
        <div class="gl-sales">${esc(c.sales)}</div><span>${esc(c.fy)} · ${esc(c.salesNote)}</span>
        <div class="gl-elec">전자(반도체)용 비중: ${c.elec ? `<b>${esc(c.elec)}</b> <small>${esc(c.elecNote || '')}</small>` : '<span class="missing">자료 미등록</span>'}</div>
        <div class="gl-kr">국내: ${esc(c.kr)}</div>
        <div class="gl-src">${ev(c.ev)} ${src(c.src, host(c.src))}${c.src2 ? ' · ' + src(c.src2, host(c.src2)) : ''}</div></div>`).join('')}</div>
      <details class="rp-note"><summary>기준·출처</summary><div>${esc(G.note)} 순위는 각 사 발표 매출 규모 기준입니다.</div></details>`;
    const K = G.korea;
    const korea = `<div class="rp-scroll"><table class="rp-table"><tr><th>그룹</th><th class="r">한국 매출 비중</th><th>한국에 대한 평가·투자</th></tr>
      ${K.rows.map(([n, p, t, e, u]) => `<tr><td><b>${esc(n)}</b></td><td class="r">${esc(p)}</td><td>${esc(t)} ${ev(e)} ${src(u, host(u))}</td></tr>`).join('')}</table></div>
      <details class="rp-note"><summary>기준·출처</summary><div>${esc(K.note)}<br/><b>규모 차이:</b> ${esc(K.scale)} ${ev('INTERNAL')}</div></details>`;
    let cap = '';
    if (CB) {
      const keys = ['linde_eng', 'al_ec', 'ap', 'tnsc', 'unknown'];
      cap = `<div class="rp-scroll"><table class="rp-table"><tr><th>회사</th><th>ASU 설계·콜드박스 제작</th><th>확인된 제작 공장</th><th>국내 추정 사용 현장</th><th></th></tr>
        ${keys.filter((k) => CB.makers[k]).map((k) => { const m = CB.makers[k]; const fab = m.bases.filter((b) => b.role === '제작');
          const n = Object.values(CB.sites).filter((s) => s.maker === k).length;
          return `<tr><td><span class="sw" style="background:${m.color}"></span>${esc(m.name)}</td><td>${m.inhouse ? '● 자체' : '✕ 외부 조달'}</td>
            <td>${fab.length ? esc(fab.map((b) => b.name + ' (' + b.country + ')').join(', ')) : '<span class="missing">미확인</span>'}</td><td class="r">${n}곳</td>
            <td>${m.bases.length ? `<button class="rp-mini" data-maker-world="${k}">거점 지도</button>` : ''}</td></tr>`; }).join('')}</table></div>
        <details class="rp-note"><summary>기준·출처</summary><div>국내 사용 현장은 운영사 계열 구조 기준 추정(VERIFY)입니다. "거점 지도"를 누르면 ① 지도에서 생산 거점을 세계 지도로 보여 줍니다.</div></details>`;
    }
    return head(2, '세계 상위 5개사가 약 80%를 차지하고, 설비까지 직접 만듭니다', G.headline, false, heroOwners()) +
      (players ? card('Global Player ' + INT, players) : '') +
      (industry ? card('산업용 가스 업계 동향 ' + INT, industry) : '') +
      card('글로벌 상위 5개 가스사', rank) +
      `<div class="rp-grid g2">${card('세계 시장', itemList(G.market) + '<details class="rp-note"><summary>기준·출처</summary><div>점유율·시장 규모는 조사기관과 시점마다 차이가 커서 "상위 5개사 80% 안팎" 정도로만 인용하기를 권합니다.</div></details>')}${card('글로벌 기업에게 한국의 의미', korea)}</div>` +
      `<div class="rp-grid g21">${card('설비 설계·제작 능력 비교 (콜드박스)', cap)}${card('글로벌 동향', itemList(G.trends))}</div>` + nav(2);
  }

  /* ── ④ SK에어플러스 강점·약점 ── */
  function skairplus() {
    const K = R.skairplus;
    const profile = `<table class="rp-table">${K.profile.map(([k, v, e, u]) => `<tr><th>${esc(k)}</th><td>${esc(v)} ${ev(e)} ${src(u, host(u))}</td></tr>`).join('')}</table>`;
    const F = K.fin; const cell = (v) => v == null ? '<span class="missing">-</span>' : typeof v === 'number' ? v.toLocaleString() : esc(v);
    const fin = `<div class="rp-scroll"><table class="rp-table"><tr>${F.cols.map((c, i) => `<th class="${i ? 'r' : ''}">${esc(c)}</th>`).join('')}</tr>
      ${F.rows.map((r) => `<tr>${r.map((v, i) => i ? `<td class="r">${cell(v)}</td>` : `<td><b>${esc(v)}</b></td>`).join('')}</tr>`).join('')}</table></div>
      <details class="rp-note"><summary>기준·출처</summary><div>단위: ${F.unit} · ${esc(F.note)}<br/>${ev(F.ev)} ${src(F.src, '한국신용평가')} · ${src(F.src2, 'DART 2025')}</div></details>`;
    const C = K.customers;
    const cust = hbars(C.rows.map(([n, v, p]) => ({ name: n, v: p, amt: v, c: '#e8790c' })), 100, (r) => `${r.amt.toLocaleString()}억 · ${r.v}%`) +
      `<div class="cust-total"><span>${esc(C.total[0])}</span><span class="hb-t"><em style="width:${C.total[2]}%;background:#c2620a"></em></span><b>${C.total[1].toLocaleString()}억 · ${C.total[2]}%</b></div>
      <details class="rp-note"><summary>기준·출처</summary><div>${esc(C.note)} · ${ev(C.ev)} ${src(C.src, 'DART 2025 감사보고서')}</div></details>`;
    const hist = `<div class="rp-tl">${K.history.map(([d, t, e]) => `<div class="rp-tli"><span>${esc(d)}</span><div>${esc(t)} ${ev(e)}</div></div>`).join('')}</div>
      <details class="rp-note"><summary>기준·출처</summary><div>출처: ${src('https://kisrating.com/fileDown.do?menuCd=R8&gubun=2&fileName=rs20251202-5.pdf', '한국신용평가 (2025-12-02)')} · DART 감사보고서</div></details>`;
    const vs = `<div class="rp-scroll"><table class="rp-table vs"><tr><th>항목</th>${K.vs.cols.map((c, i) => `<th class="${i ? 'sk' : 'ld'}">${esc(c)}</th>`).join('')}</tr>
      ${K.vs.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td class="sk">${esc(r[2])}</td></tr>`).join('')}</table></div>
      <details class="rp-note"><summary>기준·출처</summary><div>매출·이익률은 DART 감사보고서(별도), 점유율은 한국신용평가 기준. SK에어플러스 "외부 조달"은 내부 판단(INTERNAL)입니다.</div></details>`;
    const P0 = K.pool;
    const pool = P0 ? `<div class="pool"><div class="pool-top">SK하이닉스</div>
      <div class="pool-row"><span class="pool-lab">AVL<small>산업용가스 공급</small></span><div class="pool-chips">${P0.avl.map(([k, n]) => `<span class="pool-chip${k === 'skairplus' ? ' sk' : ''}" style="--c:${col(k)}">${esc(n)}</span>`).join('')}</div></div>
      <div class="pool-row aml"><span class="pool-lab">AML<small>ASU 패키지 공급</small></span><div class="pool-chips">${P0.aml.map(([k, n, c]) => `<span class="pool-chip${c ? ' cand' : ''}" style="--c:${col(k)}">${esc(n)}${c ? '<small>대체 조달 후보</small>' : ''}</span>`).join('')}</div></div>
      <p class="pool-note">${esc(P0.note)}</p></div>${bulletBlocks(P0.items)}` : '';
    const impacts = `<div class="rp-points">${K.impacts.map(([t, d], i) => `<div><i>${i + 1}</i><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>`;
    return head(4, '수익성은 업계 최상위, 약점은 설비 조달과 계열 의존입니다', '점유율 7%대의 후발이지만 영업이익률은 업계 최상위권인 "작지만 수익성 높은 계열 공급사"입니다. 다만 린데처럼 설비를 직접 설계·제작하는 경쟁사와 달리 콜드박스를 자체 조달하지 못하고, 매출의 70% 이상(2025년 72.1%)이 SK 계열에 묶여 있습니다.', false, heroVs()) +
      card('현황', profile, 'sk') +
      `<div class="rp-grid g2">${card('재무 추이 (별도)', fin, 'eqh')}${card(`고객 구성 (${C.year}년 매출)`, cust, 'eqh')}</div>` +
      `<div class="rp-grid g2">${card('강점', itemList(K.strengths), 'good')}${card('약점', itemList(K.weaknesses), 'weak')}</div>` +
      (pool ? card('SK하이닉스 산업용가스 Pool 구성 · 구조적 이해상충 ' + INT, pool, 'weak') : '') +
      card('린데 vs SK에어플러스', vs) +
      card('약점이 주는 영향 <span class="ev ev-INTERNAL">INTERNAL</span>', impacts) +
      `<div class="rp-grid g2">${card('연혁과 구조 변화', hist)}${card('위험 요인', itemList(K.risks), 'weak')}</div>` + nav(4);
  }

  /* ── ⑤ 대응방안 ── */
  function proposal() {
    const P = R.proposal;
    const opts = `<div class="rp-scroll"><table class="rp-table"><tr><th>협업 방식</th><th>내용</th><th>기대 효과</th><th>난이도</th></tr>
      ${P.options.map((o) => `<tr><td><b>${esc(o.name)}</b></td><td>${esc(o.what)}</td><td>${esc(o.effect)}</td><td><span class="lv lv-${o.level === '낮음' ? 1 : o.level === '중간' ? 2 : 3}">${esc(o.level)}</span></td></tr>`).join('')}</table></div>`;
    const road = `<div class="rp-road">${P.roadmap.map(([t, d], i) => `<div><span>${i + 1}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('')}</div>`;
    const PU = P.purchasing;
    const purch = PU ? `<p class="ib-head">${esc(PU.headline)}</p>${bulletBlocks(PU.items)}` : '';
    const more = `<div class="rp-points more">${P.more.map(([t, d], i) => `<div><i>${i + 1}</i><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>`;
    return head(5, P.headline, '아래 방안은 공개자료를 바탕으로 한 판단이며 사실이 아닙니다. 근거가 되는 사실에는 등급과 출처를 달았습니다.', true, heroCollab()) +
      (purch ? card('당사 추진방향 — 구매팀 주요 추진사항 ' + INT + ' <span class="rp-op sm">제안·의견</span>', purch, 'prop') : '') +
      `<div class="rp-grid g2">${card('왜 닛폰산소인가 (사실 근거)', itemList(P.why), 'ns')}${card('협업 방식 비교 <span class="rp-op sm">제안·의견</span>', opts, 'prop')}</div>` +
      card('단계별 로드맵 <span class="rp-op sm">제안·의견</span>', road, 'prop') +
      `<div class="rp-grid g2">${card('기대 효과 <span class="rp-op sm">제안·의견</span>', `<ul class="rp-bul">${P.effects.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)}
        ${card('리스크 · 확인할 점', `<ul class="rp-bul">${P.risks.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`, 'weak')}</div>` +
      card('함께 검토할 과제 <span class="rp-op sm">제안·의견</span>', more, 'prop') +
      `<div class="rp-actions"><button class="rp-mini" data-maker-kr="unknown">SK에어플러스 현장 지도</button></div>` + nav(5);
  }

  const PAGES = { 2: global, 3: domestic, 4: skairplus, 5: proposal };
  let cur = 1;
  /* 상단 탭: 기본은 1 시장 지도만, 화살표로 2~5 펼치기 */
  function setStepsOpen(on) {
    const list = $('stepsList'), btn = $('stepsMore'); if (!list || !btn) return;
    list.classList.toggle('open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    btn.title = on ? '접기' : '펼치기'; btn.setAttribute('aria-label', btn.title);
  }
  document.addEventListener('click', (e) => { if (e.target.closest('#stepsMore')) setStepsOpen(!$('stepsList').classList.contains('open')); });
  function go(n, opts = {}) {
    n = Math.min(5, Math.max(1, +n || 1)); cur = n;
    document.querySelectorAll('.step-btn').forEach((b) => b.classList.toggle('active', +b.dataset.step === n));
    if (n > 1) setStepsOpen(true); /* 2~5단계로 가면 탭 펼침 */
    const rep = $('report');
    if (n === 1) {
      rep.classList.add('hidden'); document.body.classList.remove('report-on');
      if (window.KRMAP) setTimeout(() => window.KRMAP.resize(), 0);
    } else {
      rep.innerHTML = `<div class="rp-wrap s${n} pg-${PAGES[n].name}">${PAGES[n]()}</div><footer class="rp-foot">기준일 ${esc(R.asOf)} · 공개자료 기준 · 근거 등급 FACT 공식 발표 · REPORTED 보도 · VERIFY 확인 필요 · INTERNAL 내부 판단 · 보고에 인용하기 전 원문 출처를 다시 확인하세요.</footer>`;
      rep.classList.remove('hidden'); document.body.classList.add('report-on'); rep.scrollTop = 0;
    }
    if (!opts.noHash) history.replaceState(null, '', n === 1 ? location.pathname + location.search : '#step' + n);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step],[data-site],[data-maker-world],[data-maker-kr]'); if (!b) return;
    const d = b.dataset;
    if (d.step) { e.stopPropagation(); go(d.step); }
    else if (d.site) { go(1); setTimeout(() => window.KRMAP && window.KRMAP.show(d.site), 80); }
    else if (d.makerWorld) { go(1); setTimeout(() => window.KRMAP && window.KRMAP.maker(d.makerWorld, true), 80); }
    else if (d.makerKr) { go(1); setTimeout(() => window.KRMAP && window.KRMAP.maker(d.makerKr, false), 80); }
  }, true);
  $('stepsAsOf').textContent = '기준일 ' + R.asOf;
  const m = /#step([1-5])/.exec(location.hash); go(m ? +m[1] : 1, { noHash: true });
})();
