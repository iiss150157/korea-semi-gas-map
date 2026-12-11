/* 한국 반도체 × 산업용가스 연계맵 — 앱 로직 (동남아·일본 통합맵 v4.9 동작 방식을 따름) */
(function () {
  'use strict';
  const D = window.KR_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = {};
  D.demand.forEach((x) => { x.kind = 'demand'; byId[x.id] = x; });
  D.supply.forEach((x) => { x.kind = 'supply'; byId[x.id] = x; });
  D.links.forEach((l, i) => { l.id = 'L' + (i + 1); l.kind = 'link'; byId[l.id] = l; });

  const EV_LABEL = { FACT: '회사 공식 발표', REPORTED: '언론 보도', VERIFY: '추정·확인 필요', INTERNAL: '내부 판단 (공개자료 미확인)' };
  const CB = window.KR_COLDBOX || null;
  const INTEL = window.KR_INTEL || null; /* 사내 구매전략 자료 (INTERNAL) */
  if (CB && INTEL) {
    Object.assign(CB.sites, INTEL.cbSites || {});
    Object.entries(INTEL.bases || {}).forEach(([k, arr]) => { if (CB.makers[k]) CB.makers[k].bases.push(...arr); });
  }
  const intelBox = (items, title) => items && items.length ? `<div class="sp-box sp-intel"><div class="sp-box-t">${title} ${evBadge('INTERNAL')}</div><ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><div class="sp-intel-src">${esc(INTEL.source)}</div></div>` : '';
  const EV_SHORT = { FACT: '공식 발표', REPORTED: '보도', VERIFY: '확인 필요' };
  const STATUS = { operating: '운영', construction: '건설중·램프업', planned: '계획·승인' };
  const CUST_SHORT = { samsung: '삼성', skhynix: '하이닉스' };
  const isSpecialty = (x) => D.suppliers[x.supplier].kind === 'specialty';
  const supColor = (k) => D.suppliers[k].color;
  const evBadge = (e) => e ? `<span class="ev ev-${e}" title="${EV_LABEL[e]}">${e}</span>` : '';
  const stBadge = (x) => `<span class="st st-${x.status_key}">${esc(x.status)}</span>`;
  const missing = (v) => (v == null || v === '' || /자료 미등록/.test(v)) ? `<span class="missing">${esc(v || '자료 미등록')}</span>` : esc(v);
  const siteName = (x) => x.kind === 'demand' ? x.name.replace(/^삼성전자 |^SK하이닉스 /, '') : x.name;
  const whoColor = (x) => x.kind === 'demand' ? D.customers[x.customer].color : supColor(x.supplier);
  const whoShort = (x) => x.kind === 'demand' ? CUST_SHORT[x.customer] : D.suppliers[x.supplier].short;

  /* ── 상태 ── */
  const S = {
    customer: 'all', suppliers: new Set(['linde']), wmakers: new Set(['linde_eng']), status: new Set(Object.keys(STATUS)),
    evidence: new Set(['FACT', 'REPORTED', 'VERIFY']),
    layers: { demand: true, supply: true, specialty: true },
    flow: true, labels: true, declutter: true, cards: true,
    search: '', selected: null, focus: null, story: null, pres: false, presLabels: true, maker: null
  };

  /* ── 지도 ── */
  /* 처음 열 때 지도 위치: 화성·이천(북) ~ 청주(남), 평택 현곡(서) ~ 이천(동) 반도체 벨트가 한 화면에 들어오게 */
  const HOME = { bounds: [[36.62, 126.90], [37.28, 127.58]], pad: { paddingTopLeft: [20, 60], paddingBottomRight: [20, 20] } };
  const map = L.map('map', { zoomControl: true, minZoom: 6, zoomSnap: 0.25, wheelPxPerZoomLevel: 90 }).fitBounds(HOME.bounds, HOME.pad);
  const mkPane = (n, z) => { map.createPane(n); map.getPane(n).style.zIndex = z; };
  mkPane('prov', 150); mkPane('mask', 320); mkPane('flow', 420); mkPane('dc', 430); mkPane('labels', 590); mkPane('storyLine', 640); mkPane('storyCard', 660);
  map.getPane('mask').style.pointerEvents = 'none'; map.getPane('dc').style.pointerEvents = 'none'; map.getPane('storyLine').style.pointerEvents = 'none';
  const flowRenderer = L.svg({ pane: 'flow', padding: 0.5 });
  const dcRenderer = L.svg({ pane: 'dc', padding: 0.5 });
  const storyRenderer = L.svg({ pane: 'storyLine', padding: 0.5 });

  /* 배경: 시·도 경계 벡터(어두운 육지) — 타일이 막힌 환경에서도 같은 모습 */
  /* 색은 CSS(.kr-prov·.kr-mask·.kr-outline)에서 테마별 흑백으로 지정 */
  const provStyle = { className: 'kr-prov', color: '#b9bec4', weight: 1, fillColor: '#f2f3f4', fillOpacity: 1 };
  if (window.KR_PROVINCES) {
    L.geoJSON(window.KR_PROVINCES, { pane: 'prov', interactive: false, attribution: '시·도 경계: 통계청(2013) · southkorea-maps', style: provStyle }).addTo(map);
  }
  const CITIES = [['서울', 37.566, 126.978], ['인천', 37.456, 126.705], ['수원', 37.263, 127.029], ['용인', 37.241, 127.178],
    ['평택', 36.992, 127.113], ['이천', 37.272, 127.435], ['천안', 36.815, 127.114], ['아산', 36.79, 127.002], ['청주', 36.642, 127.489],
    ['대전', 36.351, 127.385], ['대구', 35.871, 128.601], ['광주', 35.16, 126.851], ['울산', 35.539, 129.311], ['부산', 35.18, 129.075],
    ['영주', 36.806, 128.624], ['광양', 34.94, 127.696]];
  const cityLayer = L.layerGroup(CITIES.map(([n, la, ln]) => L.marker([la, ln], { interactive: false, keyboard: false,
    icon: L.divIcon({ className: 'city', html: `<span>${n}</span>`, iconSize: [0, 0] }) })));
  let maskLayer = null, outlineLayer = null;
  let setSat = null;
  function addMask() {
    if (!window.KR_PROVINCES) return;
    const holes = [];
    window.KR_PROVINCES.features.forEach((f) => {
      const g = f.geometry; const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
      polys.forEach((p) => holes.push(p[0].map(([x, y]) => [y, x])));
    });
    maskLayer = L.polygon([[[-85, -180], [-85, 180], [85, 180], [85, -180]], ...holes],
      { pane: 'mask', interactive: false, stroke: false, className: 'kr-mask', fillColor: '#ffffff', fillOpacity: 0.55 }).addTo(map);
    outlineLayer = L.geoJSON(window.KR_PROVINCES, { pane: 'mask', interactive: false, style: { className: 'kr-outline', color: '#8d949b', weight: 1, fill: false, opacity: .8 } }).addTo(map);
  }
  const useBoundaryBase = () => { cityLayer.addTo(map); document.body.classList.add('no-tiles'); };
  /* OSM 타일은 웹 주소(http/https)로 열렸을 때만 사용. 파일로 열거나 타일이 막히면 경계 배경만 쓴다. */
  if (/^https?:$/.test(location.protocol)) {
    /* Esri 회색 캔버스 배경(키 불필요): 바탕 + 지명 레이어. 테마에 따라 밝은/어두운 회색 */
    const esri = (kind) => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${document.body.dataset.theme === 'dark' ? 'Dark' : 'Light'}_Gray_${kind}/MapServer/tile/{z}/{y}/{x}`;
    const esriAttr = '배경 지도: Esri, HERE, Garmin, &copy; OpenStreetMap contributors';
    const tiles = L.tileLayer(esri('Base'), { maxZoom: 16, className: 'base-tiles', attribution: esriAttr }).addTo(map);
    map.createPane('refLabels'); map.getPane('refLabels').style.zIndex = 330; map.getPane('refLabels').style.pointerEvents = 'none';
    const refTiles = L.tileLayer(esri('Reference'), { maxZoom: 16, pane: 'refLabels', className: 'base-tiles' }).addTo(map);
    new MutationObserver(() => { tiles.setUrl(esri('Base')); refTiles.setUrl(esri('Reference')); }).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    addMask();
    /* 위성사진 보기 (Esri World Imagery, 키 불필요) */
    const satTiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 18, maxNativeZoom: 18, className: 'sat-tiles', attribution: '위성사진: Esri, Maxar, Earthstar Geographics' });
    const satRef = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, pane: 'refLabels' });
    setSat = (on) => {
      if (on === S.sat) return; S.sat = on;
      if (on) { map.removeLayer(tiles); map.removeLayer(refTiles); satTiles.addTo(map); satRef.addTo(map); map.setMaxZoom(18); }
      else { map.removeLayer(satTiles); map.removeLayer(satRef); tiles.addTo(map); refTiles.addTo(map); if (map.getZoom() > 16) map.setZoom(16); map.setMaxZoom(16); }
      document.body.classList.toggle('sat', on);
      if (maskLayer && !S.maker && !S.world) { if (on) map.removeLayer(maskLayer); else maskLayer.addTo(map); }
      const b = document.getElementById('satToggle'); if (b) { b.classList.toggle('on', on); b.textContent = on ? '일반 지도' : '위성사진'; }
    };
    const SatCtl = L.Control.extend({ options: { position: 'topleft' }, onAdd() {
      const b = L.DomUtil.create('button', 'sat-toggle'); b.id = 'satToggle'; b.type = 'button'; b.textContent = '위성사진'; b.title = '위성사진 / 일반 지도 전환';
      L.DomEvent.disableClickPropagation(b); L.DomEvent.on(b, 'click', () => setSat(!S.sat)); return b; } });
    new SatCtl().addTo(map);
    /* 외부 이미지가 막힌 곳(공유 페이지)에서는 위성사진 버튼을 숨긴다 */
    { const probe = new Image(); let done = false; const hide = () => { if (done) return; done = true; const b = document.getElementById('satToggle'); if (b) b.style.display = 'none'; };
      probe.onload = () => { done = true; }; probe.onerror = hide; setTimeout(hide, 6000); probe.src = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/3/3/6'; }
    let tilesOff = false;
    tiles.on('tileerror', () => {
      if (tilesOff) return; tilesOff = true; map.removeLayer(tiles); map.removeLayer(refTiles);
      if (maskLayer) map.removeLayer(maskLayer); if (outlineLayer) map.removeLayer(outlineLayer);
      useBoundaryBase();
      const st = document.getElementById('satToggle'); if (st) st.style.display = 'none';
      if (S.maker || S.world) ensureWorldBase(true);
    });
  } else {
    useBoundaryBase();
  }
  L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

  let ciScale = .8;
  function updateZoomClass() {
    const z = map.getZoom();
    const sc = z <= 7 ? .62 : z <= 8.5 ? .7 : z <= 10 ? .8 : z <= 12 ? .9 : 1;
    ciScale = sc;
    map.getContainer().style.setProperty('--ci-zoom-scale', sc);
    map.getContainer().classList.toggle('zoom-detail', z >= 12);
  }

  /* ── 마커: CI 배지 (로고 대신 한글 약칭) ── */
  const markers = {};
  [...D.demand, ...D.supply].forEach((x) => {
    const html = `<div class="ci-marker ${x.kind} ${x.status_key}" style="--ci:${whoColor(x)}"><div class="ci-inner"><div class="ci-badge">${esc(whoShort(x))}</div><div class="ci-pin"></div></div></div>`;
    const m = L.marker([x.lat, x.lng], { icon: L.divIcon({ className: 'ci-leaflet', html, iconSize: [0, 0], iconAnchor: [0, 0] }),
      riseOnHover: true, zIndexOffset: x.kind === 'demand' ? 500 : 800 });
    m.on('click', () => select(x.id, { fly: false }));
    m._true = L.latLng(x.lat, x.lng);
    markers[x.id] = m;
  });
  const flowLayer = L.layerGroup().addTo(map);
  const dcLayer = L.layerGroup().addTo(map);
  const storyLayer = L.layerGroup().addTo(map);
  const regionTagLayer = L.layerGroup();
  const cbLayer = L.layerGroup().addTo(map);
  /* 평택 가스 단지 (사내 자료, INTERNAL) — 국내 지도에서만 표시 */
  const ptLayer = L.layerGroup().addTo(map);
  if (false && INTEL && INTEL.pyeongtaek && INTEL.pyeongtaek.zone && byId.S3) { /* 2026-12-11 지도의 평택 가스 단지(신규 부지) 표시 삭제 — 평택 브리핑 '사내 자료' 탭은 유지 */
    const z = INTEL.pyeongtaek.zone;
    L.polyline([[byId.S3.lat, byId.S3.lng], [z.lat, z.lng]], { renderer: storyRenderer, color: '#7b4dc9', weight: 2.5, dashArray: '6 6', opacity: .8, interactive: false }).addTo(ptLayer);
    L.marker([z.lat, z.lng], { zIndexOffset: 900, icon: L.divIcon({ className: 'pt-zone-wrap', iconSize: [0, 0],
      html: `<div class="pt-zone"><i></i><b>평택 가스 단지 (신규 부지)</b><small>에어퍼스트·린데·AP · 배관 1.6~2.0km · INTERNAL</small></div>` }) })
      .on('click', () => { openStory('pyeongtaek'); showTab('사내 자료 (2023)'); }).addTo(ptLayer);
  }
  map.on('click', () => { if (S.selected) select(null); });

  /* ── 관계 ── */
  function related(id) {
    const out = new Set([id]); const x = byId[id];
    if (!x) return out;
    if (x.kind === 'link') { out.add(x.from); out.add(x.to); return out; }
    D.links.forEach((l) => { if (l.from === id || l.to === id) { out.add(l.id); out.add(l.from); out.add(l.to); } });
    return out;
  }
  const linksOf = (id) => D.links.filter((l) => l.from === id || l.to === id);
  /* 콜드박스: 제조사 → 국내 공급 거점, 사이트 → 제조사(수요처는 연결된 공급 거점 기준) */
  function cbSitesOf(key) { return CB ? Object.keys(CB.sites).filter((id) => CB.sites[id].maker === key && byId[id]) : []; }
  function cbMakersFor(x) {
    if (!CB) return [];
    const ids = x.kind === 'supply' ? [x.id] : x.kind === 'demand' ? linksOf(x.id).map((l) => l.from) : [];
    const out = []; const seen = new Set();
    ids.forEach((id) => { const c = CB.sites[id]; if (c && !seen.has(c.maker)) { seen.add(c.maker); out.push(Object.assign({ key: c.maker }, c)); } });
    return out;
  }
  const noLinkText = (x) => x.status_key === 'operating' ? '공개자료 없음' : '공급사 미발표';
  const withLinks = (arr) => { const s = new Set(); arr.forEach((i) => related(i).forEach((r) => s.add(r))); return s; };

  /* ── 필터 ── */
  function matchSearch(x) {
    if (!S.search) return true;
    const q = S.search.toLowerCase();
    const extra = x.kind === 'supply' ? D.suppliers[x.supplier].name : D.customers[x.customer].name;
    return [x.name, x.locality, x.process, x.gases, x.region, extra].join(' ').toLowerCase().includes(q);
  }
  function visDemand(x) {
    return S.layers.demand && (S.customer === 'all' || x.customer === S.customer) && S.status.has(x.status_key) &&
      S.evidence.has(x.evidence) && matchSearch(x) &&
      (S.suppliers.size === 0 || linksOf(x.id).some((l) => S.suppliers.has(l.supplier)) || x.status_key === 'planned');
  }
  function visSupply(x) {
    if (!S.layers.supply) return false;
    /* 전국 개요: 처음엔 반도체 팹만, 팹을 누르면 그 팹의 공급 거점만 표시 */
    if (!statsAll && S.story === 'overview' && !S.pres) return false; /* 전국 개요: 공급 거점은 지도에 표시하지 않음 — 공급사는 오른쪽 패널 상단에 */
    if (isSpecialty(x) && !S.layers.specialty) return false;
    if (S.suppliers.size && !S.suppliers.has(x.supplier)) return false;
    if (!S.status.has(x.status_key) || !S.evidence.has(x.evidence) || !matchSearch(x)) return false;
    if (S.customer !== 'all') return linksOf(x.id).some((l) => byId[l.to].customer === S.customer);
    return true;
  }
  function visible() {
    const v = new Set();
    D.demand.forEach((x) => visDemand(x) && v.add(x.id));
    D.supply.forEach((x) => visSupply(x) && v.add(x.id));
    D.links.forEach((l) => {
      if (S.evidence.has(l.evidence) && (S.suppliers.size === 0 || S.suppliers.has(l.supplier)) && v.has(l.from) && v.has(l.to)) v.add(l.id);
    });
    return v;
  }
  function highlight() {
    if (S.focus) return S.focus;
    if (S.selected) return related(S.selected);
    if (S.maker) return withLinks(cbSitesOf(S.maker));
    if (S.story && STORIES[S.story] && STORIES[S.story].sites) return withLinks(STORIES[S.story].sites);
    return null;
  }

  /* ── 겹침 방지: 가까운 마커를 원형으로 벌리고 실제 위치까지 점선 리더선 ── */
  function applyDeclutter(v) {
    dcLayer.clearLayers();
    let ids = Object.keys(markers).filter((id) => v.has(id));
    ids.forEach((id) => markers[id].setLatLng(markers[id]._true));
    if (ovOn()) ids = ids.filter((id) => byId[id].kind !== 'demand'); /* 전국 개요: 팹은 원 표시로 대체 */
    if (!S.declutter || map.getZoom() < 6) return; /* 세계 지도 축척에서는 벌리지 않음 */
    const TH = 52 * ciScale; const clusters = [];
    ids.forEach((id) => {
      const p = map.latLngToContainerPoint(markers[id]._true);
      const c = clusters.find((k) => k.c.distanceTo(p) < TH);
      if (c) { c.ids.push(id); c.pts.push(p); c.c = L.point(c.pts.reduce((a, q) => a + q.x, 0) / c.pts.length, c.pts.reduce((a, q) => a + q.y, 0) / c.pts.length); }
      else clusters.push({ ids: [id], pts: [p], c: p });
    });
    clusters.filter((k) => k.ids.length > 1).forEach((k) => {
      /* 작은 무리는 원형, 큰 무리는 촘촘한 나선(해바라기 배열)으로 — 무리가 지도 밖으로 퍼지지 않게 */
      const n = k.ids.length; const step = 34 * ciScale;
      k.ids.sort((a, b) => markers[a]._true.lat - markers[b]._true.lat || markers[a]._true.lng - markers[b]._true.lng);
      k.ids.forEach((id, i) => {
        let dx, dy;
        if (n <= 6) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; const r = step * (1 + 0.2 * n); dx = r * 1.9 * Math.cos(a); dy = r * Math.sin(a); }
        else { const a = i * 2.39996; const r = step * 0.75 * Math.sqrt(i + 0.6); dx = r * 1.55 * Math.cos(a); dy = r * Math.sin(a); }
        const ll = map.containerPointToLatLng(L.point(k.c.x + dx, k.c.y + dy));
        markers[id].setLatLng(ll);
        L.polyline([markers[id]._true, ll], { renderer: dcRenderer, className: 'dc-line', interactive: false, weight: 1.3 }).addTo(dcLayer);
        L.circleMarker(markers[id]._true, { renderer: dcRenderer, className: 'dc-anchor', radius: 3, interactive: false }).addTo(dcLayer);
      });
    });
  }

  /* ── 공급 흐름: 곡선 + 화살표, 근거 등급별 선 모양 ── */
  function drawFlows(v, hi) {
    flowLayer.clearLayers();
    if (!S.flow) return;
    D.links.forEach((l, idx) => {
      if (!v.has(l.id)) return;
      const a = map.latLngToContainerPoint(markers[l.from].getLatLng());
      const b = map.latLngToContainerPoint(markers[l.to].getLatLng());
      const d = a.distanceTo(b); if (d < 6) return;
      const sign = idx % 2 ? 1 : -1;
      const nx = -(b.y - a.y) / d, ny = (b.x - a.x) / d;
      const k = Math.min(d * 0.22, 120) * sign;
      const c = L.point((a.x + b.x) / 2 + nx * k, (a.y + b.y) / 2 + ny * k);
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24, u = 1 - t;
        pts.push(L.point(u * u * a.x + 2 * u * t * c.x + t * t * b.x, u * u * a.y + 2 * u * t * c.y + t * t * b.y));
      }
      const lls = pts.map((p) => map.containerPointToLatLng(p));
      const dim = hi && !hi.has(l.id); const on = hi && hi.has(l.id);
      const cls = `flow-line flow-${l.evidence}${dim ? ' flow-dim' : ''}${on ? ' flow-hi' : ''}`;
      const line = L.polyline(lls, { renderer: flowRenderer, className: cls, weight: 2, opacity: 1 }).addTo(flowLayer);
      const hit = L.polyline(lls, { renderer: flowRenderer, weight: 14, opacity: 0, className: 'flow-line' }).addTo(flowLayer);
      [line, hit].forEach((g) => {
        g.on('click', (e) => { L.DomEvent.stopPropagation(e); select(l.id, { fly: false }); });
        g.bindTooltip(`<b>${esc(D.suppliers[l.supplier].short)} → ${esc(siteName(byId[l.to]))}</b><br/>${esc(l.gases)} · ${EV_SHORT[l.evidence]}`, { sticky: true });
      });
      if (d > 16) {
        const p1 = pts[pts.length - 3], p2 = pts[pts.length - 1];
        const L2 = p1.distanceTo(p2) || 1; const ux = (p2.x - p1.x) / L2, uy = (p2.y - p1.y) / L2;
        const s = on ? 11 : 9; const w = on ? 6 : 5;
        const tri = [p2, L.point(p2.x - ux * s - uy * w, p2.y - uy * s + ux * w), L.point(p2.x - ux * s + uy * w, p2.y - uy * s - ux * w)]
          .map((p) => map.containerPointToLatLng(p));
        L.polygon(tri, { renderer: flowRenderer, className: `flow-head-${l.evidence}${dim ? ' flow-dim' : ''}`, stroke: false, fillOpacity: 1, interactive: false }).addTo(flowLayer);
        L.circleMarker(lls[0], { renderer: flowRenderer, className: `flow-head-${l.evidence}${dim ? ' flow-dim' : ''}`, radius: on ? 4 : 3, stroke: false, fillOpacity: 1, interactive: false }).addTo(flowLayer);
      }
    });
  }

  /* ── 데이터 레이블 자동 배치: 배지·카드·다른 레이블과 겹치지 않는 자리를 찾고, 멀어지면 점선 리더선 ── */
  const labelLayer = L.layerGroup().addTo(map);
  const mctx = document.createElement('canvas').getContext('2d');
  const FONT = '-apple-system, "Malgun Gothic", "Apple SD Gothic Neo", Arial, sans-serif';
  const textW = (t, w, px) => { mctx.font = `${w} ${px}px ${FONT}`; return mctx.measureText(t).width; };
  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  let lastV = new Set(), lastHi = null, storyRects = [];
  function placeLabels() {
    labelLayer.clearLayers();
    if (map.getZoom() < 6) return; /* 세계 지도 축척: 국내 라벨 생략 */
    const v = lastV, hi = lastHi, z = map.getZoom(), size = map.getSize();
    const ids = Object.keys(markers).filter((id) => v.has(id) && map.hasLayer(markers[id]));
    const boxes = storyRects.slice(); const info = {};
    /* 지도 위에 떠 있는 패널·범례·보고 카드 자리도 피한다 */
    const MR = map.getContainer().getBoundingClientRect();
    ['storyPanel', 'legend', 'flowCard', 'infoCard', 'storyBar', 'presHead', 'presRail', 'presLegend'].concat(S.pres ? ['presNavBox', 'presTopBox'] : []).forEach((k) => {
      const el = $(k); if (!el || !el.offsetParent) return;
      const r = el.getBoundingClientRect(); if (!r.width) return;
      boxes.push({ x: r.left - MR.left - 6, y: r.top - MR.top - 6, w: r.width + 12, h: r.height + 12 });
    });
    ids.forEach((id) => {
      const x = byId[id]; const p = map.latLngToContainerPoint(markers[id].getLatLng());
      const ds = x.kind === 'demand' ? 1.3 : 1; /* 팹 배지는 1.3배 */
      const bw = (textW(whoShort(x), 850, 11) + 30) * ciScale * ds, bh = 30 * ciScale * ds;
      info[id] = { p, bw, bh }; boxes.push({ x: p.x - bw / 2 - 2, y: p.y - bh - 1, w: bw + 4, h: bh + 2 });
    });
    const want = ids.filter((id) => {
      const x = byId[id]; const focused = hi && hi.has(id);
      if (S.pres) return S.presLabels && (focused || (!hi && z >= 9));
      if (ovOn() && x.kind === 'demand') return false; /* 전국 개요: 팹 이름표는 오른쪽 줄 배치로 */
      const cbShow = S.story === 'coldbox' && x.kind === 'demand' && z >= 7.5 && cbMakersFor(x).length;
      return S.labels && !(hi && !focused) && (focused || cbShow || (x.kind === 'demand' ? z >= 8 : z >= 10));
    });
    const rank = (id) => (id === S.selected ? 0 : 10) + (hi && hi.has(id) ? 0 : 5) + (byId[id].kind === 'demand' ? 0 : 2);
    want.sort((a, b) => rank(a) - rank(b));
    want.forEach((id) => {
      const x = byId[id]; const { p, bw, bh } = info[id]; const text = siteName(x);
      /* 팹 라벨은 크게, 서로 간격을 더 띄움 */
      const big = !S.pres && x.kind === 'demand';
      const px = S.pres ? 12.5 : big ? 13.5 : 11.5, wt = S.pres ? 750 : big ? 600 : 500, h = big ? 26 : px + 9, sp = big ? 8 : 4, gapX = big ? 10 : 5;
      if (p.x < 0 || p.y < 0 || p.x > size.x || p.y > size.y) return;
      /* 콜드박스 브리핑: 라벨에 콜드박스 제조사 태그(제조사 색). 제조사를 고르면 해당 현장 라벨 전체를 제조사 색으로 */
      let cbm = S.story === 'coldbox' ? cbMakersFor(x) : [];
      if (S.maker) cbm = cbm.filter((c) => c.key === S.maker);
      const tags = cbm.map((c) => { const m = CB.makers[c.key]; return { t: m.short || m.name, c: m.color }; });
      const w = textW(text, wt, px) + (big ? 34 : 26) + tags.reduce((s, g) => s + textW(g.t, 800, 10) + 16, 0);
      const solid = S.maker && tags.length ? tags[0].c : '';
      const my = p.y - bh / 2 - h / 2, R = p.x + bw / 2 + gapX, Lx = p.x - bw / 2 - gapX - w;
      const c = [[R, my, 0], [Lx, my, 0], [p.x - w / 2, p.y + sp, 0], [p.x - w / 2, p.y - bh - sp - h, 0]];
      for (let k = 1; k <= 4; k++) {
        const d = k * (h + sp);
        c.push([R, my - d, 1], [R, my + d, 1], [Lx, my - d, 1], [Lx, my + d, 1]);
      }
      for (let k = 1; k <= 3; k++) { const e = k * 26; c.push([R + e, my - k * (h + sp), 1], [R + e, my + k * (h + sp), 1], [Lx - e, my - k * (h + sp), 1], [Lx - e, my + k * (h + sp), 1]); }
      let pick = null;
      for (const [cx, cy, far] of c) {
        const r = { x: cx, y: cy, w, h };
        if (r.x < 4 || r.y < 4 || r.x + w > size.x - 4 || r.y + h > size.y - 4) continue;
        const rr = { x: r.x - sp / 2, y: r.y - sp / 2, w: w + sp, h: h + sp }; /* 다른 라벨과 여백 확보 */
        if (boxes.some((b) => overlap(rr, b))) continue;
        pick = { r, far }; break;
      }
      if (!pick) return;
      boxes.push({ x: pick.r.x - sp / 2, y: pick.r.y - sp / 2, w: w + sp, h: h + sp });
      const r = pick.r;
      L.marker(map.containerPointToLatLng(L.point(r.x, r.y)), { pane: 'labels', keyboard: false,
        icon: L.divIcon({ className: 'map-label-wrap', iconSize: [0, 0], iconAnchor: [0, 0],
          html: `<div class="map-data-label ${x.kind === 'demand' ? 'label-site' : 'label-supply'}${pick.far ? ' label-moved' : ''}${solid ? ' cb-solid' : ''}"${solid ? ` style="--mk:${solid}"` : ''}><span class="label-content"><span class="label-key" style="--k:${whoColor(x)}"></span>${esc(text)}${tags.map((g) => `<span class="cb-tag" style="--mk:${g.c}">${esc(g.t)}</span>`).join('')}</span></div>` }) })
        .on('click', () => select(id, { fly: false })).addTo(labelLayer);
      if (pick.far) {
        const right = r.x > p.x;
        const s = L.point(right ? p.x + bw / 2 : p.x - bw / 2, p.y - bh / 2);
        const t = L.point(right ? r.x : r.x + w, r.y + h / 2);
        L.polyline([map.containerPointToLatLng(s), map.containerPointToLatLng(t)], { renderer: dcRenderer, className: 'dc-label-line', interactive: false }).addTo(labelLayer);
        L.circleMarker(map.containerPointToLatLng(t), { renderer: dcRenderer, className: 'dc-label-dot', radius: 2, stroke: false, fillOpacity: 1, interactive: false }).addTo(labelLayer);
      }
    });
  }

  /* ── 전국 개요: 팹을 원으로 찍고 오른쪽에 이름표·사진을 줄 맞춰 배치 (지시선 연결) ── */
  let ovBox = null;
  function ovOn() { return S.story === 'overview' && !S.pres && !S.world && !S.maker; }
  function drawOverviewCallouts() {
    const on = ovOn();
    document.body.classList.toggle('ov-callout', on);
    if (!ovBox) {
      ovBox = document.createElement('div'); ovBox.id = 'ovCallouts'; ovBox.className = 'ov-callouts';
      map.getContainer().appendChild(ovBox);
      L.DomEvent.disableClickPropagation(ovBox); L.DomEvent.disableScrollPropagation(ovBox);
      ovBox.addEventListener('click', (e) => { const t = e.target.closest('[data-ov]'); if (!t) return; e.stopPropagation(); select(t.dataset.ov, { fly: false }); }); /* 다시 그리면서 버튼이 빠져도 지도 클릭(선택 해제)으로 번지지 않게 */
    }
    ovBox.style.visibility = '';
    if (!on) { ovBox.innerHTML = ''; return; }
    const v = lastV || visible();
    const size = map.getSize(), MR = map.getContainer().getBoundingClientRect();
    const sp = $('storyPanel');
    const panelL = sp && !sp.classList.contains('hidden') ? sp.getBoundingClientRect().left - MR.left : size.x;
    const items = D.demand.filter((x) => v.has(x.id)).map((x) => ({ x, p: map.latLngToContainerPoint([x.lat, x.lng]) }));
    if (!items.length) { ovBox.innerHTML = ''; return; }
    const photos = window.KR_PHOTOS || {};
    const PW = 150, PH = 84, GAPX = 110;
    const lab = (x) => `${whoShort(x)} ${siteName(x)}`;
    /* 1) 좌우 나누기: 서쪽 절반은 왼쪽, 동쪽 절반은 오른쪽 (같은 지역 공장도 좌우로 갈라짐) */
    const byX = items.slice().sort((a, b) => a.p.x - b.p.x || a.p.y - b.p.y);
    const nL = Math.floor(items.length / 2);
    byX.forEach((it, i) => { it.side = i < nL ? 'L' : 'R'; it.rank = i; });
    /* 2) 한 지역에 모인 공장: 원을 작은 고리 모양으로 벌리고, 왼쪽 행은 고리 왼쪽·오른쪽 행은 고리 오른쪽에서 출발 */
    const CL = [];
    items.forEach((it) => { const c = CL.find((k) => k.p.distanceTo(it.p) < 22); if (c) c.items.push(it); else CL.push({ p: it.p, items: [it] }); });
    const order = (a, b) => a.p.y - b.p.y || a.rank - b.rank;
    CL.forEach((c) => {
      c.items.forEach((it) => { it.d = it.p; });
      if (c.items.length < 2) return;
      const r = 10 + 3 * c.items.length;
      ['L', 'R'].forEach((sd) => {
        const g = c.items.filter((it) => it.side === sd).sort(order);
        g.forEach((it, i) => {
          const t = g.length === 1 ? 0 : (i / (g.length - 1) - .5) * 1.4; /* 위→아래 순서 유지 */
          const a = sd === 'L' ? Math.PI + t : -t;
          it.d = L.point(c.p.x + r * Math.cos(a), c.p.y + r * Math.sin(a));
        });
      });
      c.r = r;
    });
    /* 3) 각 쪽 행 배치: 출발점 높이 순서대로 같은 간격 */
    const minX = Math.min(...items.map((i) => i.p.x)), maxX = Math.max(...items.map((i) => i.p.x));
    const sides = { L: items.filter((i) => i.side === 'L'), R: items.filter((i) => i.side === 'R') };
    let svg = '', html = '';
    Object.entries(sides).forEach(([sd, arr]) => {
      if (!arr.length) return;
      arr.sort((a, b) => a.d.y - b.d.y || a.rank - b.rank);
      const colW = Math.max(...arr.map((it) => textW(lab(it.x), 650, 14) + 44));
      const edge = sd === 'R' ? maxX + GAPX : minX - GAPX; /* 이름표가 닿는 쪽 x */
      const colMax = Math.max(colW, PW); /* 사진은 이름표 바로 아래 */
      const showPh = arr.length <= 7 && (sd === 'R' ? edge + colMax < panelL - 10 : edge - colMax > 10);
      const rh = showPh ? 134 : 64, total = arr.length * rh;
      const cy = arr.reduce((s, i) => s + i.d.y, 0) / arr.length;
      const top = Math.max(64, Math.min(cy - total / 2, size.y - total - 24));
      arr.forEach((it, k) => {
        const x = it.x, d = it.d, yc = top + k * rh + (showPh ? 17 : rh / 2), sel = S.selected === x.id;
        const bend = sd === 'R' ? edge - 48 : edge + 48, end = sd === 'R' ? edge - 4 : edge + 4;
        svg += `<polyline class="ov-line${sel ? ' sel' : ''}" style="--c:${whoColor(x)}" points="${d.x},${d.y} ${bend},${yc} ${end},${yc}"/>`;
        const pos = sd === 'R' ? `left:${edge}px` : `right:${size.x - edge}px`;
        html += `<button class="ov-label${sel ? ' sel' : ''}" data-ov="${x.id}" style="--c:${whoColor(x)};${pos};top:${yc - 15}px"><span class="label-key" style="--k:${whoColor(x)}"></span>${esc(lab(x))}</button>`;
        const ph = photos[x.id];
        if (showPh && ph) html += `<button class="ov-photo${sel ? ' sel' : ''}" data-ov="${x.id}" style="--c:${whoColor(x)};${pos};top:${yc + 21}px" title="${esc(x.name)} · ${esc(ph.kind)}"><img src="${ph.src}" alt="${esc(x.name)} ${esc(ph.kind)}"/></button>`;
      });
    });
    items.forEach((it) => { svg += `<circle class="ov-dot${S.selected === it.x.id ? ' sel' : ''}" style="--c:${whoColor(it.x)}" data-ov="${it.x.id}" cx="${it.d.x}" cy="${it.d.y}" r="6"><title>${esc(it.x.name)}</title></circle>`; });
    ovBox.innerHTML = `<svg class="ov-svg" width="${size.x}" height="${size.y}">${svg}</svg>${html}`;
  }
  map.on('movestart zoomstart', () => { if (ovBox && ovOn()) ovBox.style.visibility = 'hidden'; });

  /* ── 렌더 ── */  function render() {
    const v = visible();
    const hi = highlight();
    const z = map.getZoom();
    Object.entries(markers).forEach(([id, m]) => {
      const on = v.has(id);
      if (on && !map.hasLayer(m)) m.addTo(map);
      if (!on && map.hasLayer(m)) map.removeLayer(m);
    });
    applyDeclutter(v);
    Object.entries(markers).forEach(([id, m]) => {
      if (!v.has(id)) return;
      const dim = hi && !hi.has(id);
      const el = m.getElement();
      if (el) { el.classList.toggle('dim', !!dim); const cm = el.querySelector('.ci-marker'); if (cm) cm.classList.toggle('sel', S.selected === id); }
    });
    lastV = v; lastHi = hi;
    renderFlowCard();
    placeLabels();
    drawFlows(v, hi);
    renderStats(v); renderSelection(v); renderList(v); renderDetail(); renderChipsState();
    drawOverviewCallouts();
  }

  let statsAll = false; /* 통계 숫자는 개요의 '팹만 보기'와 상관없이 실제 대상 기준 */
  function renderStats(v) {
    if (S.story === 'overview') { statsAll = true; v = visible(); statsAll = false; }
    const dem = D.demand.filter((x) => v.has(x.id)).length;
    const sup = D.supply.filter((x) => v.has(x.id)).length;
    const lk = D.links.filter((l) => v.has(l.id));
    const fact = lk.filter((l) => l.evidence === 'FACT').length;
    const sups = new Set(D.supply.filter((x) => v.has(x.id)).map((x) => x.supplier)).size;
    $('statsBox').innerHTML = [[dem, '반도체 수요처'], [sup, '가스 공급 거점'], [`${fact}<small>/${lk.length}</small>`, '공식 확인 흐름'], [sups, '공급사']]
      .map(([n, l]) => `<div class="stat"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join('');
  }
  function renderSelection(v) {
    const parts = [];
    parts.push(`고객 <b>${S.customer === 'all' ? '전체' : esc(D.customers[S.customer].name)}</b>`);
    parts.push(`공급사 <b>${S.suppliers.size ? [...S.suppliers].map((k) => esc(D.suppliers[k].short)).join(', ') : '전체'}</b>`);
    if (S.status.size < 3) parts.push(`상태 <b>${[...S.status].map((k) => STATUS[k]).join(', ')}</b>`);
    if (S.evidence.size < 3) parts.push(`근거 <b>${[...S.evidence].join(', ')}</b>`);
    if (S.search) parts.push(`검색 <b>"${esc(S.search)}"</b>`);
    if (S.story) parts.push(`브리핑 <b>${esc(STORIES[S.story].label)}</b>`);
    $('selectionBox').innerHTML = `<b>현재 보기</b> · ${parts.join(' · ')}<br/><span style="color:var(--muted)">공급 흐름 ${D.links.filter((l) => v.has(l.id)).length}건 표시 · 흐름선 또는 배지를 누르면 상대방이 강조됩니다.</span>`;
  }

  function renderList(v) {
    const items = [...D.demand, ...D.supply].filter((x) => v.has(x.id));
    $('listCount').textContent = `${items.length}건`;
    $('itemList').innerHTML = items.map((x) => {
      const n = linksOf(x.id);
      const sub = x.kind === 'demand'
        ? `${esc(D.customers[x.customer].name)} · ${esc(x.locality)} · 공급사 ${n.length ? [...new Set(n.map((l) => esc(D.suppliers[l.supplier].short)))].join(', ') : `<span class="missing">${noLinkText(x)}</span>`}`
        : `${esc(D.suppliers[x.supplier].name)} · ${esc(x.locality)}${n.length ? ` · 공급처 ${n.length}곳` : ''}`;
      const tags = String(x.gases || '').split(/[,·]/).map((t) => t.trim()).filter(Boolean).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
      return `<button class="item-card ${S.selected === x.id ? 'sel' : ''}" data-id="${x.id}">
        <div class="item-head"><span class="item-name">${esc(x.name)}</span><span class="badge" style="background:${whoColor(x)}">${esc(whoShort(x))}</span></div>
        <div class="item-sub">${sub}</div>
        <div class="tagwrap">${stBadge(x)} ${evBadge(x.evidence)} ${tags}</div></button>`;
    }).join('') || '<div class="detail empty">조건에 맞는 항목이 없습니다.</div>';
  }

  function srcLink(u) { return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, '').slice(0, 70))}${u.length > 78 ? '…' : ''}</a>` : '<span class="missing">출처 없음</span>'; }

  function renderDetail() {
    const box = $('detailBox');
    const x = S.selected && byId[S.selected];
    if (!x) { box.className = 'detail empty'; box.innerHTML = '지도에서 팹 배지, 가스 거점 배지 또는 공급 흐름선을 선택하면 상세 정보와 연결된 상대방이 표시됩니다.'; return; }
    box.className = 'detail';
    if (x.kind === 'link') {
      const a = byId[x.from], b = byId[x.to];
      box.innerHTML = `<h3>${esc(D.suppliers[x.supplier].name)} → ${esc(D.customers[b.customer].name)}</h3>${evBadge(x.evidence)}
        <div class="kv"><div>공급 거점</div><div>${esc(a.name)}</div><div>수요처</div><div>${esc(b.name)}</div>
        <div>가스</div><div>${missing(x.gases)}</div><div>방식</div><div>${esc(x.mode)}</div></div>
        <div>${esc(x.text)}</div><div class="src">출처: ${srcLink(x.source)}</div>
        <div class="rel"><button class="rel-item" data-id="${a.id}">↗ 공급 거점 보기: ${esc(a.name)}</button><button class="rel-item" data-id="${b.id}">↗ 수요처 보기: ${esc(b.name)}</button></div>`;
      return;
    }
    const who = x.kind === 'demand' ? D.customers[x.customer].name : D.suppliers[x.supplier].name;
    const rows = x.kind === 'demand'
      ? [['고객', esc(who)], ['위치', esc(x.locality)], ['공정', missing(x.process)], ['주요 가스', missing(x.gases)], ['일정', missing(x.timeline)]]
      : [['공급사', `${esc(who)} <span style="color:var(--muted)">(${esc(D.suppliers[x.supplier].parent)})</span>`], ['위치', esc(x.locality)], ['설비', missing(x.process)], ['CAPA·규모', missing(x.capacity)]];
    const rel = linksOf(x.id).map((l) => {
      const o = byId[l.from === x.id ? l.to : l.from];
      const lab = x.kind === 'demand' ? D.suppliers[l.supplier].name : o.name;
      return `<button class="rel-item" data-id="${l.id}">${evBadge(l.evidence)} ${esc(lab)} — ${esc(l.gases)} · ${esc(l.mode)}</button>`;
    }).join('');
    const relTitle = x.kind === 'demand' ? '연계된 가스 공급사' : '공급하는 반도체 수요처';
    const none = x.kind === 'demand'
      ? `<div class="missing">${noLinkText(x)} — 공개자료로 확인된 공급 연계 없음</div>`
      : '<div style="color:var(--muted)">공개자료로 확인된 반도체 공급 연계 없음</div>';
    box.innerHTML = `<h3>${esc(x.name)}</h3>${stBadge(x)} ${evBadge(x.evidence)}
      <div class="kv">${rows.map(([k, val]) => `<div>${k}</div><div>${val}</div>`).join('')}<div>좌표 근거</div><div>${esc(x.coord_basis)}</div></div>
      ${x.notes ? `<div>${esc(x.notes)}</div>` : ''}
      <div class="src">출처: ${srcLink(x.source)}</div>
      <div class="rel"><b style="font-size:12px">${relTitle}</b>${rel || none}</div>`;
  }

  function popupHtml(x) {
    const ls = linksOf(x.id);
    const rows = x.kind === 'demand'
      ? [['고객', esc(D.customers[x.customer].name)], ['위치', esc(x.locality)], ['공정', missing(x.process)], ['주요 가스', missing(x.gases)]]
      : [['공급사', esc(D.suppliers[x.supplier].name)], ['위치', esc(x.locality)], ['설비', missing(x.process)], ['CAPA', missing(x.capacity)]];
    const rel = ls.length ? ls.map((l) => {
      const o = byId[l.from === x.id ? l.to : l.from];
      return `${evBadge(l.evidence)} ${esc(x.kind === 'demand' ? D.suppliers[l.supplier].short : siteName(o))} — ${esc(l.gases)}`;
    }).join('<br/>') : `<span class="missing">${x.kind === 'demand' ? noLinkText(x) : '공개자료로 확인된 공급처 없음'}</span>`;
    return `<div class="flowcard-head"><span class="flowcard-tier">${x.kind === 'demand' ? '반도체 수요처' : '가스 공급 거점'}</span><button class="flowcard-close" data-close-flow="1" aria-label="닫기">×</button></div>
      <div class="pop-title">${esc(x.name)}</div>${stBadge(x)} ${evBadge(x.evidence)}
      <div class="popup-meta" style="margin-top:6px">${rows.map(([k, val]) => `<div><span>${k}</span>${val}</div>`).join('')}</div>
      <div class="popup-overview"><div class="popup-overview-title">${x.kind === 'demand' ? '가스 공급 연계' : '반도체 공급처'}</div>
        <span class="popup-stage">${esc(x.timeline || x.status)}</span><p>${rel}</p></div>
      <div class="src">출처: ${srcLink(x.source)}</div>`;
  }

  /* 사이트 상세 브리핑: 원본처럼 우측 브리핑 패널 자리에 크게 연다. 데이터에 있는 항목만 쓰고 빈 값은 '자료 미등록' */
  const distKm = (a, b) => L.latLng(a.lat, a.lng).distanceTo([b.lat, b.lng]) / 1000;
  function regionStoryOf(id) { return Object.keys(STORIES).find((k) => STORIES[k].sites && STORIES[k].sites.length <= 4 && STORIES[k].sites.includes(id)); }
  function sitePanelHtml(x) {
    const ls = linksOf(x.id);
    const isD = x.kind === 'demand';
    const who = isD ? D.customers[x.customer].name : D.suppliers[x.supplier].name;
    const field = (k, v) => `<div class="sp-row"><b>${k}:</b> ${v}</div>`;
    const supNames = [...new Set(ls.map((l) => D.suppliers[l.supplier].short))];
    const fields = isD ? [
      ['고객', esc(who)], ['권역', esc(x.region || '자료 미등록')], ['위치', esc(x.locality)], ['주요 공정', missing(x.process)],
      ['현재 상태', stBadge(x)], ['일정', missing(x.timeline)], ['주요 가스', missing(x.gases)],
      ['가스 공급사', supNames.length ? esc(supNames.join(' · ')) : `<span class="missing">${noLinkText(x)}</span>`],
      ['공급 연계', ls.length ? `${ls.length}건 (공식 발표 ${ls.filter((l) => l.evidence === 'FACT').length}건)` : '<span class="missing">공개자료 없음</span>']
    ] : [
      ['공급사', esc(who)], ['모회사', esc(D.suppliers[x.supplier].parent)], ['위치', esc(x.locality)], ['설비', missing(x.process)],
      ['CAPA·규모', missing(x.capacity)], ['현재 상태', stBadge(x)],
      ['공급처', ls.length ? esc(ls.map((l) => siteName(byId[l.to])).join(' · ')) : '<span class="missing">공개자료로 확인된 반도체 공급처 없음</span>']
    ];
    const cbm = cbMakersFor(x);
    if (cbm.length) fields.push(['콜드박스 제조사', cbm.map((c) => `<button class="cb-chip" data-maker="${c.key}"><span class="sw" style="background:${CB.makers[c.key].color}"></span>${esc(CB.makers[c.key].name)}</button> ${evBadge(c.evidence)}`).join(' ') +
      `<div class="sp-sub">${esc(cbm.map((c) => c.basis).filter((v, i, a) => a.indexOf(v) === i).join(' / '))}</div>`]);
    const linkBox = ls.length ? `<div class="sp-box"><div class="sp-box-t">${isD ? '가스 공급 연계' : '반도체 공급 연계'} · ${ls.length}건</div>
      ${ls.map((l) => { const o = byId[isD ? l.from : l.to]; return `<button class="sp-link" data-id="${l.id}">
        <div class="sp-link-h"><span style="color:${supColor(l.supplier)}">${esc(D.suppliers[l.supplier].short)}</span> → ${esc(siteName(byId[l.to]))} ${evBadge(l.evidence)}</div>
        <div class="sp-link-m">${esc(o.name)} · ${esc(l.gases)} · ${esc(l.mode)}</div><div class="sp-link-n">${esc(l.text)}</div></button>
        <div class="sp-src">출처: ${srcLink(l.source)}</div>`; }).join('')}</div>` : '';
    const near = [...D.demand, ...D.supply].filter((y) => y.id !== x.id && distKm(x, y) <= 15).sort((a, b) => distKm(x, a) - distKm(x, b)).slice(0, 6);
    const nearBox = near.length ? `<div class="sp-box"><div class="sp-box-t">반경 15km 안의 다른 사이트</div><div class="sp-near">
      ${near.map((y) => `<button class="sp-chip" data-id="${y.id}"><span class="sw" style="background:${whoColor(y)}"></span>${esc(y.name)} <small>${distKm(x, y).toFixed(1)}km</small></button>`).join('')}</div></div>` : '';
    const checks = [];
    if (isD && !ls.length) checks.push(`${noLinkText(x)} — 가스 공급 계약 공개 여부 추적 필요`);
    ls.filter((l) => l.evidence !== 'FACT').forEach((l) => checks.push(`${D.suppliers[l.supplier].short} 연계는 ${EV_LABEL[l.evidence]} 단계 — 회사 공식 확인 필요`));
    if (!isD && (!x.capacity || /미공개|미등록/.test(x.capacity))) checks.push('CAPA·계약 규모 미공개 — 내부 자료 확보 필요');
    if (x.evidence !== 'FACT') checks.push(`사이트 정보 자체가 ${EV_LABEL[x.evidence]} 단계`);
    if (/추정|근사/.test(x.coord_basis || '')) checks.push(`좌표는 ${x.coord_basis} — 실제 시설 위치와 다를 수 있음`);
    const checkBox = checks.length ? `<div class="sp-box sp-warn"><div class="sp-box-t">검토 포인트</div><ul>${checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>` : '';
    const rs = regionStoryOf(x.id);
    return `<div class="story-head"><div><div class="story-eyebrow">${isD ? 'SITE BRIEFING · 반도체 수요처' : 'SUPPLY SITE · 가스 공급 거점'}</div>
        <div class="story-title">${esc(who)}</div><div class="story-subtitle">${esc(siteName(x))}</div></div>
        ${isD ? `<div class="sp-supchips"><div class="sp-supchips-t">가스 공급사</div>${[...new Set(ls.map((l) => l.supplier))].map((k) => `<span class="sp-supchip" style="--sc:${supColor(k)}">${esc(D.suppliers[k].name)}</span>`).join('') || `<span class="sp-supchip none">${esc(noLinkText(x))}</span>`}</div>` : ''}
        <button class="story-close" data-close-flow="1" aria-label="닫기">×</button></div>
      <div class="brief-actions">${S.story ? `<button class="brief-action" data-close-flow="1">← ${esc(STORIES[S.story].label)} 브리핑으로 돌아가기</button>` : ''}
        <button class="brief-action" data-fly="${x.id}">지도에서 위치 보기</button>${rs && S.story !== rs ? `<button class="brief-action" data-story="${rs}">${esc(STORIES[rs].label)} 권역 브리핑</button>` : ''}</div>
      <div class="sp-sec"><div class="sp-h">${esc(x.name)}</div><div class="sp-sub">${esc(x.locality)} / ${isD ? '반도체 수요처' : '가스 공급 거점'}</div>
        ${fields.map(([k, v]) => field(k, v)).join('')}</div>
      <div class="sp-sec">${field('데이터 품질', `${evBadge(x.evidence)} ${EV_LABEL[x.evidence]} · 좌표: ${esc(x.coord_basis || '자료 미등록')}`)}
        ${x.notes ? field('비고', esc(x.notes)) : ''}
        <div class="sp-row"><a href="${esc(x.source)}" target="_blank" rel="noopener">출처 열기</a> <span class="sp-src-url">${esc((x.source || '').replace(/^https?:\/\//, '').slice(0, 60))}…</span></div></div>
      ${linkBox}${isD && INTEL ? intelBox(INTEL.sites[x.id], '입찰·설비 동향') : ''}${checkBox}${nearBox}
      <span class="brief-source">기준일 ${esc(D.meta.asOf)} · 공개자료 기준 · 흐름선은 계약 관계 개념도이며 배관 경로가 아닙니다.</span>`;
  }
  function renderInfoCard() {
    const box = $('infoCard'); const x = S.selected && byId[S.selected];
    if (!x || x.kind === 'link') { box.classList.add('hidden'); box.dataset.for = ''; return; }
    if (box.dataset.for !== x.id) { box.innerHTML = sitePanelHtml(x); box.dataset.for = x.id; box.scrollTop = 0; }
    box.classList.remove('hidden');
  }
  function renderFlowCard() {
    renderInfoCard();
    const box = $('flowCard'); const l = S.selected && byId[S.selected];
    if (!l || l.kind !== 'link' || S.pres) { box.classList.add('hidden'); return; }
    const a = byId[l.from], b = byId[l.to];
    box.classList.remove('hidden');
    box.innerHTML = `<div class="flowcard-head"><span class="flowcard-tier">공급 흐름 · ${EV_LABEL[l.evidence]}</span><button class="flowcard-close" data-close-flow="1">×</button></div>
      <div class="flowcard-route"><span style="color:${supColor(l.supplier)}">${esc(D.suppliers[l.supplier].short)}</span><span class="flowcard-arrow">→</span><span>${esc(b.name)}</span></div>
      <div class="flowcard-meta">${esc(a.name)} · ${esc(l.gases)} · ${esc(l.mode)}</div>
      <div class="tagwrap">${evBadge(l.evidence)} ${stBadge(b)}</div>
      <div class="flowcard-note">${esc(l.text)}</div>
      <div class="flowcard-src">출처: ${srcLink(l.source)}</div>`;
  }

  /* ── 선택 ── */
  /* ── 현장 사진 카드 (지도 좌측 상단) ── */
  function showPhoto(id) {
    let el = document.getElementById('photoCard');
    const x = id && byId[id];
    const p = (window.KR_PHOTOS || {})[id];
    if (!x || x.kind !== 'demand' || !p) { if (el) el.hidden = true; return; } /* 사진 없으면 카드 안 띄움 */
    if (!el) {
      el = document.createElement('div'); el.id = 'photoCard'; el.className = 'photo-card';
      map.getContainer().appendChild(el);
      L.DomEvent.disableClickPropagation(el); L.DomEvent.disableScrollPropagation(el);
      el.addEventListener('click', (e) => { if (e.target.closest('.pc-x')) el.hidden = true; });
    }
    el.innerHTML = `<button class="pc-x" type="button" aria-label="사진 닫기">×</button><div class="pc-title">${esc(x.name)}</div>` + (p
      ? `<img src="${p.src}" alt="${esc(x.name)} ${esc(p.kind)}"/><div class="pc-meta">${evBadge(p.evidence)} ${esc(p.kind)} · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.credit)}</a></div>${p.note ? `<div class="pc-note">${esc(p.note)}</div>` : ''}`
      : `<div class="pc-empty">공식 조감도·전경 사진 미확인<small>삼성전자·SK하이닉스 뉴스룸에서 찾지 못함 (2026-12-10 기준)</small></div>`);
    el.hidden = false;
  }

  function select(id, opts = {}) {
    S.selected = id;
    render();
    showPhoto(ovOn() ? null : id); /* 전국 개요는 오른쪽에 사진이 이미 있음 */
    if (!id) { map.closePopup(); return; }
    const x = byId[id];
    if (opts.fly === false) return;
    const ids = [...related(id)].filter((k) => byId[k].kind !== 'link');
    const pts = ids.map((k) => [byId[k].lat, byId[k].lng]);
    const pad = { paddingTopLeft: [40, 80], paddingBottomRight: [S.story ? 540 : 40, 40] };
    if (pts.length > 1) map.flyToBounds(L.latLngBounds(pts), Object.assign({ maxZoom: 13, duration: .7 }, pad));
    else map.flyTo([x.lat, x.lng], Math.max(map.getZoom(), 12), { duration: .7 });
  }

  /* ── 사이드바 버튼 ── */
  function buildChips() {
    $('customerButtons').innerHTML = `<button class="toggle-btn country" data-cust="all">전체</button>` +
      Object.entries(D.customers).sort(([a], [b]) => (a === 'skhynix' ? -1 : b === 'skhynix' ? 1 : 0)).map(([k, c]) => `<button class="toggle-btn country" data-cust="${k}"><span class="sw" style="background:${c.color}"></span>${esc(c.name)}</button>`).join('');
    buildSupButtons();
    $('layerButtons').innerHTML = [['demand', '반도체 팹'], ['supply', '가스 거점']]
      .map(([k, l]) => `<button class="toggle-btn layer-btn" data-layer="${k}"><span class="layer-dot ${k}"></span>${l}</button>`).join('');
    $('statusButtons').innerHTML = Object.entries(STATUS).map(([k, l]) => `<button class="status-btn" data-st="${k}"><span class="status-dot status-${k}"></span>${l}</button>`).join('');
    $('evidenceButtons').innerHTML = ['FACT', 'REPORTED', 'VERIFY'].map((e) => `<button class="toggle-btn" data-ev="${e}">${e} · ${EV_SHORT[e]}</button>`).join('');
    $('regionButtons').innerHTML = Object.entries(D.regions).map(([k, r]) => `<button class="toggle-btn" data-region="${k}">${esc(r.name)}</button>`).join('');
  }
  /* 공급사 영역: 평소엔 가스 공급사, 해외 생산거점 화면에선 콜드박스 제조사 4곳 */
  const WORLD_MAKERS = ['linde_eng', 'ap', 'al_ec', 'tnsc'];
  let supMode = null;
  function buildSupButtons() {
    const w = !!(S.world && CB); if (supMode === w) return; supMode = w;
    $('supLabel').textContent = w ? '콜드박스 제조사' : '공급사';
    $('supHelp').textContent = w ? '1곳씩 선택됩니다. 여러 곳을 함께 보려면 Shift를 누른 채 클릭하세요. 선택한 제조사의 생산 거점만 지도에 표시합니다.' : '여러 개를 고를 수 있습니다. 선택한 공급사의 거점과 흐름만 표시합니다.';
    $('supplierButtons').innerHTML = w
      ? `<button class="toggle-btn supplier" data-wmk="__all">모든 제조사</button>` + WORLD_MAKERS.filter((k) => CB.makers[k]).map((k) => `<button class="toggle-btn supplier" data-wmk="${k}"><span class="sw" style="background:${CB.makers[k].color}"></span>${esc(CB.makers[k].name)}</button>`).join('')
      : `<button class="toggle-btn supplier" data-sup="__all">모든 공급사</button>` +
        Object.entries(D.suppliers).map(([k, s]) => `<button class="toggle-btn supplier" data-sup="${k}"><span class="sw" style="background:${s.color}"></span>${esc(s.short)}</button>`).join('');
  }
  function renderChipsState() {
    buildSupButtons();
    document.querySelectorAll('[data-wmk]').forEach((b) => b.classList.toggle('active', b.dataset.wmk === '__all' ? S.wmakers.size === 0 : S.wmakers.has(b.dataset.wmk)));
    document.querySelectorAll('[data-cust]').forEach((b) => b.classList.toggle('active', b.dataset.cust === S.customer));
    document.querySelectorAll('[data-sup]').forEach((b) => b.classList.toggle('active', b.dataset.sup === '__all' ? S.suppliers.size === 0 : S.suppliers.has(b.dataset.sup)));
    document.querySelectorAll('[data-st]').forEach((b) => b.classList.toggle('active', S.status.has(b.dataset.st)));
    document.querySelectorAll('[data-ev]').forEach((b) => b.classList.toggle('active', S.evidence.has(b.dataset.ev)));
    document.querySelectorAll('[data-layer]').forEach((b) => b.classList.toggle('active', S.layers[b.dataset.layer]));
    $('labelBtn').classList.toggle('active', S.labels);
    $('declutterBtn').classList.toggle('active', S.declutter);
    $('flowBtn').classList.toggle('active', S.flow);
    const dark = document.body.dataset.theme === 'dark';
    $('themeBtn').innerHTML = dark ? '<span class="theme-icon">☀</span>Light Mode' : '<span class="theme-icon">☾</span>Dark Mode';
    $('allLayerBtn').classList.toggle('active', S.layers.demand && S.layers.supply && S.layers.specialty && S.flow);
    const cb = $('cardToggle'); if (cb) { cb.setAttribute('aria-pressed', S.cards); cb.textContent = S.cards ? '프로젝트 카드 ON' : '프로젝트 카드 OFF'; }
    document.querySelectorAll('.story-btn, .cb-entry').forEach((b) => b.classList.toggle('active', b.dataset.story ? (b.dataset.story === S.story && !S.world) : !!S.world));
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button,[data-id],[data-goto]'); if (!b) return;
    if (b.closest('#map') && !b.closest('.map-story-card')) return;
    const d = b.dataset;
    if (d.cust) { S.customer = d.cust; render(); }
    else if (d.wmk) { /* 기본 1개 선택, Shift+클릭으로 여러 개 */
      if (d.wmk === '__all') S.wmakers.clear();
      else if (e.shiftKey) { S.wmakers.has(d.wmk) ? S.wmakers.delete(d.wmk) : S.wmakers.add(d.wmk); }
      else S.wmakers = new Set([d.wmk]);
      showWorld(true); }
    else if (d.sup) { if (d.sup === '__all') S.suppliers.clear(); else S.suppliers.has(d.sup) ? S.suppliers.delete(d.sup) : S.suppliers.add(d.sup); render(); }
    else if (d.st) { S.status.has(d.st) ? S.status.delete(d.st) : S.status.add(d.st); if (!S.status.size) S.status.add(d.st); render(); }
    else if (d.ev) { S.evidence.has(d.ev) ? S.evidence.delete(d.ev) : S.evidence.add(d.ev); if (!S.evidence.size) S.evidence.add(d.ev); render(); }
    else if (d.layer) { S.layers[d.layer] = !S.layers[d.layer]; render(); }
    else if (d.region) { const r = D.regions[d.region]; map.flyTo(r.center, r.zoom, { duration: .7 }); }
    else if (d.maker) { showMaker(d.maker); }
    else if (d.cbBack) { clearMaker(); showTab('제조사 비교'); fitStory(); render(); }
    else if (d.cbBase) { showMakerBase(+d.cbBase); }
    else if (d.cbWbase) { const [wk, wi] = d.cbWbase.split('|'); showMakerBase(+wi, wk); }
    else if (d.world) { showWorld(S.world); } /* 해외 생산거점 안에서 돌아오면 고른 제조사 유지 */
    else if (d.cbMakerBack && !S.maker) { showWorld(); }
    else if (d.cbMakerBack) { $('briefPane').innerHTML = cbMakerHtml(S.maker); $('storyPanel').scrollTop = 0; document.querySelectorAll('.cb-base.on').forEach((el) => el.classList.remove('on')); }
    else if (d.cbView) { cbFly(d.cbView === 'world'); }
    else if (d.story) { toggleStory(d.story); }
    else if (d.tab) { showTab(d.tab); }
    else if (d.closeFlow) { select(null); }
    else if (d.closeStory) { closeStory(); }
    else if (d.fit) { fitStory(); }
    else if (d.fly) { map.flyTo(markers[d.fly].getLatLng(), Math.max(map.getZoom(), 13), { duration: .7 }); }
    else if (d.presAt) { enterPres(+d.presAt); }
    else if (d.id) { select(d.id, b.classList.contains('project-card') ? { fly: false } : {}); }
    else if (d.goto) { select(d.goto); }
  });
  $('searchBox').addEventListener('input', (e) => { S.search = e.target.value.trim(); render(); });
  $('labelBtn').addEventListener('click', () => { S.labels = !S.labels; render(); });
  $('declutterBtn').addEventListener('click', () => { S.declutter = !S.declutter; render(); });
  $('flowBtn').addEventListener('click', () => { S.flow = !S.flow; render(); });
  $('allLayerBtn').addEventListener('click', () => { S.layers = { demand: true, supply: true, specialty: true }; S.flow = true; render(); });
  $('themeBtn').addEventListener('click', () => {
    const t = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    document.body.dataset.theme = t; try { localStorage.setItem('krgas-theme', t); } catch (_) { /* 저장 불가 환경 */ }
    renderChipsState();
  });
  $('resetBtn').addEventListener('click', () => {
    Object.assign(S, { customer: 'all', search: '', labels: true, declutter: true, flow: true, selected: null, focus: null });
    S.suppliers = new Set(['linde']); S.evidence = new Set(['FACT', 'REPORTED', 'VERIFY']); S.status = new Set(Object.keys(STATUS));
    S.layers = { demand: true, supply: true, specialty: true };
    $('searchBox').value = ''; closeStory(true); map.closePopup();
    map.flyToBounds(HOME.bounds, Object.assign({ duration: .6 }, HOME.pad)); render();
  });

  /* ── 범례 ── */
  $('legend').innerHTML = `<b>반도체 수요처</b>
    ${Object.entries(D.customers).sort(([a], [b]) => (a === 'skhynix' ? -1 : b === 'skhynix' ? 1 : 0)).map(([k, c]) => `<div class="legend-row"><span class="legend-ci" style="--ci:${c.color}">● ${CUST_SHORT[k]}</span>${esc(c.name)} 팹</div>`).join('')}
    <div class="legend-row"><span class="legend-ci" style="--ci:#667085;border-style:dashed">계획</span>계획·승인 (점선 테두리)</div>
    <b>가스 공급 거점</b>
    <div class="legend-row"><span class="legend-ci" style="--ci:#0a6ebd;border-color:#cbd5e1;border-width:1px">■ 린데</span>공급사 약칭 배지</div>
    <b>공급 흐름 근거</b>
    <div class="legend-row"><span class="flow-legend-line" style="border-color:#12a37a"></span>공식 발표 (FACT)</div>
    <div class="legend-row"><span class="flow-legend-line" style="border-color:#4a90dd;border-top-style:dashed"></span>언론 보도 (REPORTED)</div>
    <div class="legend-row"><span class="flow-legend-line" style="border-color:#8a99ab;border-top-style:dotted"></span>확인 필요 (VERIFY)</div>
    <div style="color:var(--muted);font-size:10.5px;margin-top:3px">흐름선 = 계약 관계 개념도 (배관 경로 아님)</div>`;

  /* ── 매출 막대 ── */
  function revenueBars(pres) {
    const R = D.market.revenue2024; const max = Math.max(...R.rows.map((r) => r.value || 0));
    return `<div class="${pres ? 'pres-bars' : ''}">${R.rows.map((r) => `<div class="bar-row"><span>${esc(r.name)}</span><div class="bar-track">${r.value ? `<div class="bar" style="width:${(r.value / max * 100).toFixed(1)}%;background:${supColor(r.key)}"></div>` : ''}</div>
      <span class="bar-val ${r.value ? '' : 'na'}">${r.value ? r.value.toLocaleString() : '자료 미등록'}</span></div>`).join('')}</div>`;
  }

  /* ── 권역 브리핑 (상단 스토리 바 + 패널) ── */
  const planned = () => D.demand.filter((x) => x.status_key !== 'operating');
  const noSupSites = () => planned().filter((x) => !linksOf(x.id).length);
  const STORIES = {
    overview: { label: '전국 개요', region: 'all', eyebrow: 'KOREA · SEMICONDUCTOR × INDUSTRIAL GAS', title: '한국 반도체 × 산업용가스 개요',
      sub: '삼성전자·SK하이닉스 국내 팹과 산업용가스 공급사의 공급 관계 전체 그림. 지도에서 팹을 누르면 공급사가 표시됩니다.', sites: null,
      headline: () => `반도체 수요처 ${D.demand.length}곳과 가스 공급 거점 ${D.supply.length}곳을 공개자료로 연결했습니다. 확인된 공급 흐름 ${D.links.length}건 중 회사 공식 발표는 ${D.links.filter((l) => l.evidence === 'FACT').length}건입니다.`,
      points: () => [['수도권 남부 ~ 청주 축에 수요 집중', '기흥·화성 → 평택 → 이천 → 용인 → 청주 벨트에 운영 팹과 신규 팹이 겹칩니다.'],
        ['캠퍼스별 멀티 벤더', '삼성 평택은 린데·에어프로덕츠·에어퍼스트, SK하이닉스 청주는 에어리퀴드·SK에어플러스가 나눠 공급합니다.'],
        ['신규 팹 공급사는 대부분 미발표', `신규·증설 사이트 ${planned().length}곳 중 ${noSupSites().length}곳은 가스 공급사가 공개되지 않았습니다.`]] },
    capital: { label: '수도권 벨트', region: 'capital', eyebrow: 'CAPITAL BELT', title: '수도권 남부 ~ 청주 반도체 벨트',
      sub: '운영 팹과 신규 팹이 같은 축 위에 겹치는 핵심 수요 지역.', sites: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'H1', 'H2', 'H3', 'H4', 'H5'],
      headline: () => '반도체 가스 수요는 수도권 남부 ~ 청주 축에 집중됩니다. 공급사도 이 축을 따라 온사이트·인접 플랜트를 배치합니다.',
      points: () => [['벨트 구성', '기흥·화성 → 평택 → 이천 → 용인 → 청주로 이어집니다.'], ['신규 팹 중첩', '용인·평택 P5·청주 P&T7 등 신규 팹이 기존 축 위에 들어섭니다.'], ['공급 배치', '공급사는 캠퍼스 내 온사이트 또는 인접 플랜트에서 배관으로 공급합니다.']] },
    pyeongtaek: { label: '평택', region: 'pyeongtaek', eyebrow: 'SAMSUNG · PYEONGTAEK', title: '삼성전자 평택캠퍼스',
      sub: '세 공급사가 함께 공급하는 국내 최대 반도체 캠퍼스.', sites: ['S3', 'S4'],
      headline: () => '평택은 멀티 벤더 — 린데 · 에어프로덕츠 · 에어퍼스트',
      points: () => [['린데', '8번째 온사이트 ASU 계약(2025-04), 평택 최대 공급사', 'FACT'], ['에어프로덕츠', '차세대 팹 공급사 선정(2026-04), 2028~30 단계 가동', 'FACT'], ['에어퍼스트', '캠퍼스 1km 인접 공장, 증설 대응', 'REPORTED']] },
    giheung: { label: '기흥·화성', region: 'giheung', eyebrow: 'SAMSUNG · GIHEUNG / HWASEONG', title: '삼성전자 기흥·화성캠퍼스',
      sub: '가장 오래된 반도체 캠퍼스. 공급 연계 공개자료는 제한적.', sites: ['S1', 'S2'],
      headline: () => '기흥: 에어퍼스트가 2005년부터 초고순도 질소 공급',
      points: () => [['에어퍼스트', '2005년부터 기흥에 UHP N₂ 공급, 2025년 기흥 PN2 가스 인프라 구축', 'REPORTED'], ['린데 용인(기흥)공장', '주소만 확인, 설비 구성 미확인', 'VERIFY'], ['화성캠퍼스', '공급사 공개자료 없음']] },
    icheon: { label: '이천', region: 'icheon', eyebrow: 'SK HYNIX · ICHEON', title: 'SK하이닉스 이천캠퍼스',
      sub: 'M16 전용 공기분리설비(ASU)의 소유 구조 변화에 주목.', sites: ['H1'],
      headline: () => '이천: M16은 SK에어플러스 ASU가 배관 공급 — 설비는 브룩필드로',
      points: () => [['SK에어플러스 M16 ASU', 'M16에 배관 공급, 20년 장기계약', 'REPORTED'], ['브룩필드 매각', '2022년 이 ASU를 브룩필드에 약 1조원에 매각 계약 (보도)', 'REPORTED'], ['확인 필요', '현재 설비 소유·운영 주체']] },
    cheongju: { label: '청주', region: 'cheongju', eyebrow: 'SK HYNIX · CHEONGJU', title: 'SK하이닉스 청주캠퍼스',
      sub: '기존 공장군과 M15X, 패키징 신공장 P&T7이 모인 곳.', sites: ['H2', 'H3', 'H4', 'H7'],
      headline: () => '청주: P&T7은 에어리퀴드, M15X는 SK에어플러스',
      points: () => [['에어리퀴드', '기존 공장군 운영 + P&T7 질소 설비 약 €2억, 2027년 말 가동', 'FACT'], ['DIG에어가스 통합', '통합 시너지 사례로 발표'], ['SK에어플러스', 'M15X 가스 공급, 2025-06 ~ 2046-05 장기 거래', 'REPORTED']] },
    yongin: { label: '용인', region: 'yongin', eyebrow: 'YONGIN CLUSTER', title: '용인 반도체 클러스터',
      sub: 'SK하이닉스 일반산단과 삼성 국가산단 — 차기 최대 수요처.', sites: ['S7', 'H5'],
      headline: () => '용인: 차기 최대 격전지 — 삼성 측 공급사는 미발표',
      points: () => [['SK하이닉스 1기 팹', '클린룸 2027-02로 앞당김 · SK에어플러스가 클러스터 내 시설 추진, 2,000억원 조달', 'REPORTED'], ['삼성 국가산단', '1기 팹 2029 목표, 부지 착공 지연 보도 · 가스 공급사 미발표']] },
  };
  /* '가스 시장' 브리핑은 보고 화면 ② 국내 시장으로 옮김 */
  if (CB) STORIES.coldbox = { label: '콜드박스 제조사', region: 'all', cb: true, eyebrow: 'COLD BOX · ASU 핵심 설비 제조사', title: '콜드박스 제조사 비교',
    sub: '사이트별 콜드박스 제조사와 제조사의 생산 거점. 제조사를 누르면 생산 거점을 지도에 표시합니다.', sites: null };

  /* ── 콜드박스 제조사 비교 ── */
  const ROLE = { 제작: '제작 공장', 설계: '설계 거점', '판매·지원': '판매·지원 거점' };
  const srcA = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t || '출처'}</a>` : '<span class="missing">공개 출처 없음</span>';
  function cbFactList(arr) {
    return `<ul class="cb-facts">${arr.map(([t, e, u]) => `<li>${esc(t)} ${evBadge(e)} ${u ? srcA(u, '원문') : ''}</li>`).join('')}</ul>`;
  }
  function cbMakerCard(k) {
    const m = CB.makers[k]; const n = cbSitesOf(k).length;
    const fab = m.bases.filter((b) => b.role === '제작').length;
    return `<button class="cb-card${m.proposal ? ' cb-prop' : ''}${m.inhouse ? '' : ' cb-none'}" data-maker="${k}" style="--mk:${m.color}">
      <b><span class="sw" style="background:${m.color}"></span>${esc(m.name)}</b><small>${esc(m.en)}</small>
      <span>${m.inhouse ? '자체 설계·제작' : '자체 제작 없음 · 외부 조달'}</span>
      <span>제작 공장 ${fab ? fab + '곳' : '<em>미확인</em>'} · 국내 추정 사이트 ${n}곳</span>
</button>`;
  }
  function cbSiteRows() {
    return Object.keys(CB.sites).filter((id) => byId[id]).map((id) => {
      const x = byId[id]; const c = CB.sites[id]; const m = CB.makers[c.maker];
      const to = linksOf(id).map((l) => siteName(byId[l.to]));
      return `<tr><td class="site" data-goto="${id}">${esc(to.length ? to.join(' · ') : '반도체 공급처 공개자료 없음')}<small>${esc(x.name)}</small></td>
        <td style="color:${supColor(x.supplier)}">${esc(D.suppliers[x.supplier].short)}</td>
        <td><button class="cb-chip" data-maker="${c.maker}"><span class="sw" style="background:${m.color}"></span>${esc(m.name)}</button> ${evBadge(c.evidence)}<small class="cb-basis">${esc(c.basis)}</small></td></tr>`;
    }).join('');
  }
  function cbStrategyTab() {
    const G = CB.strategy; const P = G.proposal;
    return `<div class="cb-weak"><div class="cb-weak-t">SK에어플러스 핵심 약점 ${evBadge('INTERNAL')}</div><b>${esc(G.weakness)}</b></div>
      <div class="story-section-title">이 약점이 주는 영향</div>${pointsHtml(G.impacts)}
      <div class="story-section-title">경쟁사 동향</div>${G.peers.map(([t, d, e, u]) => `<div class="risk-item"><b>${esc(t)}</b> ${evBadge(e)} — ${esc(d)} ${srcA(u, '원문')}</div>`).join('')}
      <div class="cb-prop-box"><div class="cb-prop-t">제안·의견 <small>사실이 아닌 검토 의견</small></div>
        <div class="brief-headline">${esc(P.headline)}</div>
        <div class="story-section-title">왜 닛폰산소인가</div>${pointsHtml(P.why)}
        <div class="story-section-title">협업 방식 (선택지)</div>
        <div class="cb-opts">${P.options.map(([t, d], i) => `<div class="cb-opt"><i>${i + 1}</i><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
        <div class="story-section-title">확인할 점</div><ul class="cb-facts">${P.risks.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        <div class="brief-actions"><button class="brief-action" data-world="1">해외 생산거점 지도</button><button class="brief-action" data-maker="unknown">SK에어플러스 사이트 보기</button></div></div>
      <span class="brief-source">기준일 ${esc(CB.asOf)} · 약점은 내부 판단, 닛폰산소 사실 항목은 회사 자료 기준</span>`;
  }
  function cbTabs() {
    const keys = Object.keys(CB.makers).filter((k) => k !== 'unknown');
    const unk = cbSitesOf('unknown').length; const tot = Object.keys(CB.sites).length;
    return {
      '제조사 비교': `<div class="brief-kpis">
          <div class="brief-kpi"><b>${keys.filter((k) => CB.makers[k].inhouse).length}</b><span>자체 제작 제조사</span></div>
          <div class="brief-kpi"><b>${keys.reduce((s, k) => s + CB.makers[k].bases.filter((b) => b.role === '제작').length, 0)}</b><span>확인된 제작 공장</span></div>
          <div class="brief-kpi"><b>${tot}</b><span>국내 ASU 거점</span></div>
          <div class="brief-kpi"><b>${keys.length}</b><span>비교 제조사</span></div></div>
        <div class="brief-headline">린데·에어프로덕츠·에어리퀴드·닛폰산소는 모두 공기분리설비를 자체 설계·제작합니다. 닛폰산소는 국내 반도체 현장 공급 실적이 공개자료로 확인되지 않은 회사로, 협업 후보입니다 (제안·의견).</div>
        <div class="cb-grid">${keys.map(cbMakerCard).join('')}</div>
        <div class="sp-box sp-warn"><div class="sp-box-t">자료 한계</div>${esc(CB.note)}</div>`,
      '사이트별 제조사': `<div class="brief-headline">반도체 팹 → 공급 거점 → 콜드박스 제조사(추정). 제조사를 누르면 생산 거점이 지도에 나타납니다.</div>
        <table class="mx cb-table"><tr><th>반도체 팹 (공급 거점)</th><th>운영사</th><th>콜드박스 제조사</th></tr>${cbSiteRows()}</table>
        <span class="brief-source">모두 운영사 계열 구조 기준의 추정입니다. 내부 자료로 확정해야 합니다.</span>`,
    };
  }
  function cbMakerHtml(k) {
    const m = CB.makers[k]; const ids = cbSitesOf(k);
    const used = [...withLinks(ids)].filter((id) => byId[id] && byId[id].kind === 'demand');
    return `<div class="brief-actions"><button class="brief-action" data-cb-back="1">← 제조사 비교로 돌아가기</button>
        ${ids.length ? '<button class="brief-action" data-cb-view="kr">국내 사용 현장 보기</button>' : ''}</div>
      <div class="cb-head" style="--mk:${m.color}"><b>${esc(m.name)}</b><small>${esc(m.en)} · ${esc(m.parent)} · 본사 ${esc(m.hq)}</small></div>
      <div class="story-section-title">이 제조사 콜드박스를 쓰는 반도체 현장 (추정) ${used.length}곳</div>
      ${used.length ? `<div class="sp-near">${used.map((id) => `<button class="sp-chip cb-use" data-goto="${id}" style="--mk:${m.color}"><span class="sw" style="background:${m.color}"></span>${esc(byId[id].name)}</button>`).join('')}</div>`
        : '<div class="risk-item">공개자료 기준 국내 반도체 현장 사용 실적 없음</div>'}
      <div class="brief-headline">${esc(m.summary)}</div>
      <div class="story-section-title">주요 사실</div>${cbFactList(m.facts)}
      ${INTEL ? intelBox(INTEL.makers[k], 'SK에어플러스와의 관계') : ''}
      <div class="story-section-title">생산 거점 ${m.bases.length}곳</div>
      ${m.bases.length ? m.bases.map((b, i) => `<button class="item-card" data-cb-base="${i}"><div class="item-head"><span class="item-name">${b.role === '제작' ? '■' : '□'} ${esc(b.name)} <small style="color:var(--muted)">${esc(b.country)}</small></span>${evBadge(b.evidence)}</div>
        <div class="item-sub">${ROLE[b.role]} · ${esc(b.text)}</div><div class="item-sub">${srcA(b.source, '출처 열기')} · <b class="cbd-more">공장 상세 보기 ›</b></div></button>`).join('')
        : '<div class="risk-item">자체 생산 거점 없음 — 콜드박스 외부 조달 (제작사 공개자료 없음)</div>'}
      <div class="story-section-title">국내 사이트 (추정) ${ids.length}곳</div>
      ${ids.length ? ids.map((id) => { const x = byId[id]; const to = linksOf(id).map((l) => siteName(byId[l.to])); return `<button class="item-card" data-goto="${id}">
        <div class="item-head"><span class="item-name">${esc(x.name)}</span>${evBadge(CB.sites[id].evidence)}</div>
        <div class="item-sub">공급처: ${esc(to.length ? to.join(' · ') : '공개자료 없음')}</div><div class="item-sub">${esc(CB.sites[id].basis)}</div></button>`; }).join('')
        : '<div class="risk-item">공개자료 기준 국내 반도체 사이트 공급 실적 없음</div>'}
      <span class="brief-source">기준일 ${esc(CB.asOf)} · 거점 좌표는 도시 단위 근사</span>`;
  }
  function drawMaker() {
    cbLayer.clearLayers();
    const k = S.maker; if (!k || !CB) return;
    const m = CB.makers[k]; const ids = cbSitesOf(k);
    const kr = ids.map((id) => L.latLng(byId[id].lat, byId[id].lng));
    const krC = kr.length ? L.latLngBounds(kr).getCenter() : null;
    m.bases.forEach((b, i) => {
      L.marker([b.lat, b.lng], { zIndexOffset: 1500, icon: L.divIcon({ className: 'cb-base-wrap', iconSize: [0, 0],
        html: baseHtml(k, i, b, m) }) })
        .on('click', () => { showMakerBase(i); }).addTo(cbLayer);
    });
    if (!m.bases.length && krC) {
      L.marker(krC, { zIndexOffset: 1500, icon: L.divIcon({ className: 'cb-base-wrap', iconSize: [0, 0],
        html: `<div class="cb-base none" style="--mk:${m.color}"><i></i><b>자체 제작 거점 없음</b><small>콜드박스 외부 조달</small></div>` }) }).addTo(cbLayer);
    }
  }
  function cbBounds() {
    const k = S.maker; const m = CB.makers[k];
    const pts = [...m.bases.map((b) => [b.lat, b.lng]), ...cbSitesOf(k).map((id) => [byId[id].lat, byId[id].lng])];
    if (!pts.length) pts.push([37.2, 127.2]);
    if (pts.length === 1) pts.push([36.5, 127.5]);
    return L.latLngBounds(pts);
  }
  /* 공유 페이지(claude.ai)처럼 외부 지도 타일이 막힌 곳에서는 세계 국경선을 허용된 CDN(unpkg)에서 받아 그린다 */
  let worldGeo = null, worldGeoLoading = false;
  function ensureWorldBase(on) {
    if (worldGeo) { if (on) worldGeo.addTo(map); else map.removeLayer(worldGeo); return; }
    if (!on || worldGeoLoading) return;
    worldGeoLoading = true;
    if (!map.getPane('worldBase')) { map.createPane('worldBase'); map.getPane('worldBase').style.zIndex = 190; map.getPane('worldBase').style.pointerEvents = 'none'; }
    import('https://unpkg.com/@amcharts/amcharts4-geodata@4.1.28/worldLow.js').then((m) => {
      const g = m.default; g.features = g.features.filter((x) => x.id !== 'KR');
      worldGeo = L.geoJSON(g, { pane: 'worldBase', interactive: false, attribution: '세계 국경: amCharts geodata (amcharts.com)',
        style: { color: '#9aa3ad', weight: .8, fillColor: '#eef1f4', fillOpacity: 1 } });
      if (S.maker || S.world) worldGeo.addTo(map);
    }).catch(() => {}).finally(() => { worldGeoLoading = false; });
  }
  function setWorld(on) {
    document.body.classList.toggle('world-on', !!on && !!S.world); /* 해외 생산거점: 국내용 요약 숨김 */
    if (on) map.removeLayer(ptLayer); else if (!map.hasLayer(ptLayer)) ptLayer.addTo(map);
    ensureWorldBase(on);
    map.setMinZoom(on ? 1.5 : 6);
    if (maskLayer) { if (on) map.removeLayer(maskLayer); else if (!document.body.classList.contains('no-tiles') && !S.sat) maskLayer.addTo(map); }
  }
  function showMaker(k) {
    if (!CB || !CB.makers[k]) return;
    if (S.story !== 'coldbox') openStory('coldbox', true);
    S.maker = k; S.selected = null;
    document.querySelectorAll('.brief-tab').forEach((b) => b.classList.remove('active'));
    $('briefPane').innerHTML = cbMakerHtml(k); $('storyPanel').scrollTop = 0;
    setWorld(true); drawMaker(); render();
    cbFly();
  }
  /* 기본은 이 제조사 콜드박스를 쓰는 국내 현장(캠퍼스)을 보여 주고, 버튼으로 세계 생산 거점 보기 */
  function cbKoreaBounds() {
    const ids = [...withLinks(cbSitesOf(S.maker))].filter((id) => byId[id] && byId[id].kind !== 'link');
    return ids.length ? L.latLngBounds(ids.map((id) => [byId[id].lat, byId[id].lng])) : null;
  }
  function cbFly(world) {
    const kb = cbKoreaBounds();
    if (!world && kb) map.flyToBounds(kb, { paddingTopLeft: [140, 140], paddingBottomRight: [600, 100], maxZoom: 11, duration: .9 });
    else map.flyToBounds(cbBounds(), { paddingTopLeft: [60, 90], paddingBottomRight: [560, 60], maxZoom: 8, duration: 1 });
  }
  /* 해외 생산거점 지도: 모든 제조사의 해외 제작 공장·설계 거점을 세계 지도 한 장에 표시 */
  const KR_BELT = [36.95, 127.25];
  const baseHtml = (k, i, b, m) => `<div class="cb-base ${b.role === '제작' ? 'fab' : 'eng'}${b.dir === 'left' ? ' left' : ''}" data-k="${k}" data-i="${i}" style="--mk:${m.color}"><i></i><b>${esc(b.name)}</b><small>${esc(m.short || m.name)} · ${esc(b.country)} · ${ROLE[b.role]}</small></div>`;
  function worldKeys() { return WORLD_MAKERS.filter((k) => CB.makers[k] && CB.makers[k].bases.length && (!S.wmakers.size || S.wmakers.has(k))); }
  function drawWorld() {
    cbLayer.clearLayers();
    worldKeys().forEach((k) => { const m = CB.makers[k];
      m.bases.forEach((b, i) => {
        L.marker([b.lat, b.lng], { zIndexOffset: 1500, icon: L.divIcon({ className: 'cb-base-wrap', iconSize: [0, 0], html: baseHtml(k, i, b, m) }) })
          .on('click', () => { showMakerBase(i, k); }).addTo(cbLayer);
      }); });
  }
  function worldFly() {
    const pts = []; worldKeys().forEach((k) => CB.makers[k].bases.forEach((b) => pts.push([b.lat, b.lng])));
    if (!pts.length) pts.push(KR_BELT);
    map.flyToBounds(L.latLngBounds(pts), { paddingTopLeft: [60, 100], paddingBottomRight: [560, 60], maxZoom: 5, duration: 1 });
  }
  function cbWorldHtml() {
    const keys = worldKeys(); const all = keys.flatMap((k) => CB.makers[k].bases);
    const fab = all.filter((b) => b.role === '제작').length;
    return `<div class="brief-actions"><button class="brief-action" data-cb-back="1">← 제조사 비교로 돌아가기</button></div>
      <div class="cb-head" style="--mk:#12284a"><b>해외 생산거점 지도</b><small>콜드박스 제조사 ${keys.length}곳 · 제작 공장 ${fab}곳 · 설계 거점 ${all.filter((b) => b.role === '설계').length}곳${all.some((b) => b.role === '판매·지원') ? ' · 판매·지원 ' + all.filter((b) => b.role === '판매·지원').length + '곳' : ''}</small></div>
      <div class="brief-headline">린데·에어프로덕츠·에어리퀴드의 콜드박스는 독일·중국·미국 공장에서 만들어집니다. 닛폰산소는 일본 개발 거점만 공개돼 있고 제작 공장 위치는 미확인입니다. 거점을 누르면 공장 특성·생산 품목·생산 능력이 나옵니다.</div>
      <div class="cbw-legend"><span><i class="fab"></i>제작 공장</span><span><i class="eng"></i>설계·판매 거점</span></div>
      ${keys.map((k) => { const m = CB.makers[k]; return `<div class="story-section-title" style="color:${m.color}">${esc(m.name)} <small style="color:var(--muted)">${esc(m.hq)}</small></div>
        ${m.bases.map((b, i) => `<button class="item-card" data-cb-wbase="${k}|${i}"><div class="item-head"><span class="item-name">${b.role === '제작' ? '■' : '□'} ${esc(b.name)} <small style="color:var(--muted)">${esc(b.country)}</small></span>${evBadge(b.evidence)}</div>
          <div class="item-sub">${ROLE[b.role]} · ${esc(b.text)}</div><div class="item-sub"><b class="cbd-more">공장 상세 보기 ›</b></div></button>`).join('')}`; }).join('')}
      <span class="brief-source">기준일 2026-12-09 · 거점은 회사 공식 자료·공공기관 자료 기준 · 좌표는 도시 단위 근사</span>`;
  }
  function showWorld(keepPick) {
    if (!CB) return;
    if (S.story !== 'coldbox') openStory('coldbox', true);
    S.maker = null; S.world = true; S.selected = null;
    if (!keepPick) { S.wmakers = new Set(['linde_eng']); S.layers.demand = false; S.layers.supply = false; } /* 해외 생산거점: 제조사 기본값 린데 엔지니어링, 국내 레이어 끔 */
    document.querySelectorAll('.brief-tab').forEach((b) => b.classList.remove('active'));
    showBasePhoto(null);
    $('briefPane').innerHTML = cbWorldHtml(); $('storyPanel').scrollTop = 0;
    setWorld(true); drawWorld(); render(); worldFly();
  }
  function cbBaseHtml(i) {
    const m = CB.makers[S.maker]; const b = m.bases[i];
    const info = (CB.baseInfo || {})[S.maker + '|' + b.name];
    const rows = info ? info.rows.map(([k, t, e, u]) => `<tr><th>${esc(k)}</th><td>${e ? esc(t) : '<span class="missing">' + esc(t) + '</span>'}${e ? ` <span class="cbd-src">${evBadge(e)} ${srcA(u, '출처')}</span>` : ''}</td></tr>`).join('') : '';
    const others = m.bases.map((x, j) => j === i ? '' : `<button class="sp-chip" data-cb-base="${j}" style="--mk:${m.color}"><span class="sw" style="background:${m.color}"></span>${esc(x.name)}</button>`).join('');
    return `<div class="brief-actions">${S.world ? '<button class="brief-action" data-world="1">← 해외 생산거점 전체</button>' : `<button class="brief-action" data-cb-maker-back="1">← ${esc(m.short || m.name)} 거점 목록</button>`}<button class="brief-action" data-cb-view="world">생산 거점 전체 보기</button></div>
      <div class="cb-head" style="--mk:${m.color}"><b>${esc(b.name)}</b><small>${esc(m.name)} · ${esc(b.country)} · ${ROLE[b.role]}</small></div>
      <div class="brief-headline">${esc(b.text)} ${evBadge(b.evidence)}</div>
      ${info && info.kpi ? `<div class="brief-kpis cbd-kpis">${info.kpi.map(([v, l]) => `<div class="brief-kpi"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
      ${rows ? `<div class="story-section-title">공장 특성 · 생산 품목 · 생산 능력</div><table class="cbd-table">${rows}</table>` : '<div class="risk-item">상세 공개자료 미등록</div>'}
      ${others ? `<div class="story-section-title">같은 제조사의 다른 거점</div><div class="sp-near">${others}</div>` : ''}
      <span class="brief-source">기준일 2026-12-09 · 회사 공식 자료·공공기관 자료 기준. 연간 콜드박스 생산 대수는 어느 회사도 공개하지 않아 "미확인"입니다. 좌표는 도시 단위 근사.</span>`;
  }
  /* 해외 생산거점 대표 사진 카드 (국내 팹 사진 카드와 같은 자리) */
  function showBasePhoto(key, title) {
    let el = document.getElementById('photoCard');
    const p = key && (window.KR_BASE_PHOTOS || {})[key];
    if (!p) { if (el) el.hidden = true; return; }
    if (!el) {
      el = document.createElement('div'); el.id = 'photoCard'; el.className = 'photo-card';
      map.getContainer().appendChild(el);
      L.DomEvent.disableClickPropagation(el); L.DomEvent.disableScrollPropagation(el);
      el.addEventListener('click', (e) => { if (e.target.closest('.pc-x')) el.hidden = true; });
    }
    el.innerHTML = `<button class="pc-x" type="button" aria-label="사진 닫기">×</button><div class="pc-title">${esc(title)}</div>`
      + `<img src="${p.src}" alt="${esc(title)} ${esc(p.kind)}"/><div class="pc-meta">${evBadge(p.evidence)} ${esc(p.kind)} · <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.credit)}</a></div>`
      + (p.note ? `<div class="pc-note">${esc(p.note)}</div>` : '');
    el.hidden = false;
  }
  function showMakerBase(i, k) {
    if (k) S.maker = k;
    const b = CB.makers[S.maker].bases[i]; if (!b) return;
    showBasePhoto(S.maker + '|' + b.name, CB.makers[S.maker].name + ' · ' + b.name); /* 국내 팹처럼 지도 좌측 상단 */
    $('briefPane').innerHTML = cbBaseHtml(i); $('storyPanel').scrollTop = 0;
    document.querySelectorAll('.cb-base').forEach((el) => el.classList.toggle('on', el.dataset.k === S.maker && +el.dataset.i === i));
    map.flyToBounds(L.latLng(b.lat, b.lng).toBounds(300000), { paddingTopLeft: [60, 90], paddingBottomRight: [560, 60], maxZoom: 6, duration: .8 });
  }
  function clearMaker() { showBasePhoto(null); if (S.world) { S.layers.demand = true; S.layers.supply = true; } /* 해외 생산거점에서 나오면 국내 레이어 다시 켬 */
    S.maker = null; S.world = false; cbLayer.clearLayers(); setWorld(false); }

  function storySupply(st) {
    if (!st.sites) return [];
    const s = new Set();
    st.sites.forEach((id) => linksOf(id).forEach((l) => s.add(l.from)));
    return [...s];
  }
  function pointsHtml(pts) {
    return `<div class="brief-points">${pts.map((p, i) => `<div class="brief-point"><i>${i + 1}</i><div><b>${esc(p[0])}</b> ${evBadge(p[2])}<p>${esc(p[1])}</p></div></div>`).join('')}</div>`;
  }
  function projectCard(x) {
    const ls = linksOf(x.id);
    const sup = ls.length ? [...new Set(ls.map((l) => D.suppliers[l.supplier].short))].join(' · ') : noLinkText(x);
    return `<button class="project-card" data-id="${x.id}"><b>${esc(x.name)}</b><span>${esc(x.process)}</span>
      <span class="project-status">${esc(x.status)} · ${esc(x.timeline)}</span><span>가스 공급: ${esc(sup)} ${evBadge(x.evidence)}</span>${INTEL && INTEL.sites[x.id] ? `<span class="pc-intel">입찰 동향 · ${esc(INTEL.sites[x.id][0])}</span>` : ''}</button>`;
  }
  function semiTab() {
    return Object.entries(D.customers).sort(([a], [b]) => (a === 'skhynix' ? -1 : b === 'skhynix' ? 1 : 0)).map(([k, c]) => `<div class="story-section-title" style="color:${c.color}">● ${esc(c.name)}</div>
      <div class="project-grid">${D.demand.filter((x) => x.customer === k).map(projectCard).join('')}</div>`).join('');
  }
  function matrixTab() {
    const sups = Object.entries(D.suppliers).filter(([, s]) => s.kind !== 'specialty');
    const head = `<tr><th>반도체 수요처</th>${sups.map(([, s]) => `<th style="color:${s.color}">${esc(s.short)}</th>`).join('')}</tr>`;
    const body = Object.entries(D.customers).map(([ck, c]) => {
      const rows = D.demand.filter((x) => x.customer === ck).map((x) => {
        const L0 = linksOf(x.id);
        const cells = sups.map(([sk]) => { const l = L0.find((y) => y.supplier === sk); return l ? `<td class="cell" data-id="${l.id}" title="${esc(l.text)}">${evBadge(l.evidence)}</td>` : '<td class="none">·</td>'; }).join('');
        const tbd = !L0.length ? `<small class="tbd">${noLinkText(x)}</small>` : `<small>${esc(x.status)}</small>`;
        return `<tr><td class="site" data-goto="${x.id}">${esc(siteName(x))}${tbd}</td>${cells}</tr>`;
      }).join('');
      return `<tr class="grp"><td colspan="${sups.length + 1}" style="color:${c.color}">● ${esc(c.name)}</td></tr>${rows}`;
    }).join('');
    const cnt = (e) => D.links.filter((l) => l.evidence === e).length;
    return `<div class="brief-headline">공개자료로 확인한 공급 연계 ${D.links.length}건 — 공식 발표 ${cnt('FACT')} · 보도 ${cnt('REPORTED')} · 확인 필요 ${cnt('VERIFY')}. 빈 칸은 "공급 안 함"이 아니라 "공개자료 없음"입니다.</div>
      <table class="mx">${head}${body}</table><span class="brief-source">셀을 누르면 지도에서 해당 공급 흐름을 보여줍니다.</span>`;
  }
  function storyTabs(key) {
    const st = STORIES[key];
    if (st.cb) return cbTabs();
    if (st.gas) {
      const M = D.market; const R = M.revenue2024.rows.filter((r) => r.value).sort((a, b) => b.value - a.value);
      const top = R[0];
      return {
        '핵심 요약': `<div class="brief-kpis">
            <div class="brief-kpi"><b>${Object.values(D.suppliers).filter((s) => s.kind !== 'specialty').length}</b><span>벌크·온사이트 공급사</span></div>
            <div class="brief-kpi"><b>${D.links.length}</b><span>확인된 공급 흐름</span></div>
            <div class="brief-kpi"><b>${D.links.filter((l) => l.evidence === 'FACT').length}</b><span>회사 공식 발표</span></div>
            <div class="brief-kpi"><b>${(top.value / 10000).toFixed(2)}조</b><span>${esc(top.name)} 2024 매출</span></div></div>
          <div class="brief-headline">국내 산업가스 시장은 2026년 에어리퀴드의 DIG에어가스 인수로 린데 vs 에어리퀴드 양강에 에어프로덕츠·에어퍼스트·SK에어플러스가 반도체 고객별로 경쟁하는 구도. 성장은 삼성·SK하이닉스 신규 팹의 온사이트(BOO) 수주에서 나옵니다.</div>
          ${pointsHtml(M.takeaways.map((t) => [t[0], t[1]]))}
          <span class="brief-source">기준일 ${esc(M.asOf)} · 매출 출처: <a href="${esc(M.revenue2024.source)}" target="_blank" rel="noopener">온라인가스저널</a></span>`,
        '매출 비교': `<div class="story-section-title">국내 주요 산업가스사 매출 (2024, ${esc(M.revenue2024.unit)})</div>${revenueBars(false)}
          <span class="brief-source">기준: ${esc(M.revenue2024.basis)} · 점유율 아님 · 에어리퀴드는 DIG에어가스(7,520, 2026-01 편입) + 에어리퀴드코리아(3,919) 단순 합산 · 에어퍼스트·SK에어플러스는 같은 기준 자료 미등록</span>`,
        '타임라인': `<div class="timeline">${M.timeline.slice().sort((a, b) => b.date.localeCompare(a.date)).map((t) => `<div class="timeline-item"><div class="timeline-year">${esc(t.date)}</div>
          <div class="timeline-body"><b>${esc(t.text)}</b> ${evBadge(t.evidence)}<span><a href="${esc(t.source)}" target="_blank" rel="noopener">원문 보기</a></span></div></div>`).join('')}</div>`,
        '공급 매트릭스': matrixTab(),
        '반도체 투자': `<div class="brief-headline">신규·증설 사이트 ${planned().length}곳 중 ${noSupSites().length}곳은 가스 공급사가 아직 공개되지 않음 → 차기 대형 온사이트 수주 후보.</div>${semiTab()}`
      };
    }
    const sites = (st.sites || D.demand.map((x) => x.id)).map((id) => byId[id]);
    const ls = D.links.filter((l) => sites.some((x) => x.id === l.to));
    const sup = st.sites ? storySupply(st) : D.supply.map((x) => x.id);
    const noSup = sites.filter((x) => !linksOf(x.id).length);
    const srcs = [...new Set([...sites.map((x) => x.source), ...ls.map((l) => l.source)].filter(Boolean))];
    const idx = SLIDES.findIndex((s) => s.story === key);
    const tabs = {
      '핵심 요약': `<div class="brief-kpis">
          <div class="brief-kpi"><b>${sites.length}</b><span>반도체 수요처</span></div>
          <div class="brief-kpi"><b>${sup.length}</b><span>연계 공급 거점</span></div>
          <div class="brief-kpi"><b>${ls.filter((l) => l.evidence === 'FACT').length}/${ls.length}</b><span>공식 확인 흐름</span></div>
          <div class="brief-kpi"><b>${noSup.length}</b><span>공급사 공개자료 없음</span></div></div>
        <div class="brief-headline">${esc(st.headline())}</div>${pointsHtml(st.points())}
        <div class="brief-actions"><button class="brief-action" data-fit="1">지도에서 다시 보기</button>${idx >= 0 ? `<button class="brief-action" data-pres-at="${idx}">▶ 보고 모드로 보기</button>` : ''}</div>`,
      '프로젝트': `<div class="project-grid">${sites.map(projectCard).join('')}</div>`,
      '공급 구도': ls.length ? `<div style="display:grid;gap:7px">${ls.map((l) => `<button class="item-card" data-id="${l.id}">
          <div class="item-head"><span class="item-name"><span style="color:${supColor(l.supplier)}">${esc(D.suppliers[l.supplier].short)}</span> → ${esc(siteName(byId[l.to]))}</span>${evBadge(l.evidence)}</div>
          <div class="item-sub">${esc(byId[l.from].name)} · ${esc(l.gases)} · ${esc(l.mode)}</div><div class="item-sub">${esc(l.text)}</div></button>`).join('')}</div>`
        : '<div class="risk-item">이 권역은 공개자료로 확인된 공급 흐름이 없습니다.</div>',
      '일정': `<div class="timeline">${sites.map((x) => `<div class="timeline-item"><div class="timeline-year">${esc(STATUS[x.status_key])}</div>
          <div class="timeline-body"><b>${esc(x.name)}</b> ${evBadge(x.evidence)}<span>${esc(x.timeline)}</span></div></div>`).join('')}</div>`,
      '검토 포인트': `${noSup.map((x) => `<div class="risk-item"><b>${esc(x.name)}</b> — ${noLinkText(x)}. 가스 공급 계약 공개 여부를 추적해야 합니다.</div>`).join('')}
        ${ls.filter((l) => l.evidence !== 'FACT').map((l) => `<div class="risk-item"><b>${esc(D.suppliers[l.supplier].short)} → ${esc(siteName(byId[l.to]))}</b> — ${EV_LABEL[l.evidence]} 단계. 회사 공식 확인 필요.</div>`).join('')}
        ${!noSup.length && !ls.some((l) => l.evidence !== 'FACT') ? '<div class="risk-item">이 권역의 공개 연계는 모두 회사 공식 발표로 확인되었습니다.</div>' : ''}
        <div class="story-section-title">출처</div>${srcs.map((u) => `<span class="brief-source">${srcLink(u)}</span>`).join('')}`
    };
    if (key === 'pyeongtaek' && INTEL && INTEL.pyeongtaek) tabs['사내 자료 (2023)'] = ptIntelTab();
    return tabs;
  }
  /* 평택 사내 자료 탭 (INTERNAL, 2023년 무렵) */
  function ptIntelTab() {
    const P = INTEL.pyeongtaek; const ul = (a) => `<ul class="pt-ul">${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
    return `<div class="sp-box sp-intel" style="margin-top:0"><div class="sp-box-t">2023년 무렵 사내 자료 ${evBadge('INTERNAL')}</div>
        <div style="font-size:12.5px">공개자료(FACT)와 다른 부분이 있어 지도 연계선에는 반영하지 않고 이 탭에만 따로 둡니다.</div></div>
      <div class="story-section-title">공개자료와 다른 점</div>${ul(P.diffs)}
      <div class="story-section-title">팹별 공급사 점유율</div>
      <table class="mx pt-table"><tr><th>Fab</th><th>공급사 · 점유율</th></tr>${P.share.map(([a, c]) => `<tr><td>${esc(a)}</td><td>${esc(c)}</td></tr>`).join('')}</table>${ul(P.shareNotes)}
      <div class="story-section-title">평택 가스 단지 공급 물량 (추정)</div>
      <table class="mx pt-table"><tr><th>구분</th>${P.volumeCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${P.volume.map((r) => `<tr><td>${esc(r[0])}</td>${r.slice(1).map((v) => `<td class="r">${esc(v)}</td>`).join('')}</tr>`).join('')}</table>${ul(P.volumeNotes)}
      <div class="story-section-title">평택 가스 단지 (신규 부지)</div>${ul(P.zone.facts)}<div class="brief-source">위치: ${esc(P.zone.coord_basis)}</div>
      <div class="story-section-title">P3·P4 공정 일정</div>
      <table class="mx pt-table"><tr><th>Fab</th><th>Phase</th><th>제품</th><th>CAPA</th><th>마감착수</th><th>FFU T/O</th><th>Wafer Start</th></tr>${P.schedule.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table>${ul(P.scheduleNotes)}
      <span class="brief-source">${esc(P.source)}</span>`;
  }
  let curTabs = null;
  function showTab(name) {
    document.querySelectorAll('.brief-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
    $('briefPane').innerHTML = curTabs[name];
  }
  function storyBounds(st) {
    const ids = st.sites ? [...st.sites, ...storySupply(st)] : null;
    if (!ids) return null;
    return L.latLngBounds(ids.map((id) => [byId[id].lat, byId[id].lng]));
  }
  /* 좁은 화면에서 패딩이 지도 폭을 넘으면 NaN 좌표가 되므로 지도 크기의 일부로 제한 */
  function fitPad(tl, br) {
    const z = map.getSize();
    const cap = (p) => [Math.min(p[0], Math.floor(z.x * 0.35)), Math.min(p[1], Math.floor(z.y * 0.3))];
    return { paddingTopLeft: cap(tl), paddingBottomRight: cap(br) };
  }
  function fitStory() {
    const st = STORIES[S.story]; if (!st) return;
    if (st.cb && S.world) { worldFly(); return; }
    if (st.cb && S.maker) { cbFly(); return; }
    if (st.cb) { /* 제조사 미선택: 콜드박스 정보가 있는 반도체 현장 전체 */
      const ids = [...withLinks(Object.keys(CB.sites))].filter((id) => byId[id] && byId[id].kind === 'demand');
      map.flyToBounds(L.latLngBounds(ids.map((id) => [byId[id].lat, byId[id].lng])), { ...fitPad([80, 110], [560, 70]), maxZoom: 10, duration: .8 });
      return;
    }
    const b = storyBounds(st); const r = D.regions[st.region];
    if (b && st.sites.length <= 5) map.flyToBounds(b, { ...fitPad([250, 110], [540, 90]), maxZoom: r.zoom, duration: .8 });
    else if (S.story === 'overview') { /* 전국 개요: 남한 전체를 가운데에, 이름표·사진은 좌우로 */
      const pr = storyPanel.classList.contains('hidden') ? 0 : 450;
      map.flyToBounds([[34.45, 126.1], [38.3, 129.5]], { ...fitPad([30, 60], [pr, 30]), duration: .8 }); /* 남한을 패널 왼쪽 빈 공간 가운데에 */
    }
    else if (false && S.story === 'overview' && byId.S3) { /* 전국 개요: 삼성 평택캠퍼스를 브리핑 패널 왼쪽 화면 가운데에 */
      const z = 10, pad = storyPanel.classList.contains('hidden') ? 0 : 270;
      map.flyTo(map.unproject(map.project([byId.S3.lat, byId.S3.lng], z).add([pad, 0]), z), z, { duration: .8 });
    }
    else if (st.region === 'all') map.flyToBounds(allBounds(), { ...fitPad([40, 80], [540, 40]), duration: .8 });
    else map.flyTo(r.center, r.zoom, { duration: .8 });
  }
  function openStory(key, keepMaker) {
    const st = STORIES[key];
    if ((S.maker || S.world) && !keepMaker) clearMaker();
    S.story = key; S.selected = null; map.closePopup();
    if (key === 'overview') { S.suppliers.clear(); S.customer = 'skhynix'; S.ovCust = true; } /* 전국 개요: 모든 공급사 · 고객 SK하이닉스 고정 */
    else if (S.ovCust) { S.customer = 'all'; S.ovCust = false; }
    curTabs = storyTabs(key);
    const names = Object.keys(curTabs);
    $('storyPanel').innerHTML = `<div class="story-head"><div><div class="story-eyebrow">${esc(st.eyebrow)} · 기준일 ${esc(D.meta.asOf)}</div>
        <div class="story-title">${esc(st.title)}</div><div class="story-subtitle">${esc(st.sub)}</div></div>
        <button class="story-close" data-close-story="1" aria-label="닫기">×</button></div>
      <div class="brief-tabs">${names.map((n) => `<button class="brief-tab" data-tab="${n}">${n}</button>`).join('')}</div><div id="briefPane"></div>`;
    $('storyPanel').classList.remove('hidden'); $('storyPanel').scrollTop = 0;
    showTab(names[0]);
    fitStory();
    render();
  }
  function closeStory(silent) {
    const hadMaker = !!S.maker || !!S.world;
    if (hadMaker) clearMaker();
    if (S.ovCust) { S.customer = 'all'; S.ovCust = false; }
    S.story = null; $('storyPanel').classList.add('hidden'); storyLayer.clearLayers(); storyRects = [];
    if (hadMaker && !silent) map.flyToBounds(allBounds(), { duration: .8 });
    if (!silent) render();
  }
  function toggleStory(key) { if (S.story === key) closeStory(); else openStory(key); }

  /* 지도 위 프로젝트 카드: 사이트에서 점선으로 연결 */
  function drawStoryCards() {
    storyLayer.clearLayers(); storyRects = [];
    const st = S.story && STORIES[S.story];
    if (!st || !st.sites || st.sites.length > 4 || !S.cards || S.pres) { placeLabels(); return; }
    /* 카드는 사이트들 왼쪽에 한 줄로 세우고, 위아래로 겹치지 않게 쌓는다 */
    const CW = 214, CH = 50, GAP = 10;
    const items = st.sites.map((id) => ({ id, x: byId[id], p: map.latLngToContainerPoint(markers[id] ? markers[id].getLatLng() : [byId[id].lat, byId[id].lng]) }))
      .sort((a, b) => a.p.y - b.p.y);
    const minX = Math.min(...items.map((it) => it.p.x - 40));
    const left = Math.max(12, minX - 60 - CW);
    let bottom = -Infinity;
    items.forEach((it) => { it.top = Math.max(it.p.y - CH / 2 - 14, bottom + GAP); bottom = it.top + CH; });
    const over = bottom - (map.getSize().y - 30);
    if (over > 0) items.forEach((it) => { it.top -= over; });
    items.forEach((it) => {
      const { id, x, p } = it;
      const rect = { x: left, y: it.top, w: CW, h: CH }; storyRects.push(rect);
      const end = map.containerPointToLatLng(L.point(left + CW, it.top + CH / 2));
      L.polyline([map.containerPointToLatLng(L.point(p.x, p.y - 15 * ciScale)), end], { renderer: storyRenderer, className: 'story-overlay-line', interactive: false }).addTo(storyLayer);
      L.circleMarker(end, { renderer: storyRenderer, className: 'story-anchor', radius: 3.5, interactive: false }).addTo(storyLayer);
      const ls = linksOf(id);
      const sup = ls.length ? [...new Set(ls.map((l) => D.suppliers[l.supplier].short))].join(' · ') : noLinkText(x);
      L.marker(map.containerPointToLatLng(L.point(left, it.top)), { pane: 'storyCard', icon: L.divIcon({ className: 'map-story-wrap', iconSize: [0, 0], iconAnchor: [0, 0],
        html: `<div class="map-story-card" data-goto="${id}" title="${esc(x.name)} · ${esc(x.timeline)}"><b>${esc(x.name)}</b><span>${esc(x.status)} · 가스 공급: ${esc(sup)}</span></div>` }) })
        .on('click', () => select(id)).addTo(storyLayer);
    });
    placeLabels();
  }

  function buildStoryBar() {
    /* 콜드박스는 좁은 화면에서도 보이게 '전국 개요' 바로 뒤에 둔다 */
    const order = Object.keys(STORIES).sort((a, b) => (a === 'overview' ? -2 : a === 'coldbox' ? -1 : 0) - (b === 'overview' ? -2 : b === 'coldbox' ? -1 : 0));
    $('storyBar').innerHTML = order.map((k) => [k, STORIES[k]]).map(([k, s]) => `<button class="story-btn ${s.gas ? 'gas-market' : ''}${s.cb ? ' coldbox' : ''}" data-story="${k}">${esc(s.label)}</button>`).join('') +
      '<button class="project-callout-toggle" id="cardToggle" aria-pressed="true">프로젝트 카드 ON</button>';
    $('storyBar').querySelector('.story-btn.coldbox')?.insertAdjacentHTML('afterend', '<button class="story-btn world-btn" data-world="1">해외 생산거점</button>');
    $('cardToggle').addEventListener('click', (e) => { e.stopPropagation(); S.cards = !S.cards; drawStoryCards(); renderChipsState(); });
  }

  /* ── 경영진 보고 모드 ── */
  const AC = { samsung: D.customers.samsung.color, skhynix: '#ff6b6b' };
  const siteCard = (id) => {
    const x = byId[id]; const ls = linksOf(id);
    return { v: ls.length || '–', u: ls.length ? '공급사' : noLinkText(x), t: siteName(x), m: `${x.status} · ${x.timeline}`,
      ac: x.customer === 'samsung' ? '#5b9dff' : AC.skhynix, site: id };
  };
  const SLIDES = [
    { story: 'overview', kicker: '전국 개요', region: 'all', focus: () => null,
      cards: () => [
        { v: D.demand.length, u: '곳', t: '반도체 수요처', m: `삼성 ${D.demand.filter((x) => x.customer === 'samsung').length} · SK하이닉스 ${D.demand.filter((x) => x.customer === 'skhynix').length}`, ac: '#5b9dff' },
        { v: D.supply.length, u: '곳', t: '가스 공급 거점', m: `공급사 ${Object.keys(D.suppliers).length}곳`, ac: '#22d3b5' },
        { v: D.links.length, u: '건', t: '확인된 공급 흐름', m: '공개자료 기준', ac: '#45c8e8' },
        { v: D.links.filter((l) => l.evidence === 'FACT').length, u: '건', t: '회사 공식 발표', m: '나머지는 보도·확인 필요', ac: '#3fd6a4' },
        { v: noSupSites().length, u: '곳', t: '공급사 미발표 신규 팹', m: '차기 수주 후보', ac: '#ff963f' }] },
    { story: 'capital', kicker: '권역 · 수도권 벨트', region: 'capital', focus: () => null,
      cards: () => ['pyeongtaek', 'giheung', 'icheon', 'cheongju', 'yongin'].map((k) => {
        const st = STORIES[k]; const ls = D.links.filter((l) => st.sites.includes(l.to));
        return { v: st.sites.length, u: '사이트', t: st.label, m: `공급 흐름 ${ls.length}건`, ac: '#45c8e8', slide: SLIDES.findIndex((s) => s.story === k) };
      }) },
    { story: 'pyeongtaek', kicker: '삼성전자 · 평택' },
    { story: 'giheung', kicker: '삼성전자 · 기흥·화성' },
    { story: 'cheongju', kicker: 'SK하이닉스 · 청주' },
    { story: 'icheon', kicker: 'SK하이닉스 · 이천' },
    { story: 'yongin', kicker: '용인 클러스터' },
    { kicker: '가스 시장 재편', h: '에어리퀴드 + DIG 인수로 린데와 양강 구도', region: 'all',
      sub: '2024 매출 기준(억원, 점유율 아님). 반도체 고객별로 공급사가 나뉘는 구조.',
      bullets: () => D.market.takeaways.slice(0, 3).map((t) => `<b>${esc(t[0])}</b> — ${esc(t[1])}`),
      focus: () => new Set(D.supply.filter((x) => x.supplier === 'airliquide' || x.supplier === 'linde').map((x) => x.id)),
      cards: () => D.market.revenue2024.rows.map((r) => ({ v: r.value ? (r.value / 10000).toFixed(2) : '–', u: r.value ? '조원' : '자료 미등록', t: r.name,
        m: '2024 매출', ac: supColor(r.key), sup: r.key })) },
    { kicker: '검토 포인트', h: '공개자료로 본 다음 확인 사항', region: 'all',
      sub: '공급사가 공개되지 않은 신규 팹과, 공식 확인이 안 된 공급 흐름.',
      bullets: () => [`공급사 미발표 신규 사이트 ${noSupSites().length}곳 — 차기 대형 온사이트 수주 후보`,
        `보도·확인 필요 단계 공급 흐름 ${D.links.filter((l) => l.evidence !== 'FACT').length}건 → 내부 자료로 확정 필요`,
        'CAPA·계약 규모는 대부분 미공개 → 경쟁력 비교 전 데이터 확보 우선'],
      focus: () => new Set(noSupSites().map((x) => x.id)),
      cards: () => noSupSites().map((x) => siteCard(x.id)) }
  ];
  SLIDES.forEach((s) => {
    if (!s.story) return;
    const st = STORIES[s.story];
    s.h = s.h || st.headline(); s.region = s.region || st.region; s.sub = s.sub || st.sub;
    s.bullets = s.bullets || (() => st.points().map((p) => `<b>${esc(p[0])}</b> — ${esc(p[1])}${evBadge(p[2])}`));
    if (!s.focus) s.focus = () => withLinks(st.sites);
    if (!s.cards) s.cards = () => st.sites.map(siteCard);
    if (typeof s.h === 'function') s.h = s.h();
  });
  SLIDES[0].h = STORIES.overview.headline();

  const REGION_TAGS = ['pyeongtaek', 'giheung', 'icheon', 'cheongju', 'yongin'].map((k) => {
    const r = D.regions[k];
    return L.marker(r.center, { interactive: false, keyboard: false, zIndexOffset: 2000,
      icon: L.divIcon({ className: 'pres-region-wrap', iconSize: [0, 0], html: `<div class="pres-region-tag">${esc(STORIES[k].label)}</div>` }) });
  });

  let pi = 0;
  function presFly(s) {
    const r = D.regions[s.region];
    const f = s.focus && s.focus();
    const H = window.innerHeight;
    const pad = { paddingTopLeft: [60, Math.round(H * .36)], paddingBottomRight: [60, Math.round(H * .26)] };
    if (f && f.size) {
      const pts = [...f].filter((id) => byId[id] && byId[id].kind !== 'link').map((id) => [byId[id].lat, byId[id].lng]);
      map.flyToBounds(L.latLngBounds(pts), Object.assign({ maxZoom: Math.min(r.zoom, 13.5), duration: .9 }, pad));
    } else if (s.region === 'all') map.flyToBounds(allBounds(), Object.assign({ duration: .9 }, pad));
    else map.flyTo(r.center, r.zoom - .5, { duration: .9 });
  }
  function showSlide(i) {
    pi = (i + SLIDES.length) % SLIDES.length;
    const s = SLIDES[pi];
    S.selected = null; map.closePopup();
    S.focus = s.focus ? s.focus() : null;
    $('presHead').innerHTML = `<div class="pres-kicker">${String(pi + 1).padStart(2, '0')} · ${esc(s.kicker)}</div><h2 class="pres-h">${esc(s.h)}</h2>
      <div class="pres-sub">${esc(s.sub || '')}</div><ul class="pres-bul">${s.bullets().map((b) => `<li>${b}</li>`).join('')}</ul>`;
    $('presPos').textContent = `${pi + 1} / ${SLIDES.length}`;
    $('presDots').innerHTML = SLIDES.map((_, j) => `<span class="pres-dot ${j === pi ? 'on' : ''}" data-slide="${j}" title="${esc(SLIDES[j].kicker)}"></span>`).join('');
    renderRail(s);
    const showTags = s.region === 'all' || s.region === 'capital';
    REGION_TAGS.forEach((m) => { if (showTags) m.addTo(regionTagLayer); else regionTagLayer.removeLayer(m); });
    presFly(s);
    render();
  }
  let railCards = [];
  function renderRail(s) {
    railCards = s.cards ? s.cards() : [];
    const rail = $('presRail');
    rail.className = 'pres-rail' + (railCards.length ? '' : ' hidden');
    rail.innerHTML = railCards.map((c, j) => `<button class="pres-card" style="--ac:${c.ac}" data-card="${j}">
      <div class="pres-card-top"><b>${esc(c.v)}</b><span>${esc(c.u)}</span></div><div class="pres-card-t">${esc(c.t)}</div><div class="pres-card-m">${esc(c.m)}</div></button>`).join('');
  }
  function cardDetail(c) {
    const rail = $('presRail');
    let rows = [];
    if (c.site) {
      const x = byId[c.site]; const ls = linksOf(c.site);
      rows = [['고객', D.customers[x.customer].name], ['위치', x.locality], ['공정', x.process], ['주요 가스', x.gases], ['일정', x.timeline],
        ['공급 연계', ls.length ? ls.map((l) => `${D.suppliers[l.supplier].short} (${l.gases} · ${EV_SHORT[l.evidence]})`).join(' / ') : noLinkText(x)], ['근거', `${EV_LABEL[x.evidence]} · ${x.coord_basis}`]];
      S.focus = withLinks([c.site]);
      map.flyToBounds(L.latLngBounds([...S.focus].filter((id) => byId[id].kind !== 'link').map((id) => [byId[id].lat, byId[id].lng])),
        { paddingTopLeft: [60, Math.round(window.innerHeight * .36)], paddingBottomRight: [60, Math.round(window.innerHeight * .34)], maxZoom: 13.5, duration: .8 });
    } else if (c.sup) {
      const s = D.suppliers[c.sup]; const sites = D.supply.filter((x) => x.supplier === c.sup); const ls = D.links.filter((l) => l.supplier === c.sup);
      rows = [['공급사', s.name], ['모회사', s.parent], ['공급 거점', sites.length ? sites.map((x) => siteName(x)).join(' / ') : '지도 표시 거점 없음'],
        ['공급처', ls.length ? ls.map((l) => `${siteName(byId[l.to])} (${EV_SHORT[l.evidence]})`).join(' / ') : '공개자료 없음'], ['2024 매출', c.v === '–' ? '자료 미등록' : `${c.v}조원`]];
      S.focus = new Set([...sites.map((x) => x.id), ...ls.map((l) => l.id), ...ls.map((l) => l.to)]);
      if (S.focus.size) map.flyToBounds(L.latLngBounds([...S.focus].filter((id) => byId[id].kind !== 'link').map((id) => [byId[id].lat, byId[id].lng])),
        { paddingTopLeft: [60, Math.round(window.innerHeight * .36)], paddingBottomRight: [60, Math.round(window.innerHeight * .34)], maxZoom: 12, duration: .8 });
    } else return;
    rail.className = 'pres-rail pres-detail';
    rail.innerHTML = `<button class="pres-back" data-pres-back="1">← 카드로 돌아가기</button><div class="pres-card-t" style="font-size:clamp(13px,1.7vh,18px);margin:0 0 4px">${esc(c.t)}</div>` +
      rows.map(([k, v]) => `<div class="pres-blk"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
    render();
  }
  $('presRail').addEventListener('click', (e) => {
    if (e.target.closest('[data-pres-back]')) { showSlide(pi); return; }
    const b = e.target.closest('[data-card]'); if (!b) return;
    const c = railCards[+b.dataset.card];
    if (c.slide != null && c.slide >= 0) showSlide(c.slide); else cardDetail(c);
  });
  $('presLegend').innerHTML = `<div class="pml-t">범례</div>
    <div class="pml-r"><span class="pml-d" style="--c:#5b9dff"></span>삼성전자 팹 <span class="pml-d" style="--c:#ff6b6b;margin-left:8px"></span>SK하이닉스 팹</div>
    <div class="pml-r"><span class="flow-legend-line" style="border-color:#12a37a"></span>공식 발표 <span class="flow-legend-line" style="border-color:#4a90dd;border-top-style:dashed;margin-left:8px"></span>보도 <span class="flow-legend-line" style="border-color:#8a99ab;border-top-style:dotted;margin-left:8px"></span>확인 필요</div>`;

  function presSizing() {
    const h = window.innerHeight;
    document.body.classList.toggle('pres-compact', S.pres && h < 860);
    document.body.classList.toggle('pres-ultra', S.pres && h < 700);
  }
  function enterPres(at) {
    closeStory(true); S.selected = null; S.pres = true;
    document.body.classList.add('pres-mode'); $('pres').classList.remove('hidden'); regionTagLayer.addTo(map); presSizing();
    $('presFlow').classList.toggle('on', S.flow); $('presLabel').classList.toggle('on', S.presLabels);
    setTimeout(() => { map.invalidateSize(); showSlide(typeof at === 'number' ? at : 0); }, 60);
  }
  function exitPres() {
    S.pres = false; S.focus = null;
    document.body.classList.remove('pres-mode', 'pres-compact', 'pres-ultra'); $('pres').classList.add('hidden'); map.removeLayer(regionTagLayer);
    setTimeout(() => { map.invalidateSize(); map.flyToBounds(allBounds(), { duration: .6 }); render(); }, 60);
  }
  $('presBtn').addEventListener('click', () => enterPres(0));
  $('presClose').addEventListener('click', exitPres);
  $('presPrev').addEventListener('click', () => showSlide(pi - 1));
  $('presNext').addEventListener('click', () => showSlide(pi + 1));
  $('presDots').addEventListener('click', (e) => { const j = e.target.dataset.slide; if (j != null) showSlide(+j); });
  $('presFlow').addEventListener('click', () => { S.flow = !S.flow; $('presFlow').classList.toggle('on', S.flow); render(); });
  $('presLabel').addEventListener('click', () => { S.presLabels = !S.presLabels; $('presLabel').classList.toggle('on', S.presLabels); render(); });
  window.addEventListener('resize', presSizing);
  document.addEventListener('keydown', (e) => {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (S.pres) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); showSlide(pi + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); showSlide(pi - 1); }
      else if (e.key === 'Escape') exitPres();
    } else if (e.key === 'Escape') { if (S.selected) select(null); else if (S.story) closeStory(); }
  });

  /* ── 초기화 ── */
  const allBounds = () => L.latLngBounds([...D.demand, ...D.supply].map((x) => [x.lat, x.lng])).pad(0.08);
  try { const t = localStorage.getItem('krgas-theme'); if (t === 'dark' || t === 'light') document.body.dataset.theme = t; } catch (_) { /* 저장 불가 환경 */ }
  $('asOf').textContent = D.meta.asOf; $('ver').textContent = `${D.meta.version} · 기준 ${D.meta.asOf}`; $('scopeText').textContent = D.meta.scope;
  buildChips(); buildStoryBar();
  map.on('zoomend', () => { updateZoomClass(); render(); });
  /* 이동이 끝날 때마다 화면 기준으로 레이블·카드 자리를 다시 잡는다 */
  map.on('moveend', () => { if (S.story) drawStoryCards(); else placeLabels(); drawOverviewCallouts(); });
  updateZoomClass();
  render();
  openStory('overview'); /* 첫 화면: 전국 개요 */
  /* 보고 화면(report.js)에서 지도를 다루기 위한 연결 */
  window.KRMAP = {
    resize: () => { map.invalidateSize(); render(); },
    show: (id) => { if (byId[id]) select(id); },
    maker: (k, world) => { showMaker(k); if (world) setTimeout(() => cbFly(true), 60); },
    world: () => showWorld()
  };
})();