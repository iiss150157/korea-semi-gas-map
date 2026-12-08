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
      name: '닛폰산소 (대양일산)', short: '닛폰산소', en: 'Nippon Sanso Holdings / Taiyo Nippon Sanso', color: '#c2185b', parent: '닛폰산소홀딩스 (일본)', hq: '일본 도쿄',
      inhouse: true, operators: [], proposal: true,
      summary: '1935년 일본 최초로 공기분리설비를 국산화한 회사. 자체 설계 기술과 자체 팽창터빈을 보유한 가스·설비 일체형 회사입니다. 국내 반도체 사이트 공급 실적은 공개자료에서 확인되지 않았습니다.',
      facts: [
        ['1935년 일본 최초 공기분리설비 국산화 (회사 기술보고)', 'FACT', 'https://tn-sanso.co.jp/Portals/0/resources/jp/rd/giho/pdf/41/tnscgiho41_01.pdf'],
        ['자체 가스베어링 팽창터빈으로 콜드박스 소형화 (회사 제품 안내)', 'FACT', 'https://tn-sanso.co.jp/gasequip/products/CryogenicBlastMachine'],
        ['JFE 산소센터 구라시키에 대형 공기분리설비 2기 납품, 2018년 가동 (회사 기술보고)', 'FACT', 'https://tn-sanso.co.jp/Portals/0/resources/jp/rd/giho/pdf/41/tnscgiho41_01.pdf']
      ],
      bases: [
        { name: '도쿄 본사 (설계·엔지니어링)', country: '일본 도쿄', lat: 35.63, lng: 139.74, role: '설계', text: '설비 설계·엔지니어링. 콜드박스 제작 공장 위치는 공개자료로 확인 못 함', evidence: 'VERIFY',
          source: 'https://tn-sanso.co.jp/en/business/plant' }
      ]
    },
    unknown: {
      name: 'SK에어플러스 (제작사 미확인)', short: '제작사 미확인', en: 'SK airplus — 외부 조달', color: '#e8790c', parent: 'SK에코플랜트 계열', hq: '울산',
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
