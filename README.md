# 정년퇴직 D-2년 AI 학습·수익화 마스터 허브

회사(Microsoft Copilot Studio)와 집(Google Antigravity) 투트랙 학습을 2년간 체계적으로 관리하고, 정년퇴직 후 AI 수익화 파이프라인으로 연결하기 위한 개인 홈페이지입니다.

## 바로 열어보는 방법
1. **가장 쉬운 방법**: `index.html` 파일을 더블클릭하면 브라우저에서 바로 실행됩니다.
2. **로컬 웹서버로 실행하기**: PowerShell에서 아래 명령어를 실행한 뒤 `http://localhost:8095/ai-retirement-roadmap/` 에 접속합니다.
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\serve.ps1
   ```
   (`serve.ps1`은 상위 `Antigravity Works` 폴더를 루트로 서빙하므로 `내 포트폴리오` 탭에서 기존 실습작인 `fukuoka-trip-2026`, `jungsi-2027-simulator` 링크도 그대로 열립니다.)

## 주요 구성
- `index.html`: 홈페이지 화면 구조 및 입력 모달
- `styles.css`: 폰트, 트랙 배지, 다크/라이트 모드 스타일
- `data.js`: 2년(Phase 1~8) 로드맵, 주간 루틴, 초기 포트폴리오·수익화 아이디어·유튜브 리소스 데이터
- `app.js`: 진행률 계산, Chart.js 시각화, CRUD, `localStorage` 자동 저장 및 JSON 백업/복원

## 데이터 백업 및 온라인 공개 팁
- 브라우저 캐시를 지우거나 다른 PC로 옮길 때는 우측 상단 `⋮` 메뉴 → **JSON 백업 내보내기**를 이용하세요.
- 추후 GitHub 저장소에 이 폴더를 올리고 **GitHub Pages**를 켜면 스마트폰에서도 언제든 접속하는 나만의 공개 홈페이지로 활용할 수 있습니다.
