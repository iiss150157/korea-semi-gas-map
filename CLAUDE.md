# 작업 안내 (Claude용)

## 언어
- 사용자 응답·요약·버튼·진행 메시지는 모두 **한국어**.

## 프로젝트
- `korea-semi-gas-map/`: 한국 반도체(삼성전자·SK하이닉스) × 산업용가스 공급사 연계맵 (Leaflet, 정적 웹페이지)
  - `index.html`, `css/style.css`, `js/app.js`
  - `data/kr-data.js`: 수요처·공급 거점·공급 연계·시장 자료
  - `data/kr-coldbox.js`: 콜드박스 제조사, 사이트별 제조사(추정), SK에어플러스 과제·닛폰산소 협업 제안
  - `data/kr-provinces.js`: 시·도 경계 (수정 안 함)
- `한국_반도체_산업용가스_연계맵.html`: 위 파일을 하나로 묶은 단일 HTML (배포·공유용)
- `저장본_2026-12-08/`: 정리 md + 당시 단일 HTML 저장본
- `SK에어플러스_경영진보고_웹플랫폼_ClaudeCode_요구사항.md`: 원 요구사항

## 원칙
- 수치·사실을 지어내지 않는다. 확인 못 한 값은 "자료 미등록" / "미확인".
- 모든 항목에 출처 URL과 근거 등급(FACT / REPORTED / VERIFY / INTERNAL)을 단다.
- 제안·의견은 사실과 구분해 "제안·의견"으로 표시한다.
- 민감 정보를 외부 서비스로 보내지 않는다.

## 단일 HTML 다시 묶기
`index.html`의 `<link rel="stylesheet" href="css/style.css"/>`를 `<style>`로, 각 `<script src="data/..." / "js/app.js">`를 인라인 `<script>`로 바꿔 `한국_반도체_산업용가스_연계맵.html`(UTF-8, BOM 없음)로 저장한다.
대상 스크립트 순서: `data/kr-provinces.js`, `data/kr-data.js`, `data/kr-coldbox.js`, `js/app.js`.

```bash
python3 - <<'PY'
import pathlib
r = pathlib.Path('korea-semi-gas-map')
h = (r/'index.html').read_text(encoding='utf-8')
h = h.replace('<link rel="stylesheet" href="css/style.css"/>', '<style>\n' + (r/'css/style.css').read_text(encoding='utf-8') + '\n</style>')
for p in ['data/kr-provinces.js', 'data/kr-data.js', 'data/kr-coldbox.js', 'js/app.js']:
    h = h.replace(f'<script src="{p}"></script>', '<script>\n' + (r/p).read_text(encoding='utf-8') + '\n</script>')
pathlib.Path('한국_반도체_산업용가스_연계맵.html').write_text(h, encoding='utf-8')
PY
```

## 로컬 미리보기
- Windows: `한국_반도체_가스맵_열기.bat` (localhost:8765)
- 그 외: `cd korea-semi-gas-map && python3 -m http.server 8765`
