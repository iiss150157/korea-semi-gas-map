/* 콜드박스(ASU 핵심 설비) 제조사 비교 — 데이터 파일
 * 기준일: 2026-12-08 (공개자료 리서치)
 * 근거 등급: FACT = 회사 공식 자료 · REPORTED = 언론 보도 · VERIFY = 추정, 확인 필요 · INTERNAL = 내부 판단(공개자료로 확인 안 됨)
 * 중요: 국내 개별 사이트의 콜드박스 제작사는 공개자료에서 확인되지 않았다.
 *       아래 사이트별 제조사는 "운영사 계열 엔지니어링 조직이 설계·제작한다"는 업계 구조에 따른 추정(VERIFY)이다.
 * 좌표는 도시·산업단지 단위 근사치.
 */
window.KR_COLDBOX = {
  asOf: '2026-12-08',
  note: '국내 사이트별 콜드박스 제작사는 공개되지 않습니다. 사이트별 제조사는 운영사 계열 엔지니어링 조직 기준의 추정(확인 필요)이며, 내부 자료로 확정해야 합니다.',

  makers: {
    linde_eng: {
      name: '린데 엔지니어링', short: '린데', en: 'Linde Engineering', color: '#0a6ebd', parent: '린데(Linde plc) 자회사', hq: '독일 풀라흐',
      inhouse: true, operators: ['linde', 'airfirst'],
      summary: '린데 그룹의 플랜트 설계·제작 부문. 공기분리설비(ASU)를 직접 설계하고 콜드박스를 공장에서 완전히 조립·압력시험한 뒤 출하합니다.',
      facts: [
        ['전 세계 공기분리설비 3,000기 이상 공급 (회사 발표)', 'FACT', 'https://www.linde-engineering.com/products-and-services/process-plants/air-separation-plants'],
        ['콜드박스를 완전 조립·압력시험 상태로 공급 (회사 발표)', 'FACT', 'https://linde-engineering.com/en/plant-components/coldboxes-packaged-units-cryogenic-columns/index.html'],
        ['제작 거점: 독일 샬헨 공장 + 중국 다롄 공장 (회사 발표)', 'FACT', 'https://www.linde-engineering.com/en/images/Inhouse-expertise-manufacture-and-delivery-of-key-air-separation-components-2019_tcm19-571575.pdf']
      ],
      bases: [
        { name: '샬헨 공장', country: '독일 바이에른', lat: 48.07, lng: 12.58, role: '제작', text: '플랜트 핵심 설비·모듈 제작 (약 60년 역사, 부지 20만㎡ — 회사 발표)', evidence: 'FACT',
          source: 'https://www.linde-engineering.com/de/about-linde-engineering/linde_engineering_locations/linde_engineering_schalchen_plant/' },
        { name: '다롄 공장', country: '중국 랴오닝', lat: 38.91, lng: 121.61, role: '제작', text: '2005년 다롄빙산그룹과 합작 설립. 압력탑 등 극저온 설비 제작 (회사 발표)', evidence: 'FACT',
          source: 'https://linde-engineering.com/about/linde-engineering-locations/linde-engineering-dalian' },
        { name: '풀라흐 본사', country: '독일 바이에른', lat: 48.06, lng: 11.52, role: '설계', dir: 'left', text: '엔지니어링 본부 (설계)', evidence: 'FACT',
          source: 'https://www.linde-engineering.com/products-and-services/process-plants/air-separation-plants/customized-air-separation-plants' },
        { name: '항저우 엔지니어링 센터', country: '중국 저장', lat: 30.30, lng: 120.08, role: '설계', dir: 'left', text: '중국 엔지니어링 센터 (설계)', evidence: 'FACT',
          source: 'https://www.ehangzhou.gov.cn/2018-08/27/c_266648.htm' }
      ]
    },
    ap: {
      name: '에어프로덕츠', short: '에어프로덕츠', en: 'Air Products', color: '#00857c', parent: '에어프로덕츠 본사 (미국)', hq: '미국 앨런타운',
      inhouse: true, operators: ['airproducts'],
      summary: '가스 공급과 설비 설계·제작을 함께 하는 수직계열 구조. 공기분리탑·콜드박스를 자사 제조센터에서 만들어 전 세계 프로젝트에 공급합니다.',
      facts: [
        ['상하이 차오징 극저온장비 제조센터: 공기분리탑·콜드박스를 설계·제작해 전 세계 프로젝트에 공급 (회사 발표)', 'FACT', 'https://airproducts.com/company/innovation/state-of-the-art-facilities'],
        ['미국 포트 매너티 공장: LNG 열교환기 중심, 공기분리용 탑·용기·콜드박스도 제작 (회사 발표)', 'FACT', 'https://airproducts.com/company/news-center/2023/07/0731-air-products-to-increase-lng-equipment-production-capacity-at-port-manatee-facility']
      ],
      bases: [
        { name: '차오징 극저온장비 제조센터', country: '중국 상하이', lat: 30.80, lng: 121.42, role: '제작', text: '공기분리탑·콜드박스 설계·제작 (회사 발표)', evidence: 'FACT',
          source: 'https://airproducts.com/company/innovation/state-of-the-art-facilities' },
        { name: '포트 매너티 공장', country: '미국 플로리다', lat: 27.64, lng: -82.56, role: '제작', text: 'LNG 열교환기 중심 · 콜드박스·탑·용기도 제작 (회사 발표)', evidence: 'FACT',
          source: 'https://prd-in.airproducts.com/-/media/files/en/230/230-18-007-us-the-port-manatee-florida-facility.pdf' }
      ]
    },
    al_ec: {
      name: '에어리퀴드 E&C', short: '에어리퀴드', en: 'Air Liquide Engineering & Construction', color: '#3550a8', parent: '에어리퀴드 그룹 (프랑스)', hq: '프랑스 파리',
      inhouse: true, operators: ['airliquide'],
      summary: '에어리퀴드 그룹의 설계·제작 부문. 중국 제작 거점을 항저우에서 산둥 옌타이 신공장으로 옮겼습니다.',
      facts: [
        ['옌타이(산둥) 신공장: 에너지 절감형 공기분리설비·수소 설비 제작, 항저우 공장에서 이전 (회사 발표)', 'FACT', 'https://cn.airliquide.com/en/discover-new-state-art-and-more-sustainable-manufacturing-site-yantai'],
        ['대형 공기분리설비 자체 기술 보유 (회사 발표)', 'FACT', 'https://engineering-technologies.airliquide.com/large-air-separation-units-asu']
      ],
      bases: [
        { name: '옌타이 제작 공장', country: '중국 산둥', lat: 37.46, lng: 121.45, role: '제작', text: '2022년 가동 목표로 건설 · 항저우 제작 기능 이전 (회사 발표)', evidence: 'FACT',
          source: 'https://cn.airliquide.com/en/air-liquide-holds-groundbreaking-ceremony-new-manufacturing-facility-china' },
        { name: '항저우 엔지니어링 센터', country: '중국 저장', lat: 30.24, lng: 120.22, role: '설계', dir: 'left', text: '1995년 설립 · 엔지니어링 센터 (현재 콜드박스 제작 여부 확인 필요)', evidence: 'VERIFY',
          source: 'https://cn.airliquide.com/en/about-us/our-activities/engineering-construction' }
      ]
    },
    tnsc: {
      name: '닛폰산소', short: '닛폰산소', en: 'Nippon Sanso (舊 다이요닛산)', color: '#c2185b', parent: '닛폰산소홀딩스', hq: '일본 도쿄',
      inhouse: true, proposal: true, operators: [],
      summary: '일본 최대 산업가스사의 플랜트 부문. 공기분리설비를 직접 설계·제작합니다. 국내 반도체 현장 공급 실적은 공개자료로 확인되지 않았고, 콜드박스 제작 공장 위치도 공개되지 않았습니다.',
      facts: [
        ['1935년 일본 최초로 공기분리설비 국산화 (회사 발표)', 'FACT', 'https://nsc.jp.nipponsanso.com/en/business/plant/'],
        ['플랜트 엔지니어링센터: 공기분리·가스분리 플랜트 설계·제작·엔지니어링 (ISO9001 인증 범위, 회사 발표)', 'FACT', 'https://nsc.jp.nipponsanso.com/en/business/plant/'],
        ['대형 공기분리설비와 반도체용 소형 플랜트를 일본 안팎에 설치 (회사 발표)', 'FACT', 'https://nsc.jp.nipponsanso.com/en/business/plant/'],
        ['2003년 히타치의 공기분리설비 사업 인수 (위키백과)', 'REPORTED', 'https://en.wikipedia.org/wiki/Taiyo_Nippon_Sanso'],
        ['콜드박스 제작 공장 위치 — 공개자료 미확인', 'VERIFY', '']
      ],
      bases: [
        { name: '게이힌 사업소', country: '일본 가와사키', lat: 35.51, lng: 139.74, role: '설계', text: '공기분리설비 설계 검증용 실험장치 운영 (회사 기술보) · 제작 기능 여부 미확인', evidence: 'VERIFY',
          source: 'https://nsc.jp.nipponsanso.com/jp/company/location/' },
        { name: '야마나시 사업소', country: '일본 야마나시', lat: 35.87, lng: 138.43, role: '설계', dir: 'left', text: '공기분리설비 등 기술 고도화 거점 (보도) · 제작 기능 여부 미확인', evidence: 'REPORTED',
          source: 'https://newswitch.jp/p/17377' }
      ]
    },
    unknown: {      name: 'SK에어플러스', short: 'SK에어플러스', en: 'SK airplus — 외부 조달', color: '#e8790c', parent: 'SK에코플랜트 계열', hq: '울산',
      inhouse: false, operators: ['skairplus'],
      summary: '가스 생산·공급 회사로, 공기분리설비를 자체 설계·제작하는 조직이 없어 콜드박스를 외부에서 조달해야 하는 구조입니다(내부 판단). 실제 제작사는 공개자료에서 확인되지 않았습니다.',
      facts: [
        ['공기분리설비로 질소·산소·아르곤 생산, 주 고객은 SK하이닉스 등 SK 계열 (보도)', 'REPORTED', 'https://www.etoday.co.kr/news/view/2430792'],
        ['2022년 이천 M16 공급 ASU를 브룩필드에 매각 계약 (보도)', 'REPORTED', 'https://www.hankyung.com/article/2022080906871'],
        ['설비 자체 설계·제작 능력 없음 → 콜드박스 외부 조달 (내부 판단)', 'INTERNAL', '']
      ],
      bases: []
    }
  },

  /* 국내 가스 공급 거점 → 콜드박스 제조사 (모두 추정) */
  sites: {
    G1: { maker: 'linde_eng', evidence: 'VERIFY', basis: '린데 온사이트 ASU — 린데는 계열사 린데 엔지니어링이 설계·제작하는 구조. 개별 콜드박스 제작사 공개자료 없음' },
    G4: { maker: 'ap', evidence: 'VERIFY', basis: '에어프로덕츠 BOO 신규 시설 — 자사 설계·제작 구조. 제작 공장(차오징 등)은 미공개' },
    G5: { maker: 'linde_eng', evidence: 'VERIFY', basis: '2019년 린데코리아에서 분할된 자산 → 린데 계열 설비 추정. 증설분 제작사는 미공개' },
    G6: { maker: 'linde_eng', evidence: 'VERIFY', basis: '2019년 린데코리아 분할 자산(기흥) → 린데 계열 설비 추정' },
    G7: { maker: 'al_ec', evidence: 'VERIFY', basis: '에어리퀴드 기존 공장군 — 그룹 E&C 부문 설계 추정 (DIG에어가스 편입 설비는 제작사 별도 확인 필요)' },
    G8: { maker: 'al_ec', evidence: 'VERIFY', basis: '에어리퀴드 신규 질소 설비(2027년 말 가동 목표) — 그룹 E&C 부문 설계 추정' },
    G9: { maker: 'unknown', evidence: 'VERIFY', basis: '제작사 공개자료 없음. 현재 소유주(브룩필드 매각 보도)도 확인 필요' },
    G10: { maker: 'unknown', evidence: 'VERIFY', basis: '제작사 공개자료 없음' },
    G11: { maker: 'unknown', evidence: 'VERIFY', basis: '신규 시설(2027 가동 목표) — 설비 발주처 미공개' },
    G12: { maker: 'unknown', evidence: 'VERIFY', basis: '제작사 공개자료 없음' }
  },

  /* SK에어플러스 과제와 닛폰산소 협업 제안 */
  strategy: {
    weakness: '콜드박스(공기분리설비 핵심 설비)를 자체 설계·제작하지 못해 외부에서 조달해야 함',
    impacts: [
      ['원가·일정 주도권 부족', '경쟁사(린데·에어프로덕츠·에어리퀴드)는 계열 엔지니어링으로 설비를 직접 만들지만, SK에어플러스는 외부 제작사 일정과 가격에 따라 움직입니다.'],
      ['신규 팹 수주 경쟁력', '용인 등 신규 팹은 대형 공기분리설비를 빠르게 지어야 해서, 설비를 직접 만드는 경쟁사가 유리합니다.'],
      ['운영·정비 기술 의존', '설계 기술이 없으면 효율 개선이나 큰 정비도 외부에 맡겨야 합니다.']
    ],
    peers: [
      ['에어퍼스트도 국산화 착수', '자회사 AF E&C가 중국 광강가스엔지니어링(G-gas)과 반도체용 공기분리설비 공동 개발 협약 — AF E&C 설계·시공, G-gas 위탁 제작 (2026-08-06)', 'REPORTED', 'https://www.mt.co.kr/living/2026/08/06/2026080616311855458']
    ],
    proposal: {
      headline: '닛폰산소와 협업해 콜드박스 조달 문제를 해결',
      why: [
        ['자체 설계·제작 기술', '닛폰산소는 공기분리설비를 직접 설계하는 회사로, SK에어플러스에 없는 설비 기술을 채울 수 있습니다.'],
        ['국내 경쟁 구도 밖의 파트너', '공개자료 기준 국내 반도체 사이트에서 직접 경쟁하지 않는 대형 가스사입니다 (확인 필요).'],
        ['반도체용 가스 경험', '일본 반도체 고객 대상 가스 공급 경험 보유 (세부 실적 확인 필요).']
      ],
      options: [
        ['설비 공급 계약', '용인 등 신규 시설의 콜드박스를 닛폰산소에서 조달'],
        ['기술 제휴', '설계 기술 이전·공동 엔지니어링으로 장기적으로 설계 역량 확보'],
        ['공동 투자', '신규 팹 공급 사업을 함께 투자·운영']
      ],
      risks: [
        '닛폰산소의 한국 사업 의지와 조건은 공개자료로 확인 안 됨',
        '설비 조달 단가·납기는 협상 전 비교 자료 필요',
        '기존 외부 제작사와의 관계·계약 확인 필요'
      ]
    }
  }
};

/* 해외 생산·설계 거점 상세 (거점 클릭 시 표시) — 기준일 2026-12-09
 * 키: '제조사키|거점 이름'. 행: [항목, 내용, 근거 등급, 출처]. 공개자료에 없는 값은 '미확인'(등급·출처 없음).
 * 생산량은 회사가 연간 생산 대수를 공개하지 않아, 공개된 '생산 능력·실적' 표현을 그대로 옮겼다. */
(function () {
  const LS = 'https://linde-engineering.com/about/linde-engineering-locations/linde-engineering-schalchen-plant';
  const LD = 'https://linde-engineering.com/about/linde-engineering-locations/linde-engineering-dalian';
  const LP = 'https://www.linde-engineering.com/products-and-services/process-plants/air-separation-plants/customized-air-separation-plants';
  const LH = 'https://www.ehangzhou.gov.cn/2018-08/27/c_266648.htm';
  const AC = 'https://www.airproducts.com/company/innovation/state-of-the-art-facilities';
  const AM = 'https://www.airproducts.com/company/news-center/2023/07/0731-air-products-to-increase-lng-equipment-production-capacity-at-port-manatee-facility';
  const Y1 = 'https://cn.airliquide.com/en/air-liquide-holds-groundbreaking-ceremony-new-manufacturing-facility-china';
  const Y2 = 'https://cn.airliquide.com/en/discover-new-state-art-and-more-sustainable-manufacturing-site-yantai';
  const EC = 'https://cn.airliquide.com/en/about-us/our-activities/engineering-construction';
  window.KR_COLDBOX.baseInfo = {
    'linde_eng|샬헨 공장': {
      kpi: [['약 20만㎡', '부지'], ['700명+', '엔지니어·기능인력'], ['연 130만 시간', '생산 능력']],
      rows: [
        ['위치', '독일 바이에른 타허팅, 뮌헨 동쪽 약 100km', 'FACT', LS],
        ['설립', '약 60년간 플랜트 부품·모듈 제작 (설립 연도는 공개자료에 없음)', 'FACT', LS],
        ['생산 품목', '공기분리·LNG·수소/합성가스·에틸렌 플랜트용 핵심 부품과 완성 모듈', 'FACT', LS],
        ['생산 능력', '연간 약 130만 생산시간 (회사가 공개한 능력 단위)', 'FACT', LS],
        ['연간 생산 대수', '미확인'],
        ['특징', '현장 설치·운전 자문, 전담 서비스팀 운영', 'FACT', LS],
        ['대표 실적', '카타르 라스라판 ASU 8기(일 산소 3만 톤)의 판형 열교환기·정류탑을 독일·중국 공장에서 제작', 'FACT', LP]
      ]
    },
    'linde_eng|다롄 공장': {
      kpi: [['2005년', '설립'], ['15만 Nm³/h', '제작 가능 ASU 규모'], ['자체 부두', '대형 설비 해상 운송']],
      rows: [
        ['설립', '2005년 린데 그룹과 다롄빙산그룹 합작', 'FACT', LD],
        ['역할', '린데 엔지니어링 중국 제작의 중추 — 영업·설계·구매·제작·품질·현장 서비스', 'FACT', LD],
        ['생산 품목', '콜드박스·패키지 유닛·극저온 탑, 코일형·판형 열교환기, 수조식 기화기 (회사 소개의 핵심 역량. 품목별 제작 공장은 공개자료에 없음)', 'FACT', LD],
        ['생산 능력', '시간당 최대 15만 Nm³급 대형 공기분리설비 제작 가능', 'FACT', LD],
        ['연간 생산 대수·부지·인원', '미확인'],
        ['특징', '자체 해상 터미널을 운영해 대형 설비 운송을 단순화', 'FACT', LD],
        ['참고', '린데 판형 열교환기 1981년 이후 1만 2,000기 이상, 코일형 열교환기 1,000기 이상 공급 (린데 전체 실적)', 'FACT', LD]
      ]
    },
    'linde_eng|풀라흐 본사': {
      kpi: [['설계', '엔지니어링 센터'], ['일 1,000~5,500톤', '맞춤형 ASU 산소 규모'], ['800톤', '세계 최대 콜드박스 납품']],
      rows: [
        ['역할', '엔지니어링 센터 (설계). 생산 거점은 샬헨·다롄', 'FACT', LP],
        ['설계 범위', '맞춤형 공기분리설비 — 산소 일 1,000톤(3만 Nm³/h)~5,500톤(16.5만 Nm³/h)', 'FACT', LP],
        ['대표 실적', '인도 잠나가르 ASU 5기(기당 일 산소 5,250톤), 무게 800톤 세계 최대 콜드박스 납품', 'FACT', LP],
        ['대표 실적', '카타르 라스라판 ASU 8기 일 산소 3만 톤, 콜드박스 기당 470톤·높이 60m', 'FACT', LP],
        ['대표 실적', '중국 인촨 일 산소 2만 1,600톤, 정류 콜드박스 6기', 'FACT', LP],
        ['인원', '엔지니어링 부문 전체 5,000명 이상, 자회사·관계사 27곳 (2018년 항저우시 자료, 풀라흐 단독 수치 아님)', 'VERIFY', LH]
      ]
    },
    'linde_eng|항저우 엔지니어링 센터': {
      kpi: [['2005년', '설립'], ['240명', '직원 (2018년)'], ['6,000㎡', '사무 공간']],
      rows: [
        ['설립', '2005년 4월 30일 (전신 2002년)', 'REPORTED', LH],
        ['지분', '린데 75% · 다롄빙산그룹 25%', 'REPORTED', LH],
        ['업무', '맞춤형·표준형 공기분리설비, 질소 발생기, 수소·LNG·합성가스 플랜트 설계 / 설비 통합·현장 조립·기술 감리', 'REPORTED', LH],
        ['생산', '제작 공장 아님 (설계 거점)', 'REPORTED', LH],
        ['기준', '항저우시 정부 영문 페이지(2018-08) 기준 — 현재 인원은 확인 필요', 'VERIFY', LH]
      ]
    },
    'ap|차오징 극저온장비 제조센터': {
      kpi: [['콜드박스', '설계·제작'], ['심해 부두', '인접'], ['ISO 9001', '인증']],
      rows: [
        ['위치', '중국 상하이 차오징', 'FACT', AC],
        ['생산 품목', '콜드박스 설계, 공기·탄화수소 분리탑과 콜드박스 제작 — 전 세계 프로젝트 공급', 'FACT', AC],
        ['현장 지원', '탑·박스 현장 접합, 운전 중 플랜트의 탑 개조, 알루미늄 설비 수리', 'FACT', AC],
        ['특징', '심해 부두에 붙어 있어 세계 최대급 공장 제작 설비 생산 가능', 'FACT', AC],
        ['인증', 'ISO 9001 및 여러 국제 규격', 'FACT', AC],
        ['설립 연도·부지·인원·연간 생산량', '미확인']
      ]
    },
    'ap|포트 매너티 공장': {
      kpi: [['2014년', '개소'], ['20기+', 'LNG 열교환기 출하'], ['+60% → +20%', '2019·2023 증설']],
      rows: [
        ['설립', '2014년 1월 개소, 2016년 9월 첫 LNG 열교환기 출하', 'FACT', AM],
        ['생산 품목', 'LNG 코일형 열교환기(CWHE) 중심 / 공기분리·탄화수소용 탑·용기·콜드박스·조립식 모듈·스키드', 'FACT', AM],
        ['생산 실적', 'CWHE 20기 이상 출하 (2023-07 발표 기준)', 'FACT', AM],
        ['생산 능력', '2019년 확장으로 최초 대비 60% 증설, 2023년 권선 설비 약 20% 추가 증설 발표', 'FACT', AM],
        ['설비 크기', 'LNG 열교환기 최대 직경 5m · 길이 55m · 무게 500톤', 'FACT', AM],
        ['특징', '2019년 LNG 설비 시험장(ETF) 설치 — 차세대 열교환기 개발', 'FACT', AM],
        ['부지·인원', '미확인']
      ]
    },
    'al_ec|옌타이 제작 공장': {
      kpi: [['2021년', '착공'], ['2023년', '준공 소개'], ['태양광', '전력 사용']],
      rows: [
        ['위치', '중국 산둥 옌타이 펑라이 경제개발구', 'FACT', EC],
        ['연혁', '2021-03 착공, 2022-07 전면 가동 목표, 항저우 제작 공장은 2023년까지 병행 후 이전', 'FACT', Y1],
        ['생산 품목', '에너지 절감형 공기분리설비, 수소 생산 설비', 'FACT', Y2],
        ['생산 품목', '자회사 크라이올러(CRYOLOR): 수소용 ISO 컨테이너·트레일러·탱크 (아시아 수소 모빌리티 시장)', 'FACT', Y1],
        ['특징', '여러 항구로 직접 운송, 태양광 전력, 전동 지게차, 재활용 극대화 공정', 'FACT', Y2],
        ['그룹 내 위치', '프랑스 비트리쉬르센 극저온기술센터, UAE 라스알카이마 제작센터와 함께 그룹 제작 거점', 'FACT', Y2],
        ['부지·인원·연간 생산량', '미확인']
      ]
    },
    'al_ec|항저우 엔지니어링 센터': {
      kpi: [['600명+', '중국 E&C 직원'], ['140기+', '대형 ASU 실적'], ['15만 Nm³/h', '최대 ASU (산소)']],
      rows: [
        ['설립', '1995년 — 에어리퀴드 그룹의 주요 엔지니어링·제작 센터로 성장', 'FACT', EC],
        ['업무', '공기분리설비·합성가스 정제·일산화탄소·수소 회수 플랜트의 설계·엔지니어링·제작·시공', 'FACT', EC],
        ['실적', '대형 ASU 140기 이상, 표준 플랜트 390기 이상, 중국 내외 40여 개 도시 (중국 E&C 전체 수치)', 'FACT', EC],
        ['현재', '제작 기능은 옌타이로 이전 (항저우 공장 2023년까지 운영), 엔지니어링 거점으로 남음', 'FACT', Y1]
      ]
    }
  };
  /* 옌타이 공장 좌표를 회사 주소(펑라이 경제개발구) 기준으로 보정 */
  const yt = window.KR_COLDBOX.makers.al_ec.bases[0]; yt.lat = 37.80; yt.lng = 120.76;
  const hz = window.KR_COLDBOX.makers.al_ec.bases[1]; hz.text = '1995년 설립 · 엔지니어링 센터 (제작 기능은 옌타이로 이전)'; hz.evidence = 'FACT';
})();
