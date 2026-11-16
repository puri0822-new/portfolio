export type Highlight = { title: string; description: string };

export type Screenshot = {
  src: string;
  width: number;
  height: number;
  caption: string;
  mobile?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  period: string;
  team: string;
  role: string;
  stack: string[];
  summary: string;
  problem: string;
  highlights: Highlight[];
  screenshots: Screenshot[];
  links: { label: string; href: string }[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "moigo",
    title: "모이고",
    tagline: "AI 뉴스 분석 기반 모의투자 웹 서비스",
    period: "2026.09 – 2026.11",
    team: "3인 팀 프로젝트",
    role: "백엔드 리드 · 전체 커밋의 약 65% 담당",
    stack: ["React", "TypeScript", "Vite", "FastAPI", "SQLAlchemy", "PostgreSQL", "Redis", "Claude API", "Gemini API", "HyperCLOVA X"],
    summary:
      "실제 시세로 모의투자를 하고, AI가 최신 뉴스를 근거로 종목을 추천하며, 그 추천이 맞았는지 스스로 채점하는 서비스입니다.",
    problem:
      "초보 투자자는 뉴스와 주가 움직임을 연결해서 해석하기 어렵고, 시중의 AI 추천은 근거가 불분명하거나 결과가 검증되지 않습니다. 근거가 투명하고 성과가 기록되는 AI 추천을 모의투자 환경에서 제공하고자 했습니다.",
    highlights: [
      {
        title: "근거를 지어내지 못하게 만든 AI 추천",
        description:
          "종목별 최신 뉴스를 번호 붙은 목록으로 모델에 전달하고, 근거는 그 번호로만 고르게 해서 존재하지 않는 기사를 인용하는 환각을 구조적으로 막았습니다.",
      },
      {
        title: "추천 결과 자동 채점과 실패 회고",
        description:
          "검증일이 지난 추천을 해당 거래일(주말·휴일이면 직전 거래일) 종가로 채점하고, 틀린 추천은 같은 모델에게 그 사이 뉴스를 주어 실패 이유를 작성하게 했습니다. 모델별 적중률을 비교할 수 있습니다.",
      },
      {
        title: "여러 LLM을 하나의 인터페이스로",
        description:
          "Claude, Gemini, HyperCLOVA X의 서로 다른 API를 '시스템 지시 + 입력 → JSON' 하나의 호출 규약으로 감쌌습니다. 모델은 DB 설정으로 고르고, 429·503 같은 일시적 오류는 단계적으로 대기 후 재시도합니다. 덕분에 모델별 추천 적중률을 같은 조건에서 비교할 수 있습니다.",
      },
      {
        title: "재시작에도 안전한 서버 내 스케줄러",
        description:
          "10분 주기로 채점과 신규 추천 생성을 수행하되, '오늘 이미 생성했는지'를 DB로 확인해 서버가 재시작돼도 중복 생성되지 않게 했습니다. 기동 직후 외부 API 폭주를 막기 위해 첫 실행을 지연시켰습니다.",
      },
      {
        title: "시세 데이터 집계와 캐싱",
        description:
          "일봉을 주·월·년봉으로 묶는 집계 로직을 직접 구현하고, 종목 상세의 'AI 등락 이유'는 거래일 단위로 저장해 장중에는 1시간마다만 갱신하도록 해 LLM 호출 비용을 줄였습니다.",
      },
      {
        title: "12개 도메인으로 나눈 REST API",
        description:
          "인증(JWT), 주문, 포트폴리오, 관심 종목, 알림, 랭킹, 커뮤니티 등 라우터를 도메인별로 분리하고, API 명세·ERD·순차 마이그레이션 문서로 팀원과 협업했습니다.",
      },
    ],
    screenshots: [
      { src: "/projects/moigo/ai-picks.webp", width: 2248, height: 992, caption: "모델별 AI 종목 추천과 누적 적중률" },
      { src: "/projects/moigo/ai-stats.webp", width: 2248, height: 1254, caption: "모델별 적중률 · 평균 수익 · 주별 적중률 추이" },
      { src: "/projects/moigo/ai-history.webp", width: 2248, height: 840, caption: "지난 추천 성적표 — 검증일 종가로 자동 채점" },
      { src: "/projects/moigo/ai-detail.webp", width: 960, height: 1368, caption: "추천 상세 — 근거 뉴스는 수집한 기사 중에서만 선택", mobile: true },
      { src: "/projects/moigo/ai-insight.webp", width: 600, height: 1460, caption: "종목 상세의 AI 등락 이유와 모델별 의견", mobile: true },
    ],
    links: [{ label: "GitHub", href: "https://github.com/puri0822-new/moigo" }],
    featured: true,
  },
  {
    slug: "puri-gg",
    title: "puri.gg",
    tagline: "LoL 내전 전적 · ELO 랭킹 · AI 팀 빌더",
    period: "2026.04 – 2026.10",
    team: "개인 프로젝트",
    role: "기획 · 디자인 · 프론트엔드 · 백엔드 전체",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Claude API", "zod"],
    summary:
      "친구들과 하는 리그 오브 레전드 내전의 전적을 기록하고, 자체 ELO로 랭킹을 매기며, AI가 실력이 비슷하게 팀을 나눠주는 서비스입니다.",
    problem:
      "내전은 공식 전적 사이트에 기록되지 않아 누가 잘하는지, 어떻게 팀을 나눠야 공정한지 매번 감으로 정해야 했습니다. 실제 지인 커뮤니티가 쓰는 서비스로 만들어 운영하고 있습니다.",
    highlights: [
      {
        title: "스크린샷 한 장으로 전적 자동 입력",
        description:
          "경기 결과 스크린샷을 올리면 Claude가 이미지를 읽어 입력 폼을 채웁니다. 응답은 zod 스키마로 구조를 강제하고, 챔피언·플레이어 목록을 함께 전달해 인식 정확도를 높였습니다.",
      },
      {
        title: "동시 요청에도 뚫리지 않는 AI 사용량 제한",
        description:
          "1인당 하루 5회, 사이트 전체 50회 제한을 '먼저 기록하고 센다' 방식으로 구현해 동시에 여러 번 눌러도 한도를 넘지 않게 했습니다. 호출이 실패하면 예약을 취소해 횟수를 돌려주고, IP는 HMAC 해시로만 저장합니다.",
      },
      {
        title: "직접 설계한 ELO · CP 알고리즘",
        description:
          "상대 팀 평균 ELO 기반 기대 승률에 K-factor를 적용하고, 경기 기여도(CP) 상위자 승리 보너스와 패배 팀 ACE 보너스를 더했습니다. 모든 계수는 관리자 화면에서 조정할 수 있습니다.",
      },
      {
        title: "AI 팀 빌더",
        description:
          "내전 기록과 솔로랭크 티어를 함께 고려해 팀을 배치하고 분석까지 제공합니다. 배치와 분석을 하나의 호출로 합쳐 응답 시간과 호출 비용을 줄였습니다.",
      },
      {
        title: "Firebase MVP → Supabase 풀스택으로 재구축",
        description:
          "Firebase 기반 웹과 Expo 안드로이드 앱(EAS Build · GitHub Actions 배포)으로 시작해, 관계형 통계와 서버 측 권한 관리가 필요해지면서 Next.js API + Supabase(PostgreSQL)로 재설계했습니다. 기존 데이터는 이전 스크립트로 옮겼습니다.",
      },
    ],
    screenshots: [],
    links: [{ label: "GitHub", href: "https://github.com/puri0822-new/lol.puri" }],
    featured: true,
  },
  {
    slug: "yorijori",
    title: "요리조리",
    tagline: "냉장고 재료 기반 AI 레시피 추천 앱 (캡스톤 디자인)",
    period: "2026.03 – 2026.06",
    team: "3인 팀 (FRAME)",
    role: "팀 리드 · 백엔드 · 인프라",
    stack: ["JavaScript", "React Native (Expo)", "Node.js", "Express", "MySQL", "AWS EC2", "AWS API Gateway · Lambda", "Claude API"],
    summary:
      "냉장고 속 재료나 편의점 상품만으로 만들 수 있는 레시피를 AI가 추천해 주는 앱입니다. 학술대회 논문으로도 정리했습니다.",
    problem:
      "1인 가구는 식재료를 다 쓰지 못하고 버리는 일이 잦고, 재료가 있어도 무엇을 만들지 결정하기 어렵습니다. 가진 재료에서 출발하는 레시피 추천으로 식재료 낭비와 식사 결정 피로를 줄이고자 했습니다.",
    highlights: [
      {
        title: "영수증 OCR로 재료 등록",
        description: "장 본 영수증을 찍으면 OCR로 품목을 읽어 냉장고 재료로 등록합니다. OCR과 AI 챗봇은 API Gateway + Lambda로 분리했습니다.",
      },
      {
        title: "AI 레시피 챗봇과 대화 기록",
        description: "보유 재료를 바탕으로 Claude가 레시피를 제안하고, 대화 기록을 저장해 이어서 질문할 수 있습니다. 관련 요리 영상도 함께 보여줍니다.",
      },
      {
        title: "EC2 기반 Express API 서버",
        description: "레시피, 카테고리, 영수증, 채팅 기록, Google OAuth 로그인 API를 설계하고 MySQL 스키마·시드·마이그레이션과 함께 EC2에 배포했습니다.",
      },
    ],
    screenshots: [
      { src: "/projects/yorijori/chat.png", width: 860, height: 1406, caption: "홈 — AI에게 요리 물어보기", mobile: true },
      { src: "/projects/yorijori/fridge.png", width: 856, height: 1408, caption: "냉장고 — 유통기한 임박 재료 강조", mobile: true },
      { src: "/projects/yorijori/add-ingredient.png", width: 860, height: 1406, caption: "재료 추가 — 카테고리별 선택", mobile: true },
      { src: "/projects/yorijori/explore.png", width: 860, height: 1406, caption: "레시피 탐색 — 내 재료로 만드는 요리", mobile: true },
      { src: "/projects/yorijori/recipe-detail.png", width: 860, height: 1406, caption: "레시피 상세 — 조리 과정과 참고 영상", mobile: true },
      { src: "/projects/yorijori/sequence.png", width: 2000, height: 1429, caption: "재료 등록부터 AI 레시피 추천까지의 흐름" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/puri0822/FRAME_-" }],
    featured: false,
  },
  {
    slug: "pathfinder",
    title: "PathFinder",
    tagline: "500GB+ 미디어 태깅 · 검색 데스크톱 앱",
    period: "2026.05",
    team: "개인 프로젝트",
    role: "설계 · 개발 전체",
    stack: ["Electron", "React", "TypeScript", "SQLite", "sharp", "ffmpeg"],
    summary: "외장 SSD에 쌓인 500GB 이상의 사진·영상을 태그로 정리하고 빠르게 찾을 수 있는 크로스플랫폼 데스크톱 앱입니다.",
    problem:
      "폴더 구조만으로는 대용량 미디어에서 원하는 파일을 찾기 어렵고, 느린 외장 드라이브에서 썸네일을 매번 읽으면 탐색이 버벅입니다.",
    highlights: [
      {
        title: "폴더 구조에서 태그 자동 추출",
        description: "'게임/작가/파일' 규칙의 경로를 스캔해 게임·작가·미디어 타입 태그를 자동 부여하고, 캐릭터 태그만 수동으로 입력하게 했습니다.",
      },
      {
        title: "느린 드라이브를 위한 썸네일 전략",
        description: "sharp(이미지)와 ffmpeg(영상)으로 썸네일을 백그라운드 생성해 로컬 PC에 캐시하고, 생성 중에도 앱을 계속 쓸 수 있게 진행률을 표시합니다.",
      },
      {
        title: "가상 스크롤로 대량 그리드 렌더링",
        description: "대량의 썸네일을 한 번에 그리지 않고 보이는 영역만 렌더링해 스크롤 성능을 유지했습니다. macOS에서 개발해 Windows 설치 파일로 배포합니다.",
      },
    ],
    screenshots: [],
    links: [],
    featured: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
