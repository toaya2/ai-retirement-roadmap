// 정년퇴직 D-2년 AI 학습·수익화 마스터 플래너 초기 데이터
window.AI_PLANNER_DATA = {
  STORAGE_KEY: 'ai_retirement_roadmap_v2',

  DEFAULT_PROFILE: {
    title: '정년퇴직 D-2년 AI 올인 · 수익화 마스터 허브',
    subtitle: '회사(Copilot Studio) + 집(Google Antigravity) 투트랙으로 만드는 제2의 커리어',
    startDate: '2026-12-10',
    retirementDate: '2028-12-10',
    weeklyGoalMinutes: 420 // 주 7시간 (평일 1시간 x 5 + 주말 2시간)
  },

  WEEKLY_ROUTINES: [
    { id: 'r_mon', day: '월', track: '회사 · Copilot Studio', title: '반복 업무 1건을 에이전트/프롬프트로 개선해보기 (20분)', done: false },
    { id: 'r_tue', day: '화', track: '집 · 강의/개념', title: '양실장 바이브코딩대학 또는 AI 핵심 강의 1편 수강 & 메모 (45분)', done: false },
    { id: 'r_wed', day: '수', track: '집 · Antigravity', title: 'Antigravity로 개인 홈페이지·미니앱 기능 1개 직접 개선 (60분)', done: false },
    { id: 'r_thu', day: '목', track: '트렌드 · 리서치', title: 'AI 신기술/수익화 사례 2건 조사 후 아이디어 보드에 기록 (40분)', done: false },
    { id: 'r_fri', day: '금', track: '주간 정리', title: '회사·집에서 해결한 문제 1건을 일반화해 학습 일지/글감으로 정리 (30분)', done: false },
    { id: 'r_sat', day: '토', track: '주말 집중 실습', title: 'Antigravity 프로젝트 빌드 또는 쇼츠·콘텐츠 파일럿 제작 (90분)', done: false },
    { id: 'r_sun', day: '일', track: '주간 회고', title: '이번 주 달성률 점검 및 다음 주 핵심 과제 3개 선정 (30분)', done: false }
  ],

  DEFAULT_PHASES: [
    {
      id: 'p1',
      year: 1,
      quarter: '1~3개월',
      period: '2026.12 ~ 2027.02',
      title: 'Phase 1. 바이브코딩 문해력 & Antigravity 개인 홈 기지 구축',
      goal: '코드를 암기하지 않고 웹 구조(화면·로직·데이터·배포)를 이해하며, Antigravity와 Copilot Studio의 기초 체력을 단단히 다지기',
      channels: ['양실장의 바이브코딩대학', '조코딩 JoCoding'],
      memo: '이미 LLM 기본서 3권, 생성형 AI 1년+, Copilot Studio 실적 리포트 제작, Antigravity 미니앱 제작 경험이 있습니다! 이 강점을 연결해 "기획→지시→검수→배포" 루프를 완전히 몸에 익히는 시기입니다.',
      tasks: [
        { id: 't1_1', track: '기초', title: '양실장의 바이브코딩대학 기초·뿌리강의 완강 (프론트·백엔드·DB·배포 구조 이해)', note: '문법 암기 X, AI가 짠 코드의 역할과 폴더 구조 읽는 눈 기르기', done: false },
        { id: 't1_2', track: 'Antigravity', title: 'Google Antigravity로 개인 홈페이지 허브 구축 및 GitHub Pages/Vercel 무료 배포', note: '내 컴퓨터(로컬)를 넘어 인터넷 주소로 누구나 접속할 수 있게 첫 공개', done: false },
        { id: 't1_3', track: 'Antigravity', title: 'AI에게 명확한 요구사항(PRD)으로 수정·디버깅 지시하는 프롬프트 패턴 10개 정리', note: '화면 캡처/오류 메시지 전달법, 단계별 분할 요청 습관화', done: false },
        { id: 't1_4', track: 'Copilot Studio', title: '회사 Copilot Studio 실적 리포트 에이전트 고도화 및 설계 원리 개인 노트화', note: '사내 기밀은 철저히 제외하고 입력→지식검색→출력 구조만 일반화해 기록', done: false }
      ]
    },
    {
      id: 'p2',
      year: 1,
      quarter: '4~6개월',
      period: '2027.03 ~ 2027.05',
      title: 'Phase 2. 데이터·API 연동 & 실전 에이전트 설계 심화',
      goal: '정적 웹페이지를 넘어 외부 API·클라우드 DB가 연동되는 실용 웹앱과 다단계 업무 에이전트를 직접 완성하기',
      channels: ['일잘러 장피엠', '양실장의 바이브코딩대학', '홍정모 (HongLab)'],
      memo: '이 단계를 통과하면 "혼자서 실사용 가능한 웹 서비스와 업무 자동화 에이전트를 모두 만들 수 있는 수준"에 도달합니다.',
      tasks: [
        { id: 't2_1', track: '기초', title: 'LLM 실전 아키텍처 정리 (프롬프트 · RAG · Tool Calling · MCP · 멀티 에이전트)', note: '완독한 LLM 기본서 3권의 개념을 최신 에이전트 구조와 연결', done: false },
        { id: 't2_2', track: 'Antigravity', title: 'API 키·환경변수 개념 익히고 Supabase 또는 Google Sheets 연동 웹앱 1개 제작', note: 'PC와 스마트폰 어디서나 데이터가 동기화되는 나만의 웹앱 구현', done: false },
        { id: 't2_3', track: 'Copilot Studio', title: 'Copilot Studio + Power Automate 연동으로 사내 반복 보고/자료 취합 자동화 1건 구축', note: '현업 문제를 해결하며 퇴직 후 기업/소상공인 컨설팅 사례(방법론) 축적', done: false },
        { id: 't2_4', track: 'Antigravity', title: 'Antigravity 기반 실생활/취미/업무 도우미 미니 웹앱 2개 추가 완성 및 포트폴리오 등록', note: '기존 후쿠오카 여행앱·정시 시뮬레이터처럼 실제 문제를 푸는 앱 중심', done: false }
      ]
    },
    {
      id: 'p3',
      year: 1,
      quarter: '7~9개월',
      period: '2027.06 ~ 2027.08',
      title: 'Phase 3. AI 멀티모달 콘텐츠 & 자동화 파이프라인 구축',
      goal: '퇴직 후 수익화의 엔진이 될 콘텐츠 제작(텍스트·이미지·영상·음성)과 리서치 자동화 공정을 하나의 시스템으로 묶기',
      channels: ['퇴사한아빠', '일잘러 장피엠', '오빠두엑셀'],
      memo: '수익화는 "실력"뿐 아니라 "알리는 채널"이 필수입니다. 내 학습 과정 자체가 최고의 콘텐츠가 됩니다.',
      tasks: [
        { id: 't3_1', track: '수익화', title: '유튜브 쇼츠/블로그 대본·후킹 문구 생성용 커스텀 AI 지침(Gem/GPTs/Skills) 제작', note: 'ChatGPT·Gemini·Perplexity 1년+ 사용 노하우를 재사용 가능한 템플릿화', done: false },
        { id: 't3_2', track: '수익화', title: 'AI 이미지·영상·음성(TTS)·자막 생성 툴 비교 테스트 및 나만의 주력 조합 확정', note: '월 구독 비용 대비 효율이 가장 높은 2~3개 핵심 툴 선정', done: false },
        { id: 't3_3', track: 'Antigravity', title: 'Antigravity로 나만의 콘텐츠 기획·대본·프롬프트 관리 전용 웹 툴 제작', note: '내가 매일 쓰는 도구를 직접 만들며 향후 유료 템플릿/SaaS 씨앗 확보', done: false },
        { id: 't3_4', track: '수익화', title: '정년퇴직 후 수익화 3대 트랙(콘텐츠 / 마이크로 웹앱 / AI 교육·컨설팅) 장단점 비교표 작성', note: '내 성향·체력·현업 강점에 가장 잘 맞는 주력 1개 + 보조 1개 선정', done: false }
      ]
    },
    {
      id: 'p4',
      year: 1,
      quarter: '10~12개월',
      period: '2027.09 ~ 2027.11',
      title: 'Phase 4. 공개 파일럿 실험 & 1년 차 포트폴리오 완성',
      goal: '완벽주의를 버리고 실제 세상에 콘텐츠 10편과 무료 웹앱 1개를 공개해 시장 반응을 데이터로 검증하기',
      channels: ['조코딩 JoCoding', '퇴사한아빠'],
      memo: '1년 차가 끝날 때 "공부만 한 사람"이 아니라 "직접 만든 웹앱 5개+와 공개 콘텐츠 10편+을 가진 실전가"가 되는 것이 목표입니다.',
      tasks: [
        { id: 't4_1', track: '수익화', title: '콘텐츠 채널(유튜브 쇼츠/블로그/뉴스레터 중 택1) 니치 주제 확정 및 파일럿 10편 제작', note: '주제 예시: "비개발자 시니어의 AI 실전", "직장인 Copilot·AI 업무자동화 60초 팁"', done: false },
        { id: 't4_2', track: 'Antigravity', title: '가장 반응 좋을 만한 바이브코딩 실용 웹앱 1개를 외부에 무료 공개하고 피드백 수집', note: '지인·커뮤니티 10명 이상에게 사용 요청 후 불편 사항 3가지 개선', done: false },
        { id: 't4_3', track: 'Copilot Studio', title: '회사 에이전트 활용 경험을 일반화한 "비개발자 업무 자동화 가이드(전자책/강의 목차)" 초안 작성', note: '정년 후 중장년·직장인·소상공인 대상 교육/전자책의 원고 뼈대 완성', done: false },
        { id: 't4_4', track: '기초', title: '1년 차 학습 총결산 회고 및 2년 차 수익화 집중 트랙 최종 확정', note: '파일럿 조회수·클릭률·제작 피로도 데이터를 근거로 의사결정', done: false }
      ]
    },
    {
      id: 'p5',
      year: 2,
      quarter: '13~15개월',
      period: '2027.12 ~ 2028.02',
      title: 'Phase 5. 퍼스널 브랜드 정식 런칭 & 90일 공개 루틴',
      goal: '정년퇴직 D-1년! 정기 발행 90일 챌린지로 초기 팬층과 트래픽을 확보하고 데이터로 포맷 최적화하기',
      channels: ['조코딩 JoCoding', '일잘러 장피엠', '오빠두엑셀'],
      memo: '직장 재직 중이므로 회사 겸업 규정을 미리 확인하고, 이 시기는 무리한 상업 활동보다 "신뢰와 오디언스(구독자·이메일·홈페이지 방문자)" 축적에 집중합니다.',
      tasks: [
        { id: 't5_1', track: '수익화', title: '주 3회 이상 정기 콘텐츠 발행 90일 챌린지 실행 (누적 40편+)', note: '"정년 앞둔 현업 전문가의 AI 도전기"라는 진정성 있는 스토리 활용', done: false },
        { id: 't5_2', track: '기초', title: '콘텐츠 성과 분석 시트/대시보드 구축 (초반 이탈률·완시율·유입 키워드 추적)', note: 'Copilot Studio·엑셀 분석 감각을 콘텐츠 데이터에 적용', done: false },
        { id: 't5_3', track: 'Antigravity', title: '개인 홈페이지에 대표 프로젝트·AI 칼럼·뉴스레터/구독 연결 섹션 고도화', note: '모든 SNS/유튜브 트래픽이 결국 내 개인 홈페이지로 모이는 구조 완성', done: false }
      ]
    },
    {
      id: 'p6',
      year: 2,
      quarter: '16~18개월',
      period: '2028.03 ~ 2028.05',
      title: 'Phase 6. 수익화 상품 MVP (웹앱·템플릿·전자책) 검증',
      goal: '내 구독자·시청자의 실제 문제를 해결하는 첫 번째 디지털 상품(웹툴/템플릿/전자책)을 완성하고 수요 검증하기',
      channels: ['양실장의 바이브코딩대학', '조코딩 JoCoding'],
      memo: '작게 만들고 빨리 검증하세요. 처음부터 완벽한 SaaS보다 "프롬프트·에이전트 템플릿 + 미니 웹앱 + 가이드 PDF" 조합이 실패 확률이 낮습니다.',
      tasks: [
        { id: 't6_1', track: 'Antigravity', title: '수요가 확인된 주제로 마이크로 웹앱 MVP 또는 디지털 템플릿 패키지 1호 완성', note: '예: 시니어/직장인용 AI 업무 계산기·리포트 생성기·프롬프트 키트', done: false },
        { id: 't6_2', track: '수익화', title: '무료 리드 마그넷(무료 웹툴/요약 PDF) 배포로 관심 고객 리스트(이메일/오픈채팅) 구축', note: '최소 50~100명의 진성 관심자 확보 목표', done: false },
        { id: 't6_3', track: '수익화', title: '초기 베타 테스터 피드백 2회 반영 및 유료화 가격·구성안(결제 수단 포함) 설계', note: '크몽·탈잉·검로드·Lemon Squeezy·토스페이먼츠 등 플랫폼 비교', done: false }
      ]
    },
    {
      id: 'p7',
      year: 2,
      quarter: '19~21개월',
      period: '2028.06 ~ 2028.08',
      title: 'Phase 7. 수익 파이프라인 다각화 & 퇴직 전환 준비',
      goal: '단일 수익원에 의존하지 않도록 3트랙(콘텐츠·디지털 상품·강의/컨설팅) 연결 구조와 사업 준비 마무리하기',
      channels: ['퇴사한아빠', '일잘러 장피엠'],
      memo: '정년퇴직 3~6개월 전! 퇴직 직후 공백 없이 활동할 수 있도록 포트폴리오, 제안서, 사업자·세무 계획을 정비합니다.',
      tasks: [
        { id: 't7_1', track: '수익화', title: '쇼츠/단문 유입을 신뢰로 연결하는 심화 롱폼·블로그·케이스 스터디 4편 제작', note: '단순 조회수가 아니라 "이 사람에게 배우고/사고 싶다"는 전문성 구축', done: false },
        { id: 't7_2', track: 'Copilot Studio', title: '직장인·중장년·소상공인 대상 AI/Copilot 업무자동화 강의안·컨설팅 제안서 완성', note: '지자체/평생교육원/기업 특강/1:1 코칭 등 오프라인+온라인 채널 리스트업', done: false },
        { id: 't7_3', track: '수익화', title: '퇴직 후 1인 사업자 등록·세무·고정비·목표 월수익(예: 월 100→300만원) 재무 계획 수립', note: '재직 중 겸업 규정 준수 범위 재점검 및 퇴직 직후 수익 계정 전환 체크리스트', done: false }
      ]
    },
    {
      id: 'p8',
      year: 2,
      quarter: '22~24개월',
      period: '2028.09 ~ 2028.11',
      title: 'Phase 8. 운영 AI 자동화 & 정년퇴직 후 즉시 런칭 체제 완성',
      goal: '반복 제작·운영 공정의 70% 이상을 AI 에이전트에 위임하고, 퇴직 다음 날부터 바로 가동할 제2의 커리어 시스템 완공',
      channels: ['일잘러 장피엠', '양실장의 바이브코딩대학'],
      memo: '2년 올인 완주 구간! 체력 소모 없이 오래 지속할 수 있는 "1인 AI 스튜디오" 운영 시스템을 완성합니다.',
      tasks: [
        { id: 't8_1', track: 'Antigravity', title: '콘텐츠 리서치·초안·자막·홈페이지 업데이트 공정의 70% 이상 AI 자동화 워크플로우 정착', note: '혼자서도 주 15~20시간 투입으로 꾸준히 운영 가능한 지속 가능성 확보', done: false },
        { id: 't8_2', track: '수익화', title: '성과가 가장 좋은 수익 파이프라인 1~2개 선정 및 유료 상품/강의 정식 런칭 준비 완료', note: '개인 홈페이지에 공식 서비스 소개·결제/문의 링크 최종 점검', done: false },
        { id: 't8_3', track: '기초', title: '2년 학습·구축 성과 총정리 리포트 및 "퇴직 후 첫 100일 실행 계획" 확정', note: '성공적인 정년퇴직과 제2의 AI 크리에이터·컨설턴트 커리어 시작!', done: false }
      ]
    }
  ],

  DEFAULT_PORTFOLIO: [
    {
      id: 'proj_roadmap',
      title: '정년퇴직 D-2년 AI 학습·수익화 마스터 허브',
      tool: 'Google Antigravity',
      category: '개인 홈페이지',
      status: '운영중',
      link: './index.html',
      desc: '2년 AI 학습 로드맵, 주간 루틴, 학습 일지, 포트폴리오, 수익화 아이디어를 한곳에서 관리하는 개인 홈 기지.'
    },
    {
      id: 'proj_fukuoka',
      title: '2박 3일 후쿠오카 여행 일정 웹앱',
      tool: 'Google Antigravity',
      category: '바이브코딩 실습작',
      status: '완성',
      link: '../fukuoka-trip-2026/index.html',
      desc: 'Antigravity 실습으로 제작한 맞춤형 여행 일정·현지 회화 제시 모달·체크리스트 웹앱.'
    },
    {
      id: 'proj_jungsi',
      title: '2027 정시 시뮬레이터 웹앱',
      tool: 'Google Antigravity',
      category: '바이브코딩 실습작',
      status: '완성',
      link: '../jungsi-2027-simulator/index.html',
      desc: '데이터 구조(data.js)와 계산 로직(app.js)을 분리해 구현한 인터랙티브 시뮬레이터 웹앱.'
    },
    {
      id: 'proj_copilot',
      title: '사내 업무 실적 리포트 AI 에이전트',
      tool: 'Copilot Studio',
      category: '업무 에이전트',
      status: '운영중',
      link: '',
      desc: '회사에서 Microsoft Copilot Studio로 직접 구축·활용 중인 업무 실적 리포트 에이전트 (사내 전용, 일반화 노하우 자산화 예정).'
    }
  ],

  DEFAULT_LOGS: [
    {
      id: 'log_init_1',
      date: '2026-12-10',
      minutes: 60,
      phaseId: 'p1',
      category: '집 · Antigravity',
      content: '정년퇴직 D-2년 AI 학습·수익화 마스터 로드맵 수립 완료. 회사 Copilot Studio 경험과 집 Antigravity 홈페이지 실습을 통합 관리할 웹 허브 세팅.'
    }
  ],

  DEFAULT_IDEAS: [
    {
      id: 'idea_1',
      title: '현업 30년차의 AI·Copilot 업무자동화 60초 쇼츠 채널',
      type: '콘텐츠 · 유튜브 쇼츠',
      status: '기획중',
      revenue: '유튜브 광고 + AI 툴 제휴 + 전자책/템플릿 유입',
      desc: '비개발자 직장인·중장년층 눈높이에서 ChatGPT, Gemini, Copilot Studio, Antigravity 실전 활용법을 1분 쇼츠로 전달.'
    },
    {
      id: 'idea_2',
      title: '비개발자·시니어용 바이브코딩 미니 웹앱 & 템플릿 스토어',
      type: '바이브코딩 웹앱/템플릿',
      status: '아이디어',
      revenue: '디지털 템플릿 판매 / 미니 SaaS 구독',
      desc: '여행 플래너, 은퇴 자금/생활비 계산기, 쇼츠 대본 생성기 등 실생활 밀착형 웹앱을 Antigravity로 제작해 무료 배포 후 맞춤형 템플릿/유료 기능 확장.'
    },
    {
      id: 'idea_3',
      title: '중소기업·직장인·평생교육원 대상 AI 에이전트(Copilot) 실무 강의 & 전자책',
      type: '강의 · 컨설팅 · 전자책',
      status: '아이디어',
      revenue: '강의료 / 전자책(크몽·교보문고) / 소상공인 업무자동화 셋업 컨설팅',
      desc: '회사에서 Copilot Studio로 실적 리포트 에이전트를 구축한 실전 경험을 일반화하여 "코딩 없이 우리 팀 업무 에이전트 만들기" 교육 상품화.'
    }
  ],

  DEFAULT_YT_CHANNELS: [
    {
      id: 'ch_yang',
      channelId: 'UCKdKdx5-eLZUmAgsdvxkKiA',
      title: '양실장의 바이브코딩대학',
      url: 'https://www.youtube.com/channel/UCKdKdx5-eLZUmAgsdvxkKiA',
      avatarUrl: 'https://yt3.ggpht.com/OGpLSNCI343I2I_a31SEV8wJxOhPBFesubpoedDkIbLMvRc9iKob-NZkgyHKxNLsZCJPtDgn=s88-c-k-c0x00ffffff-no-rj',
      description: 'AX 컨설턴트 / 챔피언 양성 과정 소개 및 바이브코딩·LLM 원리 심화 강의',
      category: '바이브코딩',
      pinned: true,
      memo: '비개발자 눈높이 실전 바이브코딩 & 아키텍처 강의 (Phase 1~2 핵심)',
      addedAt: 1733400001000
    },
    {
      id: 'ch_jangpm',
      channelId: 'UCSkpTOEl_zW6b4Y7M_Prefg',
      title: '일잘러 장피엠',
      url: 'https://www.youtube.com/channel/UCSkpTOEl_zW6b4Y7M_Prefg',
      avatarUrl: 'https://yt3.ggpht.com/Ndq6jHTGh67Hz4oL3IvwOWyVxdJz2GIEgGbLy80Vp-ObI-GEG1N_QT7yF9pmNKh5qcTyvEj7_fk=s88-c-k-c0x00ffffff-no-rj',
      description: '요즘 시대 일잘러를 위한 자기계발과 Claude Code / Codex 실행 튜토리얼',
      category: 'AI 에이전트',
      pinned: true,
      memo: '실무 AI 에이전트 세팅 & 오픈소스 레포 참고 (Phase 2~3)',
      addedAt: 1733400002000
    },
    {
      id: 'ch_jocoding',
      channelId: 'UCQNE2JmbasNYbjGAcuBiRRg',
      title: '조코딩 JoCoding',
      url: 'https://www.youtube.com/channel/UCQNE2JmbasNYbjGAcuBiRRg',
      avatarUrl: 'https://yt3.ggpht.com/6gJoxwN9IQ3SlQIo1SibzhmwNLfxhX3t15zfQAGMxmV3Fi7aALzNayf2CzqhL5U6c2f4123G=s88-c-k-c0x00ffffff-no-rj',
      description: '누구나 배울 수 있는 쉬운 코딩 채널 & 최신 IT/AI 뉴스 브리핑',
      category: 'IT/AI 뉴스',
      pinned: true,
      memo: '매일/매주 AI 트렌드 및 1인 수익화 사례 확인 (Phase 1,4,6)',
      addedAt: 1733400003000
    },
    {
      id: 'ch_toesa',
      channelId: 'UCbRPfngJms9A4QOczFl6qqg',
      title: '퇴사한아빠',
      url: 'https://www.youtube.com/channel/UCbRPfngJms9A4QOczFl6qqg',
      avatarUrl: 'https://yt3.ggpht.com/rcjNyYuZDVv6ihQPnGm6rZoM8WHdsVUPi9FuM6yRQ3sTfg4MYEKqPVBy_S8pHhVNkbGP_oInAw=s88-c-k-c0x00ffffff-no-rj',
      description: "AI로 워크플로우를 바꿉니다. 한국경제 TV '신주일의 AI 언박싱' 진행자.",
      category: '업무자동화',
      pinned: true,
      memo: '직장인 데이터 분석 대시보드 & 보고서 자동화 팁 (Phase 3,7)',
      addedAt: 1733400004000
    },
    {
      id: 'ch_honglab',
      channelId: 'UCg6IlhycdYiK_nWB3spjIqA',
      title: '홍정모 (HongLab)',
      url: 'https://www.youtube.com/channel/UCg6IlhycdYiK_nWB3spjIqA',
      avatarUrl: 'https://yt3.ggpht.com/1iPXcxJTO479dFJ7ANKT8mW2zFX7SVymuZo4xYfvqHRtDE1k-xARjrIE9H6Sb7SKQKUVILNY=s88-c-k-c0x00ffffff-no-rj',
      description: '프로그래밍 가르치며 조용히 살고있는 전직 컴공교수, 전직 인스타그램 엔지니어',
      category: '개발/테크',
      pinned: true,
      memo: '컴퓨터 공학 기초, 딥러닝, C++/Python, AI 공부 순서 강의 (Phase 2)',
      addedAt: 1733400005000
    },
    {
      id: 'ch_oppadu',
      channelId: 'UCZ6UHYBQFBe14WUgxlgmYfg',
      title: '오빠두엑셀 l 엑셀 강의 대표채널',
      url: 'https://www.youtube.com/channel/UCZ6UHYBQFBe14WUgxlgmYfg',
      avatarUrl: 'https://yt3.ggpht.com/baJKM2vczZBsmuG9LwgiyCTLZho6iQPLua9TQdsDunWDOarv1mGh09DQYvqdhRh-IeSudQ4y=s88-c-k-c0x00ffffff-no-rj',
      description: '오빠두엑셀은 직장인을 위한 엑셀 강의 유튜브 채널입니다.',
      category: '업무자동화',
      pinned: true,
      memo: '실무 엑셀 기초, 함수, 피벗테이블 및 대시보드 강의 (Phase 3,5)',
      addedAt: 1733400006000
    }
  ],

  DEFAULT_YT_VIDEOS: [
    {
      id: 'v_YcUv5pvfpBc',
      videoId: 'YcUv5pvfpBc',
      channelId: 'ch_yang',
      title: '바이브코딩을 더욱 진하게 이해하고싶은 모든 이를 위한 영상',
      url: 'https://www.youtube.com/watch?v=YcUv5pvfpBc',
      thumbnailUrl: 'https://i.ytimg.com/vi/YcUv5pvfpBc/mqdefault.jpg',
      duration: '4:00:01',
      watched: false,
      watchLater: true,
      memo: '뿌리강의 시즌 1 합본 (프론트/백엔드/DB/LLM/RAG)',
      addedAt: 1733400010000
    },
    {
      id: 'v_geY4UO23QA8',
      videoId: 'geY4UO23QA8',
      channelId: 'ch_yang',
      title: 'LLM 신경망 학습부터 추론 원리 전체를 비개발자 15명에게 설명하는 강의',
      url: 'https://www.youtube.com/watch?v=geY4UO23QA8',
      thumbnailUrl: 'https://i.ytimg.com/vi/geY4UO23QA8/mqdefault.jpg',
      duration: '1:35:16',
      watched: false,
      watchLater: false,
      memo: '프롬프트 vs RAG vs 파인튜닝 선택 기준 정리',
      addedAt: 1733400011000
    },
    {
      id: 'v_K6Rsy-pHBi0',
      videoId: 'K6Rsy-pHBi0',
      channelId: 'ch_yang',
      title: '3시간 순삭) 55개 기술 의사결정, 소스코드 해설까지! 현존 바이브코딩 기본 강의 중 가장 실전적인 강의',
      url: 'https://www.youtube.com/watch?v=K6Rsy-pHBi0',
      thumbnailUrl: 'https://i.ytimg.com/vi/K6Rsy-pHBi0/mqdefault.jpg',
      duration: '2:54:11',
      watched: false,
      watchLater: false,
      memo: 'PRD 작성부터 Supabase, Vercel 배포까지 전체 흐름',
      addedAt: 1733400012000
    },
    {
      id: 'v_P9EfmIrgjXw',
      videoId: 'P9EfmIrgjXw',
      channelId: 'ch_jangpm',
      title: '알아서 PPT 만들어주는 AI 에이전트 무료로 나눠드려요. | Claude Code / Codex 에이전트 활용',
      url: 'https://www.youtube.com/watch?v=P9EfmIrgjXw',
      thumbnailUrl: 'https://i.ytimg.com/vi/P9EfmIrgjXw/mqdefault.jpg',
      duration: '23:52',
      watched: false,
      watchLater: true,
      memo: 'slide-master 에이전트 GitHub 세팅법',
      addedAt: 1733400013000
    },
    {
      id: 'v_C6xlOsQFyOQ',
      videoId: 'C6xlOsQFyOQ',
      channelId: 'ch_jangpm',
      title: '코딩 1도 모르는 직장인을 위한 Claude Code 시작 가이드',
      url: 'https://www.youtube.com/watch?v=C6xlOsQFyOQ',
      thumbnailUrl: 'https://i.ytimg.com/vi/C6xlOsQFyOQ/mqdefault.jpg',
      duration: '43:34',
      watched: false,
      watchLater: false,
      memo: '나만의 AI 에이전트 만드는 5단계 프로세스',
      addedAt: 1733400014000
    },
    {
      id: 'v_HkYAmoVL0Qg',
      videoId: 'HkYAmoVL0Qg',
      channelId: 'ch_jangpm',
      title: '남들은 프롬프트 줄 때, 저는 모션그래픽 에이전트를 통째로 드립니다 | Claude Code / Codex 에이전트 활용',
      url: 'https://www.youtube.com/watch?v=HkYAmoVL0Qg',
      thumbnailUrl: 'https://i.ytimg.com/vi/HkYAmoVL0Qg/mqdefault.jpg',
      duration: '11:05',
      watched: false,
      watchLater: false,
      memo: '레퍼런스 기반 모션그래픽 제작 에이전트',
      addedAt: 1733400015000
    },
    {
      id: 'v_2dbCeyC-WFw',
      videoId: '2dbCeyC-WFw',
      channelId: 'ch_jocoding',
      title: 'IT뉴스 - KIMI K3 미쳤다, 대규모 AI 해킹, GPU 해킹, Claude Duet, 스마트폰 Agent, 이미지, 영상 API 가격 경쟁, Dessa 등',
      url: 'https://www.youtube.com/watch?v=2dbCeyC-WFw',
      thumbnailUrl: 'https://i.ytimg.com/vi/2dbCeyC-WFw/mqdefault.jpg',
      duration: '2:10:49',
      watched: false,
      watchLater: false,
      memo: '최신 IT/AI 주요 이슈 총정리',
      addedAt: 1733400016000
    },
    {
      id: 'v_Hj1PPxRXJWM',
      videoId: 'Hj1PPxRXJWM',
      channelId: 'ch_jocoding',
      title: 'IT뉴스 - Grok 4.6 및 Grok Bot, 오픈AI Computer History, Ultrafast, 앤트로픽 리만 가설, Gemini 3.7 Flash 등',
      url: 'https://www.youtube.com/watch?v=Hj1PPxRXJWM',
      thumbnailUrl: 'https://i.ytimg.com/vi/Hj1PPxRXJWM/mqdefault.jpg',
      duration: '1:51:12',
      watched: false,
      watchLater: false,
      memo: '주요 AI 모델 업데이트 요약',
      addedAt: 1733400017000
    },
    {
      id: 'v_4XtYClZfiG8',
      videoId: '4XtYClZfiG8',
      channelId: 'ch_jocoding',
      title: 'AI뉴스 - 암호 체계 무너진다, 오픈AI 초천재의 예측, Opus 5.6, 앤트로픽 타사 연구 방해 논란, MAGI-2, 수능 전형 폐지 등',
      url: 'https://www.youtube.com/watch?v=4XtYClZfiG8',
      thumbnailUrl: 'https://i.ytimg.com/vi/4XtYClZfiG8/mqdefault.jpg',
      duration: '37:55',
      watched: false,
      watchLater: true,
      memo: '바이브 코딩 1인 창업 및 최신 AI 뉴스',
      addedAt: 1733400018000
    },
    {
      id: 'v_HfkCg6cV_o8',
      videoId: 'HfkCg6cV_o8',
      channelId: 'ch_toesa',
      title: '바이브 코딩 그거 별거 아닙니다! 데이터분석 + 보고서 원클릭 세팅 가이드 제공! 이대로 해보세요(구글 AI 스튜디오 편)',
      url: 'https://www.youtube.com/watch?v=HfkCg6cV_o8',
      thumbnailUrl: 'https://i.ytimg.com/vi/HfkCg6cV_o8/mqdefault.jpg',
      duration: '13:10',
      watched: false,
      watchLater: true,
      memo: '구글 AI 스튜디오 4단계 프롬프트 대시보드',
      addedAt: 1733400019000
    },
    {
      id: 'v_mbCckPCymr8',
      videoId: 'mbCckPCymr8',
      channelId: 'ch_toesa',
      title: '클로드 AI로 엑셀 데이터 대시보드 만드는 법! 회사 데이터 유출 걱정 없이, 엑셀은 한 줄도 안 올립니다',
      url: 'https://www.youtube.com/watch?v=mbCckPCymr8',
      thumbnailUrl: 'https://i.ytimg.com/vi/mbCckPCymr8/mqdefault.jpg',
      duration: '13:53',
      watched: false,
      watchLater: false,
      memo: '데이터 유출 없는 로컬 엑셀 대시보드 생성법',
      addedAt: 1733400020000
    },
    {
      id: 'v_uYmVMLR-uZc',
      videoId: 'uYmVMLR-uZc',
      channelId: 'ch_toesa',
      title: '퇴사한아빠! 10만 AI 유튜버 될 수 있을까요? (노트북LM 슬라이드, 인포그래픽, 보고서 통합 빌더 무료 제공!)',
      url: 'https://www.youtube.com/watch?v=uYmVMLR-uZc',
      thumbnailUrl: 'https://i.ytimg.com/vi/uYmVMLR-uZc/mqdefault.jpg',
      duration: '03:22',
      watched: false,
      watchLater: false,
      memo: 'NotebookLM 통합 웹앱 템플릿 소개',
      addedAt: 1733400021000
    },
    {
      id: 'v_Kzb0A3we8bY',
      videoId: 'Kzb0A3we8bY',
      channelId: 'ch_honglab',
      title: '2027 AI 공부 순서 | HongLab',
      url: 'https://www.youtube.com/watch?v=Kzb0A3we8bY',
      thumbnailUrl: 'https://i.ytimg.com/vi/Kzb0A3we8bY/mqdefault.jpg',
      duration: '21:09',
      watched: false,
      watchLater: true,
      memo: 'AI 시대 프로그래밍 및 그래픽스/피지컬 AI 공부 로드맵',
      addedAt: 1733400022000
    },
    {
      id: 'v__sKAJZiRQwE',
      videoId: '_sKAJZiRQwE',
      channelId: 'ch_honglab',
      title: '[선데이 라이브] AI에게 지지 않는 방법',
      url: 'https://www.youtube.com/watch?v=_sKAJZiRQwE',
      thumbnailUrl: 'https://i.ytimg.com/vi/_sKAJZiRQwE/mqdefault.jpg',
      duration: '3:09:01',
      watched: false,
      watchLater: false,
      memo: '선데이 라이브 토크',
      addedAt: 1733400023000
    },
    {
      id: 'v_iWEi8IKs4-U',
      videoId: 'iWEi8IKs4-U',
      channelId: 'ch_honglab',
      title: '[무료] 딥러닝 첫걸음 (홍랩 AI 시리즈)',
      url: 'https://www.youtube.com/watch?v=iWEi8IKs4-U',
      thumbnailUrl: 'https://i.ytimg.com/vi/iWEi8IKs4-U/mqdefault.jpg',
      duration: '3:51:08',
      watched: false,
      watchLater: false,
      memo: '파이썬, 미분, 확률/통계부터 파이토치 신경망 훈련까지',
      addedAt: 1733400024000
    },
    {
      id: 'v_yR8_v58kN2c',
      videoId: 'yR8_v58kN2c',
      channelId: 'ch_oppadu',
      title: '[직장인 필수] 엑셀 기초, 이 영상으로 마스터하세요! | 실무자 맞춤, 4시간 완성 코스',
      url: 'https://www.youtube.com/watch?v=yR8_v58kN2c',
      thumbnailUrl: 'https://i.ytimg.com/vi/yR8_v58kN2c/mqdefault.jpg',
      duration: '3:54:27',
      watched: false,
      watchLater: true,
      memo: '엑셀 핵심 규칙부터 VLOOKUP, 피벗테이블, 대시보드까지',
      addedAt: 1733400025000
    },
    {
      id: 'v_2cmiOCXFO1M',
      videoId: '2cmiOCXFO1M',
      channelId: 'ch_oppadu',
      title: '진정한 엑셀 고수는, 환경 설정부터 다릅니다 | 업무가 편해지는 엑셀 필수 설정 4가지',
      url: 'https://www.youtube.com/watch?v=2cmiOCXFO1M',
      thumbnailUrl: 'https://i.ytimg.com/vi/2cmiOCXFO1M/mqdefault.jpg',
      duration: '07:09',
      watched: false,
      watchLater: false,
      memo: '기본 글꼴, 자동 저장 간격, 자동 고침 필수 설정',
      addedAt: 1733400026000
    },
    {
      id: 'v_-n1scIt0D4s',
      videoId: '-n1scIt0D4s',
      channelId: 'ch_oppadu',
      title: '직장인 95%가 모르는 엑셀 단축키, Ctrl+G 완벽 정리⚡#shorts',
      url: 'https://www.youtube.com/watch?v=-n1scIt0D4s',
      thumbnailUrl: 'https://i.ytimg.com/vi/-n1scIt0D4s/mqdefault.jpg',
      duration: '01:21',
      watched: false,
      watchLater: false,
      memo: '빈 셀 채우기 및 빈 행 한 번에 지우기 단축키',
      addedAt: 1733400027000
    }
  ],

  DEFAULT_RESOURCES: [
    {
      id: 'res_copilot',
      name: 'Microsoft Copilot Studio 공식 문서',
      url: 'https://learn.microsoft.com/ko-kr/microsoft-copilot-studio/',
      tag: '회사 실전 · 에이전트',
      color: 'indigo',
      desc: '회사에서 에이전트를 고도화할 때 지식 소스, 토픽, Power Automate 액션 연동을 확인하는 공식 가이드.'
    },
    {
      id: 'res_github_pages',
      name: 'GitHub Pages 무료 배포 가이드',
      url: 'https://pages.github.com/',
      tag: '홈페이지 배포 · Phase 1',
      color: 'emerald',
      desc: 'Antigravity로 만든 개인 홈페이지와 웹앱을 무료로 인터넷에 공개하는 가장 쉬운 방법.'
    },
    {
      id: 'res_supabase',
      name: 'Supabase 공식 문서 (무료 DB/인증)',
      url: 'https://supabase.com/docs',
      tag: '데이터 연동 · Phase 2',
      color: 'teal',
      desc: 'Phase 2에서 바이브코딩 웹앱에 로그인·클라우드 데이터 저장을 붙일 때 가장 많이 쓰이는 무료 백엔드.'
    },
    {
      id: 'res_notebooklm',
      name: 'Google NotebookLM',
      url: 'https://notebooklm.google.com/',
      tag: '자료 정리 · Phase 3',
      color: 'amber',
      desc: 'PDF·유튜브 링크·학습 노트를 묶어 요약·오디오 브리핑·기획 초안을 만드는 AI 연구 노트.'
    }
  ]
};
