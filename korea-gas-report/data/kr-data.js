/* 한국 반도체 × 산업용가스 연계맵 — 데이터 파일
 * 기준일: 2026-12-08 (공개자료 리서치)
 * 근거 등급(evidence):
 *   FACT     = 회사 공식 발표·보도자료·공시
 *   REPORTED = 언론 보도(회사 공식 확인 없음)
 *   VERIFY   = 정황·추정, 추가 확인 필요
 * 좌표는 캠퍼스·산단·도시 단위 근사치(coord_basis 참고). 측량 위치 아님.
 * 수치가 공개되지 않은 항목은 지어내지 않고 null / '자료 미등록'으로 둔다.
 */
window.KR_DATA = {
  meta: {
    title: '한국 반도체 × 산업용가스 연계맵',
    version: 'v0.1',
    asOf: '2026-12-08',
    scope: '반도체(삼성전자·SK하이닉스) 수요처와 산업용가스 공급사의 공급 연계. 디스플레이·철강·석화 등 다른 산업은 다음 단계에서 검토.'
  },

  customers: {
    samsung: { name: '삼성전자', color: '#1f5fbf' },
    skhynix: { name: 'SK하이닉스', color: '#e54848' }
  },

  suppliers: {
    linde:      { name: '린데코리아', short: '린데', color: '#0a6ebd', parent: '린데 (본사)' },
    airproducts:{ name: '에어프로덕츠코리아', short: '에어프로덕츠', color: '#00857c', parent: '에어프로덕츠 (본사)' },
    airliquide: { name: '에어리퀴드코리아 (+DIG에어가스)', short: '에어리퀴드', color: '#3550a8', parent: '에어리퀴드 (본사)' },
    airfirst:   { name: '에어퍼스트', short: '에어퍼스트', color: '#7a4dd8', parent: 'IMM PE (舊 린데코리아 분할사업)' },
    skairplus:  { name: 'SK에어플러스', short: 'SK에어플러스', color: '#e8790c', parent: 'SK에코플랜트 100% (2025 1.3조 제3자배정 유상증자 보도 — 현 지분구조 확인 필요)' }
  },

  /* ── 반도체 수요처 ───────────────────────────── */
  demand: [
    { id: 'S1', customer: 'samsung', name: '삼성전자 기흥캠퍼스', region: '수도권', locality: '경기 용인시 기흥구',
      lat: 37.2300, lng: 127.0850, coord_basis: '캠퍼스 근사 (지도 표기 기준)',
      process: '메모리·파운드리·R&D (NRD-K)', status: '운영', status_key: 'operating',
      gases: 'UHP N₂, O₂, Ar, H₂, 특수가스', timeline: '운영 중 · 파운드리 중심 재편 보도',
      evidence: 'FACT', source: 'https://news.samsung.com/kr/삼성-미래-성장-위해-2655조원-투자',
      notes: '기흥은 파운드리 비중 확대 방향 보도(dealsite).' },
    { id: 'S2', customer: 'samsung', name: '삼성전자 화성캠퍼스', region: '수도권', locality: '경기 화성시',
      lat: 37.2085, lng: 127.0560, coord_basis: '캠퍼스 근사',
      process: '메모리·파운드리 (EUV 라인 포함)', status: '운영', status_key: 'operating',
      gases: 'UHP N₂, O₂, Ar, H₂, 특수가스', timeline: '운영 중',
      evidence: 'FACT', source: 'https://news.samsung.com/kr/삼성-미래-성장-위해-2655조원-투자', notes: '' },
    { id: 'S3', customer: 'samsung', name: '삼성전자 평택캠퍼스 (P1~P4)', region: '수도권', locality: '경기 평택시 고덕',
      lat: 37.0385, lng: 127.0630, coord_basis: '캠퍼스 근사',
      process: '메모리·파운드리 대형 팹', status: '운영', status_key: 'operating',
      gases: 'UHP N₂, O₂, Ar, H₂, He, 특수가스', timeline: '운영 중 · 국내 최대 단일 반도체 가스 수요처',
      evidence: 'FACT', source: 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea',
      notes: '린데: "평택은 린데의 전자 고객 단일 사이트 중 세계 최대" (린데코리아 대표 언급, 보도).' },
    { id: 'S4', customer: 'samsung', name: '삼성전자 평택 P5 (차세대 팹)', region: '수도권', locality: '경기 평택시 고덕',
      lat: 37.0440, lng: 127.0560, coord_basis: '캠퍼스 내 근사 (P1~P4와 구분 표시)',
      process: '차세대 메모리 팹', status: '건설중', status_key: 'construction',
      gases: 'N₂, O₂, Ar, H₂ (+He 보도)', timeline: '가스 공급 2028~2030 단계 가동 (에어프로덕츠 발표)',
      evidence: 'FACT', source: 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-next-generation-semiconductor-fab-in-south-korea-302757497.html',
      notes: '에어프로덕츠 발표의 "차세대 팹"을 P5로 연결한 것은 보도 기반(P5 명칭은 회사 미공개). [사내 보고서 2026 2Q] Fab1(2026-04 착공, 2028 하반기 가동): Structure1 린데·Structure2 에어프로덕츠 / Fab2(2026-07 착공, 2029-05 목표): Structure1 에어프로덕츠·Structure2 미정 (INTERNAL).' },
    { id: 'S5', customer: 'samsung', name: '삼성전자 온양캠퍼스', region: '충청', locality: '충남 아산시',
      lat: 36.7740, lng: 127.0420, coord_basis: '캠퍼스 근사',
      process: '패키징·테스트 (HBM 후공정)', status: '운영', status_key: 'operating',
      gases: 'N₂, CDA, 공정가스', timeline: '천안·온양 56조원 HBM 팹 구축 계획 (2026-06 발표)',
      evidence: 'REPORTED', source: 'https://mobile.newsis.com/view/NISX20260629_0003688233', notes: '' },
    { id: 'S6', customer: 'samsung', name: '삼성전자 천안캠퍼스', region: '충청', locality: '충남 천안시',
      lat: 36.8380, lng: 127.1300, coord_basis: '캠퍼스 근사',
      process: '패키징 (HBM)', status: '운영', status_key: 'operating',
      gases: 'N₂, CDA, 공정가스', timeline: '천안·온양 56조원 HBM 팹 구축 계획',
      evidence: 'REPORTED', source: 'https://mobile.newsis.com/view/NISX20260629_0003688233', notes: '' },
    { id: 'S7', customer: 'samsung', name: '용인 국가산단 (삼성 시스템반도체)', region: '수도권', locality: '경기 용인시 처인구 이동·남사',
      lat: 37.1400, lng: 127.2050, coord_basis: '산단 중심 근사',
      process: '신규 반도체 팹 클러스터', status: '계획·승인', status_key: 'planned',
      gases: '대형 ASU·H₂·특수가스 신규 수요 예상', timeline: '1기 팹 2029 조기 가동 목표 · 부지 착공 지연 보도(2026-11)',
      evidence: 'REPORTED', source: 'https://www.ceoscoredaily.com/page/view/2026071316364968459',
      notes: '가스 공급사 미발표. 착공 지연: fnnews 2026-11-03.' },

    { id: 'H1', customer: 'skhynix', name: 'SK하이닉스 이천캠퍼스 (M14·M16)', region: '수도권', locality: '경기 이천시 부발읍',
      lat: 37.2440, lng: 127.4920, coord_basis: '캠퍼스 근사',
      process: 'D램 (M16: 2021년 준공, EUV)', status: '운영', status_key: 'operating',
      gases: 'UHP N₂, O₂, Ar, H₂, 특수가스', timeline: '운영 중',
      evidence: 'FACT', source: 'https://news.skhynix.co.kr/?p=7504', notes: '' },
    { id: 'H2', customer: 'skhynix', name: 'SK하이닉스 청주캠퍼스 (M11·M12·M15)', region: '충청', locality: '충북 청주시 흥덕구',
      lat: 36.6640, lng: 127.4250, coord_basis: '캠퍼스 근사',
      process: '낸드·D램', status: '운영', status_key: 'operating',
      gases: 'UHP N₂, O₂, Ar, H₂, 특수가스', timeline: '운영 중 (M15 2018 준공)',
      evidence: 'FACT', source: 'https://news.skhynix.co.kr/m15x/', notes: '' },
    { id: 'H3', customer: 'skhynix', name: 'SK하이닉스 청주 M15X', region: '충청', locality: '충북 청주시 흥덕구',
      lat: 36.6585, lng: 127.4160, coord_basis: '캠퍼스 내 근사',
      process: 'D램 (HBM용)', status: '램프업', status_key: 'construction',
      gases: 'UHP N₂, O₂, Ar, H₂, 특수가스', timeline: '2025-10 클린룸 오픈 → 장비 순차 반입',
      evidence: 'FACT', source: 'https://news.skhynix.co.kr/m15x/', notes: '' },
    { id: 'H4', customer: 'skhynix', name: 'SK하이닉스 청주 P&T7', region: '충청', locality: '충북 청주 테크노폴리스',
      lat: 36.6480, lng: 127.3970, coord_basis: '산단 근사',
      process: 'HBM 첨단 패키징·테스트 (19조원)', status: '건설중', status_key: 'construction',
      gases: 'UHP N₂, UHP CDA', timeline: '2026-04 착공 · WT 라인 2027-10, WLP 2028-02',
      evidence: 'FACT', source: 'https://www.koreatimes.co.kr/business/tech-science/20260113/sk-hynix-confirms-13-bil-packaging-fab-construction-in-cheongju',
      notes: '가스: 에어리퀴드 질소 설비 2027년 말 가동 목표.' },
    { id: 'H5', customer: 'skhynix', name: 'SK하이닉스 용인 반도체 클러스터 1기 팹', region: '수도권', locality: '경기 용인시 처인구 원삼면',
      lat: 37.1720, lng: 127.3280, coord_basis: '산단 중심 근사',
      process: 'D램·HBM 신규 팹', status: '건설중', status_key: 'construction',
      gases: '대형 ASU·H₂·특수가스 신규 수요', timeline: '1기 팹 Phase1 클린룸 2027-02로 앞당김 (1Q26 컨콜)',
      evidence: 'REPORTED', source: 'https://zdnet.co.kr/view?no=20261113134910',
      notes: '2기 팹 Y2: 35.2조원, 2027-07 착공 → 첫 클린룸 2029-06 (2026-08-07 이사회). [사내 보고서 2026 2Q] Y1 1~3클린룸 2027-02·4~6클린룸 2028-03 가동, SK에어플러스 공급 (INTERNAL).' },
    { id: 'H7', customer: 'skhynix', name: 'SK하이닉스 청주 M17 (신규 낸드 팹)', region: '충청', locality: '충북 청주시 흥덕구',
      lat: 36.6520, lng: 127.4320, coord_basis: '청주캠퍼스 인근 근사 (부지 상세 미공개)',
      process: '낸드 신규 팹 (19.1조원)', status: '계획·승인', status_key: 'planned',
      gases: 'UHP N₂, O₂, Ar, H₂ 신규 수요 예상', timeline: '2027-02 착공 → 첫 클린룸 2028-12 (2026-08-07 이사회)',
      evidence: 'FACT', source: 'https://news.skhynix.co.kr/fab-facility-investment-2026/',
      notes: '가스 공급사 미발표. 사내 시장보고서 2026 3Q에 연면적 약 68만㎡로 기재.' }
  ],

  /* ── 가스 공급 거점 ─────────────────────────── */
  supply: [
    { id: 'G1', supplier: 'linde', name: '린데 평택 온사이트 ASU 군 (8기)', locality: '경기 평택시 고덕 (삼성 평택캠퍼스)',
      lat: 37.0420, lng: 127.0720, coord_basis: '캠퍼스 인접 근사',
      process: '온사이트 ASU (N₂·O₂·Ar) + 온사이트 H₂', status: '운영', status_key: 'operating',
      capacity: '자료 미등록 (8번째 ASU 2026 중반 가동 계획)',
      evidence: 'FACT', source: 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea',
      notes: '8번째 ASU 실제 가동 확인 기사 미확보 → 가동 여부 확인 필요.' },
    { id: 'G2', supplier: 'linde', name: '린데 평택 현곡공장', locality: '경기 평택시 청북읍 현곡산단',
      lat: 37.0050, lng: 126.9350, coord_basis: '산단 근사 (등록 주소 기준)',
      process: '희귀가스(Kr·Xe) 등 — 1,500억 투자 MOU 보도', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'REPORTED', source: 'https://www.thelec.kr/news/articleView.html?idxno=19459',
      notes: '공장 기능은 보도 기반, 최신 진행 상황 확인 필요.' },
    { id: 'G3', supplier: 'linde', name: '린데 용인(기흥)공장', locality: '경기 용인시 기흥구 삼성2로',
      lat: 37.2265, lng: 127.0630, coord_basis: '등록 주소 근사',
      process: '설비 구성 미확인', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'VERIFY', source: 'https://bolta.io/biz/1208117541',
      notes: '사업장 주소만 확인. ASU 보유 여부 확인 필요.' },
    { id: 'G4', supplier: 'airproducts', name: '에어프로덕츠 평택 신규 생산시설 (복수)', locality: '경기 평택시 (삼성 평택 차세대 팹)',
      lat: 37.0335, lng: 127.0715, coord_basis: '캠퍼스 인접 추정',
      process: 'BOO 복수 생산시설 + 벌크 특수가스 공급 시스템 (N₂·O₂·Ar·H₂)', status: '건설중', status_key: 'construction',
      capacity: '미공개 ("반도체 분야 자사 최대·한국 진출 후 최대 투자" — 2026-09 산업부 투자신고, 개별 금액 미공개)',
      evidence: 'FACT', source: 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-next-generation-semiconductor-fab-in-south-korea-302757497.html',
      notes: 'ASU 4기·지하배관 언급은 일부 보도(검증 필요). 2028~2030 단계 가동.' },
    { id: 'G5', supplier: 'airfirst', name: '에어퍼스트 평택공장', locality: '경기 평택시 (삼성 평택캠퍼스 약 1km)',
      lat: 37.0300, lng: 127.0580, coord_basis: '보도 기반 추정 위치',
      process: '산업용가스 생산 (회사 전체 생산량 약 40%)', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'REPORTED', source: 'https://www.mt.co.kr/living/2026/05/27/2026052714124088732',
      notes: '삼성 증설에 맞춰 추가 공급시설 건설 중(보도).' },
    { id: 'G6', supplier: 'airfirst', name: '에어퍼스트 기흥 사업장', locality: '경기 용인시 기흥구',
      lat: 37.2160, lng: 127.0800, coord_basis: '지역 단위 근사',
      process: '벌크·온사이트 (2019년 린데코리아 분할 자산)', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'FACT', source: 'https://www.gasworld.com/story/linde-korea-now-operates-under-airfirst/2087773.article/',
      notes: '분할 자산: 기흥·포항·서산 벌크/온사이트. 에어퍼스트는 평택·기흥·용인 등 ASU 클러스터 5곳, 온사이트 플랜트 15곳 운영(머니투데이 2026-05).' },
    { id: 'G7', supplier: 'airliquide', name: '에어리퀴드 청주 기존 공장군', locality: '충북 청주시 (SK하이닉스 인근)',
      lat: 36.6700, lng: 127.4080, coord_basis: '도시 단위 근사 (개별 위치 미공개)',
      process: 'SK하이닉스 지원 복수 공장 운영', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'FACT', source: 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0',
      notes: '에어리퀴드 발표: "이미 청주에서 SK하이닉스를 지원하는 여러 공장 운영".' },
    { id: 'G8', supplier: 'airliquide', name: '에어리퀴드 청주 P&T7 질소 설비 (신규)', locality: '충북 청주 테크노폴리스',
      lat: 36.6440, lng: 127.3900, coord_basis: '산단 인접 추정',
      process: '최첨단 질소 생산설비, UHP 가스·UHP CDA', status: '건설중', status_key: 'construction',
      capacity: '투자 약 €2억 (약 2,600억원 보도)', evidence: 'FACT',
      source: 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0',
      notes: '2027년 말 가동 목표. DIG에어가스 통합 시너지 사례로 소개.' },
    { id: 'G9', supplier: 'skairplus', name: 'SK에어플러스 이천 M16 공급 ASU', locality: '경기 이천시 (SK하이닉스 M16 인접)',
      lat: 37.2490, lng: 127.5000, coord_basis: '도시 단위 근사',
      process: 'ASU → M16 배관 공급 (N₂·O₂·Ar)', status: '운영', status_key: 'operating',
      capacity: '자료 미등록 (설비 EBITDA 연 600~700억원 보도)', evidence: 'REPORTED', source: 'https://www.hankyung.com/article/2022080906871',
      notes: '⚠ 소유권: 2022년 이 설비를 브룩필드에 약 1조원에 매각 계약(보도). 같은 공장의 다른 ASU와 공급권은 한국에어가스퍼실리티에 1,100억원 양도(보도). 현재 소유·운영 주체 확인 필요.' },
    { id: 'G10', supplier: 'skairplus', name: 'SK에어플러스 청주 M15X 공급 설비', locality: '충북 청주시',
      lat: 36.6720, lng: 127.4350, coord_basis: '도시 단위 근사',
      process: '산업용가스 공급 (M15X)', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'REPORTED', source: 'https://www.thelec.kr/news/articleView.html?idxno=50958',
      notes: '이천·청주·울산 공장 보유(보도). 2025 1.3조원 유상증자 중 8,000억원은 용인 등 시설자금(온라인가스저널).' },
    { id: 'G11', supplier: 'skairplus', name: 'SK에어플러스 용인 클러스터 가스 생산시설 (신규)', locality: '경기 용인 반도체 클러스터',
      lat: 37.1770, lng: 127.3200, coord_basis: '산단 인접 추정',
      process: '산업용가스 생산시설', status: '건설중', status_key: 'construction',
      capacity: '2,000억원 장기 자금조달 (보도)', evidence: 'REPORTED', source: 'https://dealsite.co.kr/articles/173946',
      notes: '2027년 가동 목표 (보도).' },
    { id: 'G12', supplier: 'skairplus', name: 'SK에어플러스 울산 본사', locality: '울산광역시',
      lat: 35.4800, lng: 129.3600, coord_basis: '도시 단위 근사',
      process: 'ASU — 석화·정유 공급 중심', status: '운영', status_key: 'operating',
      capacity: '자료 미등록', evidence: 'REPORTED', source: 'https://dealsite.co.kr/articles/133706',
      notes: '반도체 외 산업 공급 거점 (참고 표시).' },

  ],

  /* ── 공급 연계 (수요처 ↔ 공급사) ─────────────── */
  links: [
    { from: 'G1', to: 'S3', supplier: 'linde', evidence: 'FACT', gases: 'N₂·O₂·Ar·H₂', mode: '온사이트 BOO',
      text: '린데, 평택 8번째 온사이트 ASU 건설 계약 (2025-04). 기존 온사이트 H₂ 공급 지속. 평택 최대 공급사.',
      source: 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea' },
    { from: 'G4', to: 'S4', supplier: 'airproducts', evidence: 'FACT', gases: 'N₂·O₂·Ar·H₂', mode: '온사이트 BOO + 벌크 특수가스',
      text: '에어프로덕츠, 삼성 평택 차세대 팹 가스 공급사 선정 (2026-04-29). 2028~2030 단계 가동.',
      source: 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-next-generation-semiconductor-fab-in-south-korea-302757497.html' },
    { from: 'G5', to: 'S3', supplier: 'airfirst', evidence: 'REPORTED', gases: 'N₂ 등', mode: '인접 플랜트',
      text: '에어퍼스트 평택공장, 삼성 평택캠퍼스와 약 1km. 삼성 증설 대응 추가 시설 건설 중 (보도).',
      source: 'https://www.mt.co.kr/living/2026/05/27/2026052714124088732' },
    { from: 'G5', to: 'S4', supplier: 'airfirst', evidence: 'REPORTED', gases: '산업용가스 인프라', mode: '라인별 가스 인프라',
      text: '에어퍼스트, 2025년 약 2,012억원을 들여 평택 P4·P5와 기흥 PN2 등 삼성 주요 라인 가스 인프라 구축 (IB토마토 보도). P5는 에어프로덕츠와 함께 복수 공급.',
      source: 'https://www.newstomato.com/ReadNews.aspx?no=1297355' },
    { from: 'G6', to: 'S1', supplier: 'airfirst', evidence: 'REPORTED', gases: 'UHP N₂ 등', mode: '온사이트 (2005~)',
      text: '에어퍼스트는 2005년부터 삼성전자 기흥공장에 초고순도 질소 등을 공급 (머니투데이 2025-04). 2025년 기흥 PN2 가스 인프라 구축 (IB토마토).',
      source: 'https://www.mt.co.kr/future/2025/04/23/2025042213564832717' },
    { from: 'G7', to: 'H2', supplier: 'airliquide', evidence: 'FACT', gases: '자료 미등록', mode: '기존 공장군',
      text: '에어리퀴드는 청주에서 SK하이닉스를 지원하는 여러 공장을 이미 운영 중 (2026-06 발표).',
      source: 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0' },
    { from: 'G8', to: 'H4', supplier: 'airliquide', evidence: 'FACT', gases: 'UHP N₂·UHP CDA', mode: '장기공급 (약 €2억)',
      text: '에어리퀴드, SK하이닉스 P&T7용 질소 설비 2027년 말 가동 목표.',
      source: 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0' },
    { from: 'G11', to: 'H5', supplier: 'skairplus', evidence: 'REPORTED', gases: '산업용가스', mode: '클러스터 내 생산시설',
      text: 'SK에어플러스, 용인 클러스터 내 가스 생산시설 추진 · 2,000억원 조달 (2026-12 보도).',
      source: 'https://dealsite.co.kr/articles/173946' },
    { from: 'G9', to: 'H1', supplier: 'skairplus', evidence: 'REPORTED', gases: 'N₂·O₂·Ar', mode: '배관 공급 · 20년 장기계약',
      text: 'SK에어플러스(舊 SK머티리얼즈에어플러스) ASU가 M16에 배관으로 가스 공급, 20년 장기계약 (한국경제 2022). 단, 2022년 설비를 브룩필드에 매각 계약 — 현재 설비 소유주는 브룩필드일 가능성, 확인 필요.',
      source: 'https://www.hankyung.com/article/2022041974211' },
    { from: 'G10', to: 'H3', supplier: 'skairplus', evidence: 'REPORTED', gases: '산업용가스', mode: '장기공급 (2025-06 ~ 2046-05)',
      text: 'SK머티리얼즈에어플러스가 M15X에 가스 공급, SK하이닉스와 2025년 6월~2046년 5월 거래 (디일렉 보도).',
      source: 'https://www.thelec.kr/news/articleView.html?idxno=50958' }
  ],

  /* ── 가스 시장 ──────────────────────────────── */
  market: {
    asOf: '2026-12-08',
    revenue2024: {
      unit: '억원', basis: '2024년 매출 (개별 법인, 언론 보도 집계)',
      source: 'https://www.igasnet.com/news/articleView.html?idxno=22469',
      rows: [
        { name: '린데코리아', key: 'linde', value: 11660 },
        { name: '에어프로덕츠코리아', key: 'airproducts', value: 7898 },
        { name: '에어리퀴드 (DIG에어가스+에어리퀴드코리아)', key: 'airliquide', value: 11439 },
        { name: '에어퍼스트', key: 'airfirst', value: null },
        { name: 'SK에어플러스', key: 'skairplus', value: null }
      ]
    },
    takeaways: [
      ['시장 구도', '외국계 메이저(린데·에어리퀴드·에어프로덕츠)가 주도하고, 에어퍼스트·SK에어플러스가 반도체 고객 중심으로 경쟁. 린데 국내 점유율 약 30%(보도)이나, 동일 기준의 공식 점유율 통계는 없어 점유율 차트는 쓰지 않음.'],
      ['2026 재편', '에어리퀴드가 DIG에어가스 인수 완료(2026-01-13, 약 4.8조원). DIG는 국내 3위 생산자로 플랜트 60개·배관 220km 보유. 2024 매출 단순합산 약 1.14조원 → 린데와 양강 구도. 에어리퀴드는 통합 매출 약 1.4조원 목표.'],
      ['반도체 = 성장 축', '삼성 평택은 린데(8기 ASU)·에어프로덕츠(차세대 팹)·에어퍼스트가 멀티 벤더로 공급. SK하이닉스 청주는 에어리퀴드가 P&T7 수주, 용인은 SK에어플러스가 클러스터 내 시설 추진. 신규 팹마다 BOO 온사이트 입찰이 반복되는 구조.'],
      ['남은 빈칸', '삼성 용인 국가산단의 가스 공급사는 미발표. 차기 대형 수주 기회이자 경쟁 격전지.'],
      ['소유와 운영의 분리', 'SK에어플러스는 2022년 이천 M16 공급 ASU를 브룩필드에 약 1조원에 매각 계약(보도)하는 등, 설비를 인프라 펀드에 넘기고 공급을 이어가는 구조가 확인됨. 지도의 "공급사"는 공급 주체 기준이며 설비 소유주와 다를 수 있음.']
    ],
    timeline: [
      { date: '2019-05', text: '린데-프렉스에어 합병 조건으로 분할된 사업이 에어퍼스트로 출범 (IMM PE)', source: 'https://www.gasworld.com/story/linde-korea-now-operates-under-airfirst/2087773.article/', evidence: 'FACT' },
      { date: '2022-08', text: 'SK머티리얼즈에어플러스, 이천 M16 공급 ASU를 브룩필드에 약 1조원에 매각 계약 (KKR 협상 결렬 후)', source: 'https://www.hankyung.com/article/2022080906871', evidence: 'REPORTED' },
      { date: '2025', text: 'SK에어플러스, 1.3조원 제3자배정 유상증자 결의 (8,000억원 용인 등 시설자금)', source: 'http://www.igasnet.com/news/articleView.html?idxno=22722', evidence: 'REPORTED' },
      { date: '2024-11', text: 'SK에코플랜트, SK에어플러스(舊 SK머티리얼즈에어플러스) 100% 자회사 편입', source: 'https://dealsite.co.kr/articles/133706', evidence: 'REPORTED' },
      { date: '2024-08', text: '에어프로덕츠코리아 매각 추진 보도', source: 'https://core.asiae.co.kr/article/2024080917251351333', evidence: 'REPORTED' },
      { date: '2025-04', text: '린데, 삼성 평택 8번째 온사이트 ASU 계약', source: 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea', evidence: 'FACT' },
      { date: '2026-01', text: '에어리퀴드, DIG에어가스 인수 완료 (약 4.8조원)', source: 'https://www.heraldk.com/article/2026011315140005471', evidence: 'FACT' },
      { date: '2026-04', text: '에어프로덕츠, 삼성 평택 차세대 팹 공급사 선정 (자사 반도체 최대 투자)', source: 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-next-generation-semiconductor-fab-in-south-korea-302757497.html', evidence: 'FACT' },
      { date: '2026-06', text: '에어리퀴드, SK하이닉스 청주 P&T7 질소 설비 약 €2억 투자', source: 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0', evidence: 'FACT' },
      { date: '2026-12', text: 'SK에어플러스, 용인 클러스터 가스시설용 2,000억원 조달 추진', source: 'https://dealsite.co.kr/articles/173946', evidence: 'REPORTED' }
    ]
  },

  /* ── 지역 카메라 ────────────────────────────── */
  regions: {
    all:      { name: '전국', center: [36.3, 127.8], zoom: 7 },
    capital:  { name: '수도권 반도체 벨트', center: [37.13, 127.25], zoom: 10 },
    pyeongtaek:{ name: '삼성 평택', center: [37.038, 127.063], zoom: 14 },
    giheung:  { name: '기흥·화성', center: [37.215, 127.068], zoom: 14 },
    icheon:   { name: '이천', center: [37.246, 127.496], zoom: 14 },
    cheongju: { name: '청주', center: [36.658, 127.41], zoom: 13 },
    yongin:   { name: '용인 클러스터', center: [37.16, 127.27], zoom: 12 }
  }
};
/* 표시 순서: SK하이닉스 → 삼성전자 */
(function (D) {
  const o = { skhynix: 1, samsung: 2 };
  D.demand.sort((a, b) => (o[a.customer] || 9) - (o[b.customer] || 9));
  const cust = {}; D.demand.forEach((x) => { cust[x.id] = x.customer; });
  D.links.sort((a, b) => (o[cust[a.to]] || 9) - (o[cust[b.to]] || 9)); /* 공급 구도도 SK하이닉스 먼저 */
  D.customers = { skhynix: D.customers.skhynix, samsung: D.customers.samsung };
})(window.KR_DATA);
