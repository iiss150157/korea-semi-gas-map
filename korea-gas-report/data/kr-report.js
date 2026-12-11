/* 보고 화면 ②~⑤ 데이터
 * 기준일: 2026-12-09 (공개자료 리서치 + 시장조사_SK에어플러스_동종업계_2026-12-09.md 반영)
 * 근거 등급: FACT = 회사 공식 자료·DART 감사보고서·신용평가 보고서 · REPORTED = 언론 보도 · VERIFY = 추정, 확인 필요 · INTERNAL = 내부 판단·계산
 * 자료에 명시된 숫자만 옮겼다. 못 찾은 값은 null('자료 미등록').
 */
(function () {
  const DART = (no) => 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=' + no;
  const KIS = 'https://kisrating.com/fileDown.do?menuCd=R8&gubun=2&fileName=rs20251202-5.pdf';
  const IGAS = 'https://www.igasnet.com/news/articleView.html?idxno=22469';
  const GASNEWS = 'https://www.gasnews.com/news/articleView.html?idxno=114877';

  window.KR_REPORT = {
    asOf: '2026-12-09',

    /* ── ② 국내 시장 ── */
    domestic: {
      headline: '국내 산업용 일반가스 시장(약 4.1조원)은 린데코리아·에어프로덕츠코리아·에어퍼스트·에어리퀴드(DIG에어가스) 4개사가 84%를 나눠 가진 과점 시장입니다. SK에어플러스는 점유율 7%대 후발이며, 성장은 삼성·SK하이닉스 신규 팹 수주에서 나옵니다.',
      marketSize: { value: '약 4.1조원', note: '2024년, 린데코리아 매출 ÷ 점유율 28.6% 등으로 계산 (공식 통계 없음)', ev: 'INTERNAL' },
      share: {
        year: '2024', basis: '단순 매출액 기준, 각 사 별도 재무제표 (에어프로덕츠코리아는 9월 결산)', ev: 'FACT', src: KIS,
        rows: [
          { key: 'linde', name: '린데코리아', pct: 28.6 },
          { key: 'airproducts', name: '에어프로덕츠코리아', pct: 19.4 },
          { key: 'airfirst', name: '에어퍼스트', pct: 18.4 },
          { key: 'airliquide', name: '에어리퀴드 (DIG에어가스+에어리퀴드코리아)', pct: 17.5, label: '17.5%+' },
          { key: 'skairplus', name: 'SK에어플러스', pct: 7, label: '7%대' }
        ],
        rest: '나머지: 그린에어·코리아에어텍 등 (개별 점유율 미확인). 에어리퀴드 17.5%는 DIG에어가스 몫이며 에어리퀴드코리아 점유율은 미확인이라 더하지 않음'
      },
      revenue: {
        unit: '억원', years: ['2024', '2025'],
        basis: '각 사 별도 재무제표 매출액 (DART 감사보고서 FACT. 에어리퀴드코리아 2024년은 업계지 보도)',
        note: '에어프로덕츠코리아는 9월 결산(전년 10월~당해 9월).',
        rows: [
          { key: 'linde', name: '린데코리아', values: [11660, 11418],
            memo: '',
            srcs: [['FACT', DART('20260408003250'), 'DART 2025'], ['FACT', DART('20250410000660'), 'DART 2024']] },
          { key: 'airproducts', name: '에어프로덕츠코리아', values: [7898, 7944],
            memo: '9월 결산법인',
            srcs: [['FACT', DART('20260105000102'), 'DART 2025.9'], ['FACT', DART('20250110000271'), 'DART 2024.9']] },
          { key: 'airfirst', name: '에어퍼스트', values: [7508, 6515],
            memo: '',
            srcs: [['FACT', DART('20260331001362'), 'DART 2025'], ['FACT', DART('20250328001255'), 'DART 2024']] },
          { key: 'airliquide', name: '에어리퀴드 (DIG에어가스+에어리퀴드코리아)', values: [11064, 11287],
            memo: '두 법인 별도 매출 단순 합산 (계산값, 내부거래 미제거). DIG에어가스 7,145 / 7,375 + 에어리퀴드코리아 3,919 / 3,912. DIG는 2026-01 에어리퀴드에 편입',
            srcs: [['FACT', DART('20260330000184'), 'DIG DART 2025 별도'], ['FACT', DART('20260330000187'), 'DIG DART 2025 연결'], ['FACT', DART('20260415000382'), '에어리퀴드코리아 DART 2025'], ['REPORTED', IGAS, '에어리퀴드코리아 2024 온라인가스저널']] },
          { key: 'skairplus', name: 'SK에어플러스', values: [3233, 3210],
            memo: '2025-11 SK에어코어 분할로 2025년은 2개월분 제외 (합산 약 3,565억)',
            srcs: [['FACT', DART('20260331000487'), 'DART 2025'], ['FACT', DART('20250328001407'), 'DART 2024'], ['FACT', DART('20260331000385'), 'SK에어코어 DART']] }
        ]
      },
      profit2025: {
        unit: '억원', note: '2025년 각 사 별도 기준 (DART 감사보고서). 영업이익률은 계산값(INTERNAL). 에어프로덕츠코리아는 2024.10~2025.9',
        rows: [
          ['린데코리아', 11418, 2889, '25.3%', 2311],
          ['에어리퀴드 (DIG+에어리퀴드코리아 합산)', 11287, 776, '6.9%', 753],
          ['에어프로덕츠코리아', 7944, 1941, '24.4%', 1865],
          ['에어퍼스트', 6515, 928, '14.2%', 811],
          ['SK에어플러스', 3210, 740, '23.1%', 449]
        ]
      },
      awards: [
        ['SK하이닉스 청주 P&T7', '에어리퀴드 — 질소 설비 약 €2억 투자, 2027년 말 가동 (2026-06)', 'FACT', 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0'],
        ['SK하이닉스 청주 M15X', 'SK에어플러스 — 2025-06 ~ 2046-05 장기 공급 (보도)', 'REPORTED', 'https://www.thelec.kr/news/articleView.html?idxno=50958'],
        ['SK하이닉스 용인 1기 팹', 'SK에어플러스 — 클러스터 내 가스시설, 2,000억원 조달 추진 (보도)', 'REPORTED', 'https://dealsite.co.kr/articles/173946'],
        ['삼성 평택 P1~P4', '린데 — 8번째 온사이트 ASU 계약 (2025-04)', 'FACT', 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea'],
        ['삼성 평택 P5 (차세대 팹)', '에어프로덕츠 — 공급사 선정, 2028~2030 단계 가동 (2026-04)', 'FACT', 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-next-generation-semiconductor-fab-in-south-korea-302757497.html'],
        ['삼성 용인 국가산단', '가스 공급사 미발표', '', '']
      ],
      moves: [
        ['린데코리아', '삼성 평택 8번째 온사이트 ASU 계약 (2025-04). 국내 1위', 'FACT', 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea'],
        ['에어리퀴드 (+DIG)', 'DIG에어가스 인수 완료 (2026-01, 약 30억 유로·4.8조원) → 국내 1위로 올라섰다고 발표. 플랜트 60개·배관 220km 확보', 'FACT', 'https://www.airliquide.com/group/press-releases-news/2026-02-20/2025-record-performance-and-confident-its-transformation-dynamic-air-liquide-confirms-its-growth'],
        ['에어리퀴드 (+DIG) · 舊 DIG 실적', 'DIG에어가스 2025년 영업이익 -47% (원가·판관비 증가). 충주 이차전지 양극재용 ASU 신설', 'REPORTED', 'https://www.igasnet.com/news/articleView.html?idxno=30365'],
        ['에어프로덕츠코리아', '2024년 매각 추진 → 삼성 평택 P5 공사 중단·가격 차이로 멈춤. 2026-04 삼성 차세대 팹 공급사 선정', 'REPORTED', 'https://www.hankyung.com/article/2025011210231'],
        ['에어퍼스트', 'IMM PE가 컨티뉴에이션 펀드로 이관 (지분 가치 약 4.2조원, 2026-11 클로징 목표). 2035년 매출 2조원 목표. AF E&C가 반도체용 ASU 국산화 착수 (2026-08)', 'REPORTED', 'https://www.fnnews.com/news/202610061814040462'],
        ['포스코에어솔루션 (신규)', '2026-04 사명 변경 (포스코홀딩스 75.1%). 2026-06 광양 희귀가스(제논·크립톤·네온) 공장 준공, 삼성·SK하이닉스 공급 예정', 'REPORTED', 'https://ceoscoredaily.com/page/view/2026061714302336110']
      ]
    },

    /* ── ③ 글로벌 시장 ── */
    global: {
      headline: '세계 산업용가스 시장(약 1,100억~1,200억 달러)은 상위 5개사가 약 80%를 차지합니다. 상위 가스사는 가스 공급과 공기분리설비(ASU) 설계·제작을 함께 하는 수직계열 구조이고, 국내 상위 5개사 중 4개사가 글로벌 3대 그룹 소속입니다.',
      note: '회사마다 통화·결산월이 달라 각 사 발표 통화 그대로 표시합니다 (환산하지 않음).',
      companies: [
        { key: 'linde', name: '린데', hq: '영국·미국', fy: '2025년 (12월 결산)', sales: '약 340억 달러', salesNote: '조정 영업이익 101억 달러 (마진 29.8%)',
          elec: null, kr: '린데코리아', ev: 'FACT', src: 'https://www.businesswire.com/news/home/20260205319632/en/Linde-Reports-Full-Year-and-Fourth-Quarter-2025-Results' },
        { key: 'airliquide', name: '에어리퀴드', hq: '프랑스 파리', fy: '2025년 (12월 결산)', sales: '269억 4,000만 유로', salesNote: '영업이익률 20% 이상 · 가스·서비스 비중 97%',
          elec: '9%', elecNote: '2025 통합보고서 사업 비중', kr: '에어리퀴드코리아 · DIG에어가스', ev: 'FACT', src: 'https://www.airliquide.com/group/press-releases-news/2026-02-20/2025-record-performance-and-confident-its-transformation-dynamic-air-liquide-confirms-its-growth',
          src2: 'https://www.airliquide.com/2025-integrated-annual-report' },
        { key: 'airproducts', name: '에어프로덕츠', hq: '미국 앨런타운', fy: '2025 회계연도 (9월 결산)', sales: '약 120억 달러', salesNote: '전년 대비 1% 감소 · 조정 영업이익 29억 달러',
          elec: null, kr: '에어프로덕츠코리아', ev: 'FACT', src: 'https://www.sec.gov/Archives/edgar/data/0000002969/000000296925000051/exhibit99130sep25.htm' },
        { key: 'tnsc', name: '닛폰산소홀딩스', hq: '일본 도쿄', fy: '2026년 3월기', sales: '1조 3,596억 엔', salesNote: '+3.9% · 코어 영업이익 2,030억 엔 (전년 매출 1조 3,080억 엔)',
          elec: '약 30%', elecNote: '2026년 3월기 1분기 기준 외부 집계 (참고치)', kr: '국내 주요 법인 미확인', ev: 'REPORTED', src: 'https://www.gyokaidigest.com/companies/nippon-sanso-hd/report/2026-FY',
          src2: 'https://www.tipranks.com/news/company-announcements/nippon-sanso-holdings-reports-fy2025-financial-results-with-revenue-growth' },
        { key: 'messer', name: '메써', hq: '독일', fy: '2025년 (12월 결산)', sales: '약 45억 유로', salesNote: 'EBITDA 약 14억 유로 (마진 31%)',
          elec: null, kr: '국내 법인 미확인', ev: 'FACT', src: 'https://newsroom.messergroup.com/industrial-gases-specialist-messer-financial-year-2025--solid-business-performance-strong-balance-sheet-and-high-investments/' }
      ],
      owners: {
        note: '점유율은 2024년 매출 기준 (한국신용평가). 소유 관계는 각 사 발표·보도.',
        rows: [
          { key: 'linde', group: '린데', kind: '글로벌 1위 · 영국·미국', subs: [['린데코리아', 28.6]], ev: 'FACT' },
          { key: 'airproducts', group: '에어프로덕츠', kind: '글로벌 3위 · 미국', subs: [['에어프로덕츠코리아', 19.4]], ev: 'FACT' },
          { key: 'airfirst', group: 'IMM PE', kind: '사모펀드 (컨티뉴에이션 펀드 이관 중)', subs: [['에어퍼스트', 18.4]], ev: 'REPORTED' },
          { key: 'airliquide', group: '에어리퀴드', kind: '글로벌 2위 · 프랑스', subs: [['에어리퀴드코리아 + DIG에어가스', 17.5, '17.5%+']], ev: 'FACT' },
          { key: 'skairplus', group: 'SK그룹 (SK에코플랜트)', kind: '국내 대기업 계열', subs: [['SK에어플러스', 7, '7%대']], ev: 'FACT' }
        ]
      },
      market: [
        ['세계 시장 규모 (2025)', '약 1,139억~1,222억 달러 — 조사기관마다 다름 (유료 보고서 요약)', 'VERIFY', 'https://www.fortunebusinessinsights.com/pt/industry-reports/industrial-gases-market-101728'],
        ['집중도', '상위 5개사(린데·에어리퀴드·에어프로덕츠·메써·닛폰산소)가 약 80~84%', 'VERIFY', 'https://www.mordorintelligence.com/industry-reports/industrial-gas-market'],
        ['아시아태평양 비중', '약 37% (2025)', 'REPORTED', 'https://www.fortunebusinessinsights.com/pt/industry-reports/industrial-gases-market-101728'],
        ['한국 반도체 소재 시장', '2025년 112억 달러로 대만·중국에 이어 세계 3위 (세계 732억 달러)', 'FACT', 'https://www.semi.org/en/semi-press-release/global-semiconductor-materials-market-revenue-reaches-record-73.2-billion-dollars-in-2025-semi-reports']
      ],
      korea: {
        note: '한국 매출 비중은 국내 법인 매출 ÷ 그룹 매출로 계산한 값입니다 (INTERNAL, 1달러=1,400원 가정).',
        rows: [
          ['에어리퀴드', '약 3.3%', 'DIG 인수를 "Airgas 이후 10년 만의 큰 이정표"로 표현. 한국 시장 1위, 인력 두 배. 한국에 차세대 반도체용 몰리브덴 소재 공장 준공', 'FACT', 'https://www.airliquide.com/group/press-releases-news/2026-02-20/2025-record-performance-and-confident-its-transformation-dynamic-air-liquide-confirms-its-growth'],
          ['린데', '약 2.4%', '삼성 평택 8번째 온사이트 ASU', 'FACT', 'https://www.businesswire.com/news/home/20250429045093/en/Linde-to-Expand-Supply-of-Industrial-Gases-to-Samsung-in-South-Korea'],
          ['에어프로덕츠', '약 4.7%', '삼성 평택 차세대 팹 수주를 자사 반도체 분야 최대 투자로 발표 (2026-04)', 'FACT', 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-next-generation-semiconductor-fab-in-south-korea-302757497.html']
        ],
        scale: '린데 그룹 매출(약 47.6조원)은 SK에어플러스 단독 매출의 약 150배 (환율 1,300~1,500원이면 약 140~160배)'
      },
      trends: [
        ['수직계열 구조', '린데·에어리퀴드·에어프로덕츠는 계열 엔지니어링 조직이 ASU와 콜드박스를 직접 설계·제작합니다. 에어리퀴드는 첨단 소재(몰리브덴)까지 생산합니다.', 'FACT', ''],
        ['한국은 반도체 격전지', '린데(평택 8기 ASU), 에어프로덕츠(평택 차세대 팹), 에어리퀴드(DIG 인수·청주 P&T7)가 2025~2026년 한국 반도체 투자를 잇달아 발표했습니다.', 'FACT', ''],
        ['고객을 따라 해외로', '에어리퀴드는 2025년 독일·미국·싱가포르에서 반도체 가스 계약을 따냈습니다. SK에어플러스는 국내 사업만 확인됩니다.', 'FACT', 'https://www.airliquide.com/group/press-releases-news/2026-02-20/2025-record-performance-and-confident-its-transformation-dynamic-air-liquide-confirms-its-growth'],
        ['닛폰산소의 방향', '2026년 3월기 신규 중기 계획 "Next Innovation 2030"에서 산업가스 강화와 일렉트로닉스 확대를 제시했습니다 (보도).', 'REPORTED', 'https://www.gyokaidigest.com/companies/nippon-sanso-hd/report/2026-FY']
      ]
    },

    /* ── ④ SK에어플러스 강점·약점 ── */
    skairplus: {
      profile: [
        ['소속', 'SK에코플랜트 100% 자회사 (2024-11 최대주주 변경·사명 변경)', 'FACT', KIS],
        ['설립', '2007년 SKC와 일본 타이요닛산(현 닛폰산소 계열) 합작으로 울산에서 설립', 'FACT', KIS],
        ['주요 거점', '이천 · 울산 · 영주, 용인 클러스터 신규 시설 추진 (청주는 2025-11 SK에어코어로 분할)', 'FACT', KIS],
        ['매출', '3,210억원 (2025, 별도) · 영업이익 740억원', 'FACT', DART('20260331000487')],
        ['신용등급', '기업어음 A2- (SK그룹 유사시 지원 가능성 반영)', 'FACT', KIS],
        ['투자 계획', '2027년까지 CAPEX 약 9천억원 (청주 증설·용인 클러스터) — 상환전환우선주 1.3조원으로 조달 (2025-10·12 발행)', 'FACT', KIS]
      ],
      fin: {
        unit: '억원', ev: 'FACT', src: KIS, src2: DART('20260331000487'),
        cols: ['연도', '매출', '영업이익', '영업이익률', 'EBITDA', '총차입금', '부채비율'],
        rows: [
          ['2023', 2576, 653, '25.3%', 957, 3761, '203.5%'],
          ['2024', 3233, 910, '28.1%', 1282, 4317, '227.9%'],
          ['2025.9 누적', 2615, 632, '24.2%', null, 5052, '232.2%'],
          ['2025 연간', 3210, 740, '23.1%', null, null, null]
        ],
        note: '별도 기준. 2023~2025.9는 한국신용평가(2025-12-02), 2025 연간은 DART 감사보고서. 2025년 11~12월 청주·울산 탄산 사업은 SK에어코어로 빠짐 — SK에어코어 2개월(매출 354억·영업이익 83억)을 단순 합산하면 매출 약 3,565억(+10.3%), 영업이익 약 824억(-9.5%) (INTERNAL, 내부거래 미반영)'
      },
      customers: {
        year: '2025', ev: 'FACT', src: DART('20260331000487'),
        rows: [['SK하이닉스', 1174, 36.6], ['SK에너지', 618, 19.2], ['SK실트론', 194, 6.0], ['SK스페셜티 (계열 제외 전)', 78, 2.4], ['기타 SK 계열', 251, 7.8]],
        total: ['SK 계열 합계', 2314, 72.1],
        note: '2025년 감사보고서(별도) 주석 33 특수관계자 거래의 "매출 등" ÷ 매출액 3,210억원으로 계산한 비중(계산값). SK스페셜티는 2025년 중 특수관계 소멸, 소멸 전 거래만 포함. 기타 SK 계열에는 종속기업 SK에어코어(29억) 포함. 2025-11 분할로 청주·울산 탄산 사업 2개월분은 매출에서 빠짐. 2024년은 같은 기준으로 계열 합계 2,616억(80.9%), SK하이닉스 1,336억. 최소구매물량(MTOP) 계약'
      },
      history: [
        ['2007', 'SKC·타이요닛산(현 닛폰산소 계열) 합작으로 울산에서 설립', 'FACT'],
        ['2018', '타이요닛산 합작 지분 정리 (출처 미확인)', 'VERIFY'],
        ['2021-04', '영주 플랜트 인수', 'FACT'],
        ['2021-05', 'M14 Phase 2 설비 매각', 'FACT'],
        ['2022-10', 'M16 Phase 1·2 설비 매각 (약 1조원)', 'FACT'],
        ['2024-03', 'SK머티리얼즈리뉴텍(액체탄산·드라이아이스) 흡수합병', 'FACT'],
        ['2024-11', 'SK에코플랜트 100% 자회사 편입, 사명 SK에어플러스로 변경', 'FACT'],
        ['2025-10·12', '상환전환우선주 1.3조원 발행 (인수자 BIF V Vino Aggregator LP)', 'FACT'],
        ['2025-11', '물적분할로 SK에어코어 신설 (청주 가스, 울산 탄산·드라이아이스)', 'FACT']
      ],
      strengths: [
        ['업계 최상위 수익성', '2024년 영업이익률 28.1%, EBITDA 마진 39.7% — 린데코리아(2024 약 25%)와 비슷하거나 높음', 'FACT', KIS],
        ['SK하이닉스 장기 공급 계약', '최소구매물량(MTOP) 계약으로 수요가 줄어도 최소 매출 보장. 청주 M15X 2025-06 ~ 2046-05 장기 거래 (보도)', 'FACT', KIS],
        ['용인 클러스터 선점', 'SK하이닉스 용인 1기 팹 인접 가스시설 추진 (보도)', 'REPORTED', 'https://dealsite.co.kr/articles/173946'],
        ['투자 재원 확보', '상환전환우선주 1.3조원으로 2027년까지 CAPEX 약 9천억원 조달', 'FACT', KIS],
        ['국내 유일의 대기업 계열 일반가스사', '국내 상위사 대부분이 글로벌 그룹 또는 사모펀드 소유 (해석)', 'INTERNAL', '']
      ],
      weaknesses: [
        ['설비(콜드박스) 자체 조달 불가', 'ASU 설계·제작 조직이 없어 콜드박스를 외부에서 조달', 'INTERNAL', ''],
        ['고객 편중', '2025년 매출의 72.1%가 SK 계열, SK하이닉스 한 곳이 36.6% (2024년 80.9%·약 41%에서 낮아졌지만 SK스페셜티 계열 제외 영향 포함) — 성장이 SK하이닉스 신규 팹에 묶임', 'FACT', DART('20260331000487')],
        ['규모 격차', '점유율 7%대 · 2025 매출 3,210억원 (린데코리아 1조 1,418억원). 린데 그룹과는 약 150배 (계산값)', 'FACT', KIS],
        ['설비 소유 구조', '핵심 설비를 인프라 펀드에 매각(M16, 약 1조원)하고 공급을 이어가는 구조. 신평사도 사업 기반 변화를 지켜본다고 밝힘', 'FACT', KIS],
        ['해외 사업 없음', '국내 사업만 확인 — 글로벌 경쟁사처럼 고객을 따라 해외로 나가는 기반 부족 (해외 사업장 자료 미등록)', 'VERIFY', '']
      ],
      risks: [
        ['계열 수주 미보장', 'SK하이닉스 청주 P&T7 질소 설비를 에어리퀴드가 수주 (2026-06)', 'FACT', 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-south-korea-support-sk-hynixs-advanced-ai-memory-chip-0'],
        ['전력비', '원가 대부분이 동력비 — 2025년 이익 감소의 원인. 단가 전가 가능 여부가 관건', 'FACT', KIS],
        ['RCPS 부담', '전환을 막으려면 일정 수익률 보장·상환이 필요할 수 있음. 신평사는 부채 성격으로 판단', 'FACT', KIS],
        ['반도체 투자 사이클', '2024년 삼성 평택 P5 공사 중단 때 에어프로덕츠코리아 실적 전망과 매각이 함께 꺾인 전례', 'REPORTED', 'https://www.hankyung.com/article/2025011210231']
      ],
      vs: {
        cols: ['린데', 'SK에어플러스'],
        rows: [
          ['국내 매출 (2025)', '1조 1,418억원 · 점유율 28.6% (2024)', '3,210억원 · 점유율 7%대 (2024)'],
          ['영업이익률 (2025)', '25.3%', '23.1%'],
          ['ASU 설계·콜드박스 제작', '● 계열사 린데 엔지니어링이 직접', '✕ 외부 조달 (내부 판단)'],
          ['제작 거점', '독일 샬헨 · 중국 다롄', '없음'],
          ['글로벌 네트워크', '● 세계 1위 (그룹 매출 약 340억 달러)', '국내 사업만 확인'],
          ['반도체 고객', '삼성 평택 최대 공급사 (8기 ASU)', 'SK하이닉스 이천·청주·용인 (계열 비중 72.1%, 2025)'],
          ['신규 팹 대응', '설비를 직접 지어 일정·원가 주도', '외부 제작사 일정·가격에 의존 (내부 판단)']
        ]
      },
      impacts: [
        ['원가·일정 주도권 부족', '경쟁사는 계열 엔지니어링으로 설비를 직접 만들지만, SK에어플러스는 외부 제작사 일정과 가격에 따라 움직입니다.'],
        ['신규 팹 수주 경쟁력', '용인 등 신규 팹은 대형 공기분리설비를 빠르게 지어야 해서, 설비를 직접 만드는 경쟁사가 유리합니다. 이미 P&T7은 에어리퀴드가 가져갔습니다.'],
        ['운영·정비 기술 의존', '설계 기술이 없으면 효율 개선이나 큰 정비도 외부에 맡겨야 합니다. 원가의 대부분인 전력비를 줄일 수단도 제한됩니다.']
      ]
    },

    /* ── ⑤ 대응방안 (제안·의견) ── */
    proposal: {
      headline: '닛폰산소와 협업해 설비 조달 약점을 해소하고 신규 팹 수주 경쟁력을 확보',
      why: [
        ['설립 때부터의 인연', '2007년 SKC와 타이요닛산(현 닛폰산소 계열) 합작으로 설립된 회사 — 협력 경험이 있는 상대', 'FACT', KIS],
        ['ASU 자체 설계 기술', '1935년 일본 최초 공기분리설비 국산화, 자체 팽창터빈 기술 보유 (회사 자료)', 'FACT', 'https://tn-sanso.co.jp/Portals/0/resources/jp/rd/giho/pdf/41/tnscgiho41_01.pdf'],
        ['글로벌 4위 규모', '2026년 3월기 매출 1조 3,596억 엔 (보도)', 'REPORTED', 'https://www.gyokaidigest.com/companies/nippon-sanso-hd/report/2026-FY'],
        ['일렉트로닉스 확대 전략', '중기 계획 "Next Innovation 2030"에서 일렉트로닉스 확대 제시 (보도)', 'REPORTED', 'https://www.gyokaidigest.com/companies/nippon-sanso-hd/report/2026-FY'],
        ['국내 직접 경쟁 적음', '공개자료 기준 국내 주요 법인·반도체 현장 공급 실적 확인 안 됨 → 경쟁보다 협력 여지 (확인 필요)', 'VERIFY', '']
      ],
      options: [
        { name: '설비 공급 계약', what: '용인 등 신규 시설의 콜드박스·ASU를 닛폰산소에서 조달', effect: '단기 해결 · 일정 안정', level: '낮음' },
        { name: '기술 제휴', what: '설계 기술 이전·공동 엔지니어링으로 설계 역량 확보', effect: '중기 역량 확보', level: '중간' },
        { name: '공동 투자', what: '신규 팹 가스 공급 사업을 함께 투자·운영 (2007년 합작 구조 참고)', effect: '수주 확대 · 투자 부담 분산', level: '높음' }
      ],
      roadmap: [
        ['단기', '용인 시설 설비 조달 협의 · 단가·납기 비교'],
        ['중기', '공동 엔지니어링 · 운영·정비 기술 제휴'],
        ['장기', '신규 팹 공동 입찰·투자, SK하이닉스 해외 공장 동반 진출 검토']
      ],
      effects: ['설비 원가·납기 예측 가능성 향상', '신규 팹 입찰에서 설비 일정 제시 가능 — 에어리퀴드 등과 정면 경쟁 대비', '운영·정비 기술 내재화 기반 (전력비 절감 수단 확보)', '글로벌 파트너를 통한 해외 진출 발판'],
      risks: ['닛폰산소의 한국 사업 의지와 조건 — 공개자료로 확인 안 됨', '2018년 합작 정리 경위 확인 필요 (출처 미확인)', '설비 조달 단가·납기는 협상 전 비교 자료 필요', '기존 외부 제작사와의 관계·계약 확인 필요', '에어퍼스트도 AF E&C + 중국 G-gas로 ASU 국산화 착수 (2026-08 보도) — 경쟁사 대응 속도'],
      more: [
        ['차기 SK하이닉스 팹 수주 방어', '용인 이후 차기 신규 팹 — 공급사 미발표. 에어리퀴드와의 정면 경쟁에 대비한 가격·기술·납기 제안'],
        ['비계열 매출 목표 명시', '계열 비중 70%대(2025년 72.1%)를 단계적으로 낮추는 목표 (울산 권역 이차전지·석화, 희귀가스 공급망 제휴 등)'],
        ['전력비 전가 조항 점검', '신규·갱신 계약에서 동력비 연동 범위 확대'],
        ['RCPS 상환 시나리오', 'CAPEX 9천억원 가동으로 EBITDA가 늘어나는 시점과 상환 수익률 부담을 맞춰 보기'],
        ['분할 후 실적 함께 보기', '경영진 보고에는 SK에어플러스 + SK에어코어 합산 수치를 함께 제시']
      ]
    }
  };
})();

/* ── 사내 보고자료(2026-12) 반영분 ──
 * 원 자료: 사내 보고 슬라이드 "산업용 가스 업계 동향 (Global)", "당사 추진방향" — 근거 등급 INTERNAL(내부 자료)
 * 수치는 공개자료로 확인해 맞췄다. 확인한 값은 FACT/REPORTED, 슬라이드에만 있는 값은 INTERNAL, 확인 못 한 값은 '미확인'.
 * 원화 금액은 슬라이드의 내부 환산값(INTERNAL)이며 환율 기준은 슬라이드에 없음. */
(function () {
  const R = window.KR_REPORT;
  const DART = (no) => 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=' + no;
  const KIS = 'https://kisrating.com/fileDown.do?menuCd=R8&gubun=2&fileName=rs20251202-5.pdf';
  const LH = 'https://www.linde.com/about-us';
  const ALH = 'https://www.airliquide.com/stories/industry/our-innovation-journey-start-global-tech-player';
  const AL25 = 'https://www.airliquide.com/group/press-releases-news/2026-02-20/2025-record-performance-and-confident-its-transformation-dynamic-air-liquide-confirms-its-growth';
  const APH = 'https://www.airproducts.ca/company/history';
  const NSP = 'https://tn-sanso.co.jp/en/company/profile';
  const NSG = 'https://www.gyokaidigest.com/companies/nippon-sanso-hd/report/2026-FY';
  const AWH = 'https://the-shashi.com/en/tse/4088/';
  const AWF = 'https://www.gyokaidigest.com/en/industry/industrial-gases/2026-FY';
  const MSH = 'https://corporate.messergroup.com/historie';
  const MSF = 'https://newsroom.messergroup.com/industrial-gases-specialist-messer-financial-year-2025--solid-business-performance-strong-balance-sheet-and-high-investments/';
  const YDF = 'https://www.cbinsights.com/company/yingde-gases';

  /* ② 글로벌: 업계 동향 (사내 보고자료 요약) */
  R.global.industry = {
    headline: '전방시장 성장에 따른 산업용가스 수요 확대 및 On-site · 고부가가치 사업 중심의 시장 재편',
    items: [
      { t: '반도체 · AI · 우주 산업 성장에 따른 수요 확대', d: ['반도체 투자 확대에 따라 초고순도 산업용가스 수요 증가', '제조공정 고도화에 따라 가스 순도 및 품질관리 중요성 증대'] },
      { t: 'On-site 공급방식 확대 및 장기계약 강화', d: ['고객사 인근에 ASU를 건설·운영하는 On-site 모델 확대', '장기 공급계약을 통한 안정적 수요 확보'] },
      { t: '에너지 효율 및 전력비 절감 경쟁 심화', d: ['전력소비 비중이 높은 산업으로 전력비가 장기 운영원가에 영향', '고효율 압축기·터빈·열교환기 및 공정 최적화 기술 도입 확대'] },
      { t: '공급망 안정성 및 지역별 생산거점 확보', d: ['지정학적 리스크 및 물류 불확실성으로 핵심 공급망 중요성 증대', '글로벌 공급사와 현지 전문업체 간 전략적 제휴 및 인수합병 지속'] }
    ]
  };

  /* ② 글로벌: Global Player 표
   * 열: 기업(본사), 설립, 매출, 특성, 설비 조달. 각 칸 [내용, 등급, 출처] */
  R.global.players = [
    { name: 'Linde plc', hq: '영국', key: 'linde',
      founded: ['1879', 'FACT', LH], sales: ['약 340억 달러 (2025)', 'FACT', 'https://www.businesswire.com/news/home/20260205319632/en/Linde-Reports-Full-Year-and-Fourth-Quarter-2025-Results'], krw: '46조',
      trait: ['세계 1위 (매출) · 공기분리설비 4,000기 이상 공급 (회사 홈페이지. 일부 회사 자료는 3,000기 이상)', 'FACT', 'https://linde-engineering.com/en/process-plants/air-separation-plants/'],
      equip: ['자체 — 자회사 린데 엔지니어링', 'FACT', 'https://linde-engineering.com/about'] },
    { name: 'Air Liquide', hq: '프랑스', key: 'airliquide',
      founded: ['1902', 'FACT', ALH], sales: ['269억 유로 (2025)', 'FACT', AL25], krw: '39조',
      trait: ['2026-01 DIG에어가스 인수 완료 → 국내 1위로 올라섰다고 발표', 'FACT', AL25],
      equip: ['자체 — 에어리퀴드 E&C', 'FACT', 'https://cn.airliquide.com/en/about-us/our-activities/engineering-construction'] },
    { name: 'Air Products', hq: '미국', key: 'airproducts',
      founded: ['1940', 'FACT', APH], sales: ['약 120억 달러 (2025 회계연도)', 'FACT', 'https://www.sec.gov/Archives/edgar/data/0000002969/000000296925000051/exhibit99130sep25.htm'], krw: '16조',
      trait: ['플랜트 1,200기 이상 실적 (사내 보고자료, 공개자료 미확인)', 'INTERNAL', ''],
      equip: ['자체 — 설비 사업부 (상하이 차오징·미국 포트 매너티 공장)', 'FACT', 'https://www.airproducts.com/company/innovation/state-of-the-art-facilities'] },
    { name: 'Nippon Sanso', hq: '일본', key: 'tnsc',
      founded: ['1910', 'FACT', NSP], sales: ['1조 3,596억 엔 (2026년 3월기)', 'REPORTED', NSG], krw: '12조',
      trait: ['1935년 일본 최초 공기분리설비 국산화', 'FACT', 'https://tn-sanso.co.jp/Portals/0/resources/jp/rd/giho/pdf/41/tnscgiho41_01.pdf'],
      equip: ['자체 설계 기술 · 자체 팽창터빈 보유', 'FACT', 'https://tn-sanso.co.jp/gasequip/products/CryogenicBlastMachine'] },
    { name: 'Air Water', hq: '일본', key: 'airwater',
      founded: ['1929 (전신 홋카이산소)', 'REPORTED', AWH], sales: ['2026년 3월기 실적 공시 지연 (회계 의혹 조사) · 회사 전망 1조 1,500억 엔', 'REPORTED', AWF], krw: '10조',
      trait: ['가스·의료·에너지 복합 사업 (사내 보고자료)', 'INTERNAL', ''],
      equip: ['미확인'] },
    { name: 'Messer', hq: '독일', key: 'messer',
      founded: ['1898', 'FACT', MSH], sales: ['약 45억 유로 (2025)', 'FACT', MSF], krw: '7조',
      trait: ['세계 최대 가족기업 (사내 보고자료)', 'INTERNAL', ''],
      equip: ['미확인'] },
    { name: 'Yingde Gases', hq: '중국', key: 'yingde',
      founded: ['2001 (슬라이드 "200"은 오기로 판단, 확인 필요)', 'VERIFY', YDF], sales: ['미확인 (비상장) · 사내 보고자료 약 25억 달러', 'INTERNAL', ''], krw: '3.4조',
      trait: ['중국 최대 독립 가스사 (사내 보고자료)', 'INTERNAL', ''],
      equip: ['미확인'] },
    { name: 'SK에어플러스', hq: '한국', key: 'skairplus', sk: true,
      founded: ['2007 (SKC·타이요닛산 합작)', 'FACT', KIS], sales: ['3,210억원 (2025, 별도)', 'FACT', DART('20260331000487')], krw: '0.3조',
      trait: ['국내 점유율 7%대, 영업이익률 23.1%', 'FACT', DART('20260331000487')],
      equip: ['외부 조달 (자체 설계·제작 조직 없음)', 'INTERNAL', ''] }
  ];

  /* ④ SK하이닉스 산업용가스 Pool 구성 · 구조적 이해상충 (사내 보고자료) */
  R.skairplus.pool = {
    avl: [['linde', '린데'], ['airliquide', '에어리퀴드'], ['airproducts', '에어프로덕츠'], ['skairplus', 'SK에어플러스']],
    aml: [['linde', '린데 엔지니어링'], ['airliquide', '에어리퀴드 E&C'], ['airproducts', '에어프로덕츠 (장비사업부)'], ['tnsc', '닛폰산소', 'cand']],
    note: 'AVL: Approved Vendor List (산업용가스 공급) · AML: Approved Material List (ASU 패키지 공급) · 에어퍼스트는 편의상 그림에서 제외 (원 자료 기준)',
    items: [
      { t: 'Vendor 운영 체계', d: ['SK하이닉스는 AVL / AML 체계로 벤더를 관리하며, 산업용가스 입찰은 AVL 등재 5개사를 초청해 진행'] },
      { t: '구조적 이해상충 — 당사 vs Global Player (린데 / 에어리퀴드 / 에어프로덕츠)', d: ['Global Player는 자체 설비 공급 부문을 보유해, 당사의 경쟁사인 동시에 핵심설비 조달처인 구조적 이해상충 존재', '경쟁 관계로 인해 입찰 단계에서 투자비 산정 및 설비 사양 검토에 필요한 정보 확보 제한', '린데 엔지니어링과는 우호적 협력관계를 유지하나, 모회사 린데의 가스사업 참여 여부에 따라 설비 정보 확보 제한'] },
      { t: '공급 제한 현실화', d: ['에어리퀴드 E&C: M14~M16 프로젝트에 당사향 설비 공급, 금년 DIG 인수 및 국내 가스사업 본격화 이후 설비 공급 중단', '린데 엔지니어링 / 에어프로덕츠: Y2 프로젝트 추진 과정에서 모회사의 가스 입찰 참여에 따라 설비 정보 미제공'] }
    ]
  };

  /* ⑤ 구매팀 주요 추진사항 (사내 보고자료) */
  R.proposal.purchasing = {
    headline: '경쟁사의 핵심설비 공급 제한에 대응한 조달 독립성 확보 및 선제적 Sourcing을 통한 수주 · 수행 경쟁력 강화',
    items: [
      { t: '핵심설비 Vendor 다변화를 통한 경쟁사 의존도 완화', d: [['단기', '닛폰산소 독점공급권 확보를 통한 대체 조달망 구축'], ['중장기', '중국 내 반도체향 공급사 발굴 및 Vendor Pool 확대']] },
      { t: '상시 선제적 Sourcing을 통한 입찰 경쟁력 강화', d: [['', '입찰 前 핵심설비 견적 및 기술정보 확보 체계 구축'], ['', '전략적 협력관계 구축을 통한 가격·기술 경쟁력 확보'], ['', '직·간접 정보 수집 채널 다변화를 통한 시장 및 경쟁 정보 확보']] }
    ]
  };
})();

/* ── 사내 시장보고서 2026년 2분기(2026-07-01)·3분기(2026-10-07) 반영분 ──
 * 작성: SK에어플러스 마케팅담당 영업팀. 근거 등급은 기본 INTERNAL(사내 보고자료).
 * 보고서에 공개 출처가 있고 원문을 확인한 값은 FACT/REPORTED로 올렸다. 겹치는 내용은 3분기 값 우선.
 * 이미지에서 옮겨 적은 회사명·수치는 원 보고서와 대조 필요. */
(function () {
  const R = window.KR_REPORT;
  const CP_D = 'https://counterpointresearch.com/ko/insights/global-dram-and-hbm-market-share';
  const CP_N = 'https://counterpointresearch.com/ko/insights/global-nand-memory-market-share';
  const HX = 'https://news.skhynix.co.kr/fab-facility-investment-2026/';
  const SS = 'https://news.samsung.com/kr/%EC%82%BC%EC%84%B1-%EB%AF%B8%EB%9E%98-%EC%84%B1%EC%9E%A5-%EC%9C%84%ED%95%B4-2655%EC%A1%B0%EC%9B%90-%ED%88%AC%EC%9E%90';
  R.q = {
    asOf: '2026년 3분기 (사내 시장보고서 2026-10-07, 2분기 2026-07-01)',

    /* 1. 국내 산업가스 생산설비 (3분기, 사내 자료 · 철강 산업 Plant 제외) */
    capa: {
      total: 5727690, unit: 'Nm³/h',
      products: [['GN₂', 4152075, 72.5], ['GO₂', 1167850, 20.4], ['LN₂', 222947, 3.9], ['LO₂', 148363, 2.6], ['LAr', 36455, 0.6]],
      suppliers: [['linde', '린데', 1234128, 21.5], ['airliquide', '에어리퀴드', 1067763, 18.6], ['airproducts', '에어프로덕츠', 991757, 17.3], ['skairplus', 'SK에어플러스', 875085, 15.3],
        ['airfirst', '에어퍼스트', 793627, 13.9], ['', '그린에어', 331000, 5.8], ['', '고려아연', 284430, 5.0], ['', '코리아에어텍', 59520, 1.0], ['', '그 외 6개사', 90390, 1.6]],
      note: '사내 자료 기준 국내 산업가스 생산설비 합계(N₂·O₂·Ar, 철강 산업 Plant 제외). 상위 5개사 합계 496.4만 Nm³/h(86.6%). SK에어플러스는 15.3%로 4위, GN₂ 15.5%·LAr 약 10%. 매출 기준 점유율(한국신용평가 2024, 7%대)과는 기준이 다릅니다. 그 외 6개사: 에코프로이엠·덕양가스·한국특수가스·한국철강·한국유리·서울냉열 (이미지 판독, 대조 필요).'
    },

    /* 2. 3분기 수급 이슈 */
    supply: {
      head: '수도권·중부권 질소·산소 Bulk 공급 부족 — 온사이트 물량 증가·ASU 가동 차질·Plant 사고 등 병목',
      items: [
        { t: '수급 밸런스', d: ['8월 에어프로덕츠 평택공장 트립 발생 → 액체질소·액체산소 출하 통제, 9월 이후 재고 상황에 따라 출하 진행', '8월 린데 화성공장 트립, 9월 그린에어 당진 산소 배관 폭발 사고 (LO₂ 7,500 Nm³/h·LN₂ 7,500 Nm³/h 4~7주 정상 가동 못 함)', '10월 에어리퀴드 구미 1 Plant·SK인천석유화학 정비 (10/6~11/9), 에어리퀴드 구미 정비는 12월로 연기'] },
        { t: '신규 공급', d: ['코스모신소재 에어리퀴드 공급설비 시운전 중, 10월 정상 가동 목표 (GO₂ 12,000 Nm³/h)', '한국특수가스 새만금 ASU (GN₂ 7,000 · LN₂ 3,000 · LO₂ 3,000 · LAr 200 Nm³/h)'] },
        { t: '신규 수요', d: ['재세능원 충주 4공장 증설(50,400톤/년) 추진 → 중부권 양극재 생산·산업가스 수요 확대'] },
        { t: 'Bulk 시장', d: ['액화질소 수급 타이트: 일부 ASU 가동 차질에 여수·울산 남부권 공급 2~3% 감소, 일부 저장 시설 재고 15~20% 수준', '반도체 수요처는 온사이트·파이프라인 공급으로 흡수되는 비중이 커지는 추세'] }
      ]
    },

    /* 3. 경쟁사 동향 (2분기 신규 수주 + 3분기 동향) */
    awards: [
      ['에어리퀴드', 'SK하이닉스 청주 P&T7', 'N₂, CDA', '2026-06 발표, 온사이트 N₂, 2027년 말 공급 (투자 약 3,100억원)', 'FACT', 'https://airliquide.com/group/press-releases-news/2026-06-03/air-liquide-announces-milestone-investment-support-sk-hynix-new-advanced-packaging-facility-south-korea'],
      ['에어리퀴드', 'HPLS (현대제철·포스코 JV)', 'O₂, N₂, Ar', '2026-04 발표, 미국 루이지애나 제철소, 2028년 이후 공급 (투자 3.5억 달러)', 'INTERNAL', ''],
      ['에어리퀴드', '일본 반도체 제조사', 'N₂, O₂, Ar', '2026-04 발표, 일본 히로시마, 2028년 이후 공급 (투자 2억 유로)', 'INTERNAL', ''],
      ['에어프로덕츠', '삼성전자 평택', 'N₂, O₂, Ar, H₂', '2026-04 발표, P5 공급, 2028~2030 순차 가동', 'FACT', 'https://www.prnewswire.com/news-releases/air-products-to-expand-industrial-gas-supply-for-samsung-electronics-302746170.html'],
      ['에어리퀴드', 'SK하이닉스 미국 인디애나', '산업가스', '2026-07 발표, 첨단 패키징 공장 현장에 생산설비 2개, 1억 7천만 달러, 2028년 말 가동', 'INTERNAL', '']
    ],
    moves: [
      ['에어리퀴드', '3분기 움직임은 M&A로 확보한 국내 공급망 확대 → 반도체 고객 장기계약 확보 → 고객 인근 가스 생산설비 투자로 요약 (보고서 판단)'],
      ['에어프로덕츠', '9월 산업통상부·KOTRA가 밝힌 미국 기업 4개사 20억 달러 국내 투자에 포함 — 삼성 평택 P5 전용 산업가스 공급 인프라'],
      ['에어퍼스트', '8월 자회사 AF E&C가 중국 G-gas와 국내 반도체 특화 ASU 공동 개발 발표 (G-gas 기술·설계, AF E&C 엔지니어링·EPC)'],
      ['한국특수가스', '새만금 ASU 연내 완공 가시화 — 2차전지 고객사 신규 거점']
    ],
    invest: [
      ['포스코에어솔루션', '2024-11 착공 → 2026-05 준공', '1,420억원', '고순도 희귀가스(네온·제논·크립톤) — 준공했으나 가동 상황 미공개'],
      ['한국특수가스', '2024-07 착공 → 2026 준공', '1,000억원', '새만금산단 산업용 ASU 공급 시설 (2026-06 새만금 공장 인력 채용 중)'],
      ['케이엔디에너지 (판독 확인 필요)', '2024-06 착공 → 2026-04 준공', '2,185억원', '새만금 수소 공급 공장 42,000 Nm³/h, 완료 후 15년 단독 공급 · 2026-07 시운전'],
      ['참고', '', '', '네온은 러-우 전쟁 이후 국산화가 진행됐고, 반도체 업계 재활용 기술 도입으로 2024년 기준 재활용률 77% 수준 (보도 인용)']
    ],
    mna: [
      ['2025-09', '에어프로덕츠코리아', '약 1.5조원 (추정)', '2025-09 매각 착수 → 2025-12 예비입찰 → 2026-02 본입찰. 린데·에어퍼스트 등 참여했으나 가격 차이로 매각 잠정 철회'],
      ['2026-01', 'DIG에어가스', '약 4.8조원', '에어리퀴드가 지분 100% 인수 완료'],
      ['2026-04', '에어퍼스트', '에퀴티 1조원', '보유 중인 에어퍼스트를 컨티뉴에이션 펀드로 이관 (공개 보도는 지분 가치 약 4.2조원·2026-11 클로징 목표)']
    ],

    /* 4. 반도체 프로젝트 (2분기 표 + 3분기 투자 계획) — 반기 단위 일정표, 0 = 2026 상반기 … 11 = 2031 하반기 */
    projects: [
      { co: 'SK하이닉스', name: 'P&T7 (청주)', site: 'H4', sup: '에어리퀴드', ev: 'FACT', what: 'HBM 패키지·테스트 전용 · 20조원',
        rows: [['', [[0, 3, 'b', '2026-04 착공'], [3, 4, 'r', 'WT 2027-10 · WLP 2028-02']]]] },
      { co: 'SK하이닉스', name: '용인 Y1', site: 'H5', sup: 'SK에어플러스', ev: 'INTERNAL', what: '클린룸 6개 · D램·HBM',
        rows: [['1~3클린룸', [[0, 1, 'b', '준공'], [2, 2, 'r', '가동 2027-02']]], ['4~6클린룸', [[0, 3, 'b', '착공'], [4, 4, 'r', '가동 2028-03']]]] },
      { co: 'SK하이닉스', name: '용인 Y2', site: 'H5', sup: '보고서마다 다름 (SK에어플러스 / 미정)', ev: 'FACT', src: HX, what: '35.2조원 · HBM 등 차세대 D램',
        rows: [['', [[3, 6, 'b', '2027-07 착공'], [7, 7, 'r', '첫 클린룸 2029-06']]]] },
      { co: 'SK하이닉스', name: '청주 M17 (신규)', site: 'H7', sup: '미발표', ev: 'FACT', src: HX, what: '19.1조원 · 낸드',
        rows: [['', [[2, 5, 'b', '2027-02 착공'], [5, 5, 'r', '첫 클린룸 2028-12']]]] },
      { co: '삼성전자', name: '평택 P4', site: 'S3', sup: '에어퍼스트', ev: 'INTERNAL', what: '2층 클린룸 4개 · D램·HBM',
        rows: [['Ph1', [[0, 0, 'r', '가동 중']]], ['Ph2', [[0, 1, 'b', '장비 발주'], [2, 2, 'r', '2027 상반기']]], ['Ph3', [[0, 0, 'b', '장비 셋업'], [1, 1, 'r', '2026 하반기']]], ['Ph4', [[0, 1, 'b', '배관·전기 전환'], [2, 2, 'r', '2027 상반기']]]] },
      { co: '삼성전자', name: '평택 P5 Fab1', site: 'S4', sup: 'Structure1 린데 · Structure2 에어프로덕츠', ev: 'INTERNAL', what: '3층 클린룸 6개 · D램·HBM',
        rows: [['1클린룸', [[0, 4, 'b', '2026-04 착공'], [5, 5, 'r', '2028 하반기']]], ['2~6클린룸', [[0, 1, 't', '미정'], [4, 5, 'r', '2028 목표']]]] },
      { co: '삼성전자', name: '평택 P5 Fab2', site: 'S4', sup: 'Structure1 에어프로덕츠 · Structure2 미정', ev: 'INTERNAL', what: '3층 클린룸 · D램·낸드·파운드리',
        rows: [['1~6클린룸', [[0, 5, 'b', '2026-07 착공'], [6, 6, 'r', '2029-05 목표']]]] },
      { co: '삼성전자', name: '용인 국가산단 (Fab 6기)', site: 'S7', sup: '미발표', ev: 'INTERNAL', what: '도로·전력·용수 인프라',
        rows: [['1호기', [[1, 8, 'b', '2026-12 착공 목표'], [9, 9, 'r', '2030 하반기']]], ['2~6호기', [[0, 1, 't', '미정']]]] }
    ],
    capex: {
      hynix: [['용인 Y2', '35.2조원', 'HBM·차세대 D램, 연면적 약 112만㎡, Fab Open 2029-06', 'FACT', HX], ['청주 M17', '19.1조원', '낸드, 연면적 약 68만㎡, Fab Open 2028-12', 'FACT', HX],
        ['청주 P&T7', '20조원', 'HBM·AI 메모리 첨단 패키징, WT 2027-10 · WLP 2028-02', 'INTERNAL', ''],
        ['미국 인디애나', '40억 달러', '미국 최초 차세대 HBM 생산거점, Fab Open 2028-10', 'INTERNAL', '']],
      samsung: { total: '2,655조원 (기존 투자분 포함)', ev: 'REPORTED', src: SS,
        rows: [['천안·온양', '56조원 (삼성전자)', '최첨단 HBM Fab · HBM 첨단 패키징 거점'], ['아산', '67조원 (삼성디스플레이)', '차세대 스마트폰·XR용 디스플레이 생산기지'], ['구미', '19조원 (삼성전자)', '글로벌 제조 플랫폼·AI 휴머노이드 양산 라인'], ['기타', '삼성SDS·삼성물산·삼성전기·삼성SDI·삼성중공업', '해남 AI 데이터센터, 호남 태양광·그린수소, 부산 MLCC 등']] }
    },

    /* 5. 전방산업: 메모리 시장 (Counterpoint, 원문 확인) · 실적 */
    memory: {
      quarters: ['2025 2Q', '2025 3Q', '2025 4Q', '2026 1Q', '2026 2Q'],
      dram: [['삼성전자', [33, 33, 36, 38, 38]], ['SK하이닉스', [39, 33, 32, 29, 25]], ['마이크론', [22, 26, 22, 22, 24]], ['CXMT', [4, 5, 8, 8, 10]]],
      hbm: [['SK하이닉스', [64, 56, 57, 58, 50]], ['삼성전자', [15, 23, 22, 21, 33]], ['마이크론', [21, 21, 21, 21, 18]]],
      nand: [['삼성전자', [32, 32, 27, 29, 28]], ['SK하이닉스', [20, 18, 22, 18, 19]], ['키옥시아', [14, 16, 15, 14, 14]], ['마이크론', [13, 12, 13, 13, 15]], ['샌디스크', [12, 12, 13, 13, 11]], ['YMTC', [9, 10, 11, 13, 14]]],
      note: 'DRAM·HBM은 Counterpoint 원문과 일치 확인 (2025 3Q CXMT는 보고서 6%, 원문 5% → 원문 값 사용). NAND는 보고서 인용(Counterpoint) 값.',
      earn: { cols: ['', '2026 1Q', '2026 2Q', '2026 3Q(F)'],
        rows: [['삼성전자 DS 매출', '81.7조', '127.5조', '약 148조'], ['삼성전자 DS 영업이익', '53.7조', '89.2조', '약 100조'], ['SK하이닉스 매출', '52.5조', '79.3조', '약 95조'], ['SK하이닉스 영업이익', '37.6조', '60.5조', '약 74조']],
        note: '3Q(F)는 증권사 9월 보고서 평균 (사내 보고서 인용)' },
      head: '슈퍼사이클이 끌어올린 Fab 일정으로 가스 수요의 시간이 앞당겨짐 — DRAM 가격 상승은 3분기에도 이어졌고, 공급 부족은 2028년까지 지속 전망 (사내 보고서)'
    },

    /* 6. 비반도체 수요처 */
    nonsemi: [
      { t: '정유·석유화학', d: ['호르무즈 봉쇄(2026-02 이란 공습 이후)로 정유는 정제마진 호재, 석유화학은 원료비 폭등 악재', 'NCC 구조조정: 생산능력 1,293만t → 감축 −250만t, 샤힌 신규 +180만t → 1,224만t (여수 641→502, 대산 478→368, 울산 174→354)', 'S-OIL 샤힌: 2026-07 시운전, 2027-01 상업가동 목표 — 울산 공정·유틸리티용 질소·수소 등 대규모 가스 수요', '당사 고객 SKE·SKPIC·UAC·롯데이네오스 가동률 감산, SKE·UAC 불가항력 주장으로 당사와 협의 중 (2분기)'] },
      { t: '디스플레이', d: ['삼성디스플레이: 아산 A6 8.6세대 IT OLED 7월 양산, A7 신공장 67조원 (2027-02 착공, 2028 상반기 준공) → A6 램프업 질소 수요, A7 클린룸 가스 수요(2028~)', '현재 공급사: 삼성디스플레이 에어프로덕츠·린데, LG디스플레이 DIG에어가스 — DIG 설비 가동률 50% 수준이라 신규 공급선 수요는 크지 않을 전망', 'LG디스플레이: 파주 3조원 OLED 투자 (P9·P10·AP5 기존 공장 고도화)'] },
      { t: '이차전지', d: ['LFP 전환: 엘앤에프 대구(3,382억원, 3만t 2026 3Q 양산), 포스코퓨처엠 포항(5,000억원, 5만t) — 2027년까지 연 11만t', 'LFP는 산소 중심에서 질소 중심으로 수요 변화 (철 이온 산화 방지 위한 질소 분위기 제어)', '배터리 3사는 ESS 중심으로 전환 (LG에너지솔루션 북미 ESS, SK온 LFP ESS 9GWh 수주)'] },
      { t: '조선', d: ['LNG선 중심 수주 지속 — 삼성중공업 LNG선 6척 약 1.2조, 한화오션 LNG운반선 2척, VLCC·LNG·컨테이너선 41척 약 7.7조', '산업가스 관점: 신규 수요처 확대보다 높은 조선 가동률·고부가 전환에 따른 기존 공급선의 질소·산소 수요 증가'] },
      { t: '제약·바이오 (2분기)', d: ['삼성바이오로직스 송도 6공장 착공 (2032년까지 8조원), 롯데바이오로직스 송도 1공장 (2027년 12만ℓ), 셀트리온 송도 1공장 착공 (1.2조원)'] },
      { t: '정부 정책·SK그룹 (3분기)', d: ['산업용 지역별 전기요금제 설계 발표 (8/26 공청회) — 남부권 7~10%, 중부권 5~8% 인하 → 원가 개선', 'SK그룹 재편: SK에코플랜트·SK엔지니어링 흡수합병, SK이노베이션-SKIET 흡수합병, SK가스-SK어드밴스드 흡수합병, SK실트론 매각 본격화'] }
    ],
    plants: [
      ['이차전지', '포스코퓨처엠', '포항', '5,000억', '신규', 'LFP 양극재'], ['이차전지', '엘앤에프', '대구', '3,382억', '증설', 'LFP 양극재 3만t'], ['이차전지', '이수스페셜티케미컬', '울산', '1,000억', '증설', '황화리튬 (2026 내)'],
      ['이차전지', '효성첨단소재', '울산', '2,000억', '신규', '실리콘음극재'], ['반도체', '앰코코리아', '광주', '1조', '증설', '반도체 패키지 기판'], ['반도체', '앰코코리아', '송도', '2,700억', '신규', '패키징·테스트 (2027 상반기)'],
      ['반도체', '대덕전자', '시흥', '2,130억', '증설', '반도체 기판 (2027 하반기)'], ['디스플레이', '삼성디스플레이', '아산', '67조 (A7)', '신규', 'IT·XR OLED (2028 상반기)'], ['디스플레이', 'LG디스플레이', '파주', '1.1조', '보완', '애플향 부품설비'],
      ['바이오', '셀트리온', '송도', '1.2조', '증설', '4·5 CDMO 공장 (2030)'], ['바이오', '종근당', '시흥', '3,900억', '신규', '바이오의약품 연구센터 (2028)'], ['철강', '에이치브이엠', '서산', '500억', '증설', '니켈합금 3공장 (2027 하반기)']
    ],
    parks: {
      head: '국가첨단산업단지(2023-03 발표) 중 3분기 기준 단계 진입 6곳 — 용인 반도체만 착공 단계',
      stages: ['후보지 지정', '타당성 검증', '산단 승인', '착공'],
      rows: [['용인', '반도체', '약 2조', '완료', '완료', '진행 중', '2026-10 착공', '▲ 진행'], ['대구', '모빌리티·로봇', '약 1.8조', '완료', '진행 중', '보상 예정', '2030 이후', '▲ 단계 진입'],
        ['안동', '바이오', '3,465억', '완료', '완료', '2027 승인 목표', '2028 착공', '▲ 단계 진입'], ['완주', '수소에너지', '미정', '완료', '진행 중', '2027 승인 목표', '-', '▲ 단계 진입'],
        ['경주', '원자력', '3,966억', '신청 지연', '-', '2028 이후 보상', '-', '▼ 지연'], ['대전', '나노·반도체', '미정', '완료', '진행 중', '2030 이후 보상', '2035 이후', '▼ 지연'], ['창원', '방산·원자력', '약 1.5조', '재심의 대기', '-', '-', '2029 이후', '▼ 지연']]
    },

    /* 7. 웹 공개자료와 다른 점 */
    diffs: [
      ['SK에어플러스 점유율', '매출 기준 7%대 (한국신용평가 2024)', '설비 기준 15.3%, 4위 (사내 자료)', '기준이 달라 둘 다 표시'],
      ['삼성 평택 P5 공급사', '에어프로덕츠 (2026-04 회사 발표)', 'Fab1: 린데·에어프로덕츠 / Fab2: 에어프로덕츠·미정', '사내 자료는 Structure 단위'],
      ['용인 Y2 공급사', '정보 없음', '2분기 프로젝트 표 "SK에어플러스", 일정표 "미정"', '보고서 안에서도 다름'],
      ['포스코에어솔루션 준공', '2026-06 (보도)', '2026-05', ''],
      ['에어퍼스트 지분 이관', '지분 가치 약 4.2조원, 2026-11 클로징 목표 (보도)', '2026-04, 에퀴티 1조원', '지분 가치와 에퀴티 금액은 다른 개념일 수 있음'],
      ['에어프로덕츠코리아 매각', '2024년 추진 후 멈춤 (보도)', '2025-09 착수 → 2026-02 본입찰 → 잠정 철회', '사내 자료가 더 최신'],
      ['DRAM 2025 3Q CXMT', '5% (Counterpoint 원문)', '6%', '원문 값 우선']
    ]
  };

  /* ② 글로벌 동향, ④ 위험 요인에 추가 */
  R.global.trends.push(['고객의 해외 공장까지 수주', '에어리퀴드가 SK하이닉스 미국 인디애나 첨단 패키징 공장 현장에 생산설비 2개(1억 7천만 달러, 2028년 말 가동)를 짓기로 함 (사내 보고서 2026 3Q)', 'INTERNAL', '']);
  R.skairplus.risks.push(['계열 고객 이탈 가능성', 'SK실트론 매각 본격화 (사내 보고서 2026 3Q) — 2025년 매출의 6.0%(194억)를 차지하는 계열 고객', 'INTERNAL', '']);
  R.skairplus.risks.push(['울산 석화 고객 감산', 'SKE·SKPIC·UAC·롯데이네오스 가동률 감산, SKE·UAC 불가항력 주장으로 협의 중 (사내 보고서 2026 2Q). 반면 S-OIL 샤힌(2027-01 상업가동)은 울산 신규 수요', 'INTERNAL', '']);
  R.skairplus.strengths.push(['설비 기준 국내 4위', '국내 산업가스 생산설비 875,085 Nm³/h, 점유율 15.3% (사내 자료 2026 3Q) — 매출 순위(7%대)보다 높음', 'INTERNAL', '']);
})();
