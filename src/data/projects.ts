/* a key piece of work, told as problem → solution → result */
export type Highlight = {
  title: string;
  problem: string;
  solution: string;
  result: string;
  image?: string;
  /* which part of the image to keep when it is cropped (CSS object-position) */
  imagePosition?: string;
};

export type Note = { title: string; description: string };

export type Screenshot = {
  src: string;
  width: number;
  height: number;
  caption: string;
  mobile?: boolean;
};

export type Metric = { value: string; label: string; note?: string };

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
  moreHighlights?: Note[];
  /* team projects: what I did vs. what teammates did */
  roles?: { mine: string[]; team: { name: string; role: string }[] };
  /* request flow left to right; external APIs are called by the server box */
  architecture?: { flow: Note[]; external: Note[]; server: string };
  troubleshooting?: Note[];
  lessons?: string[];
  cover?: Screenshot;
  screenshots: Screenshot[];
  links: { label: string; href: string; icon?: string }[];
  featured: boolean;
  metrics?: Metric[];
  metricsAsOf?: string;
  /* colours for the planet shown in the project picker */
  planet?: { light: string; base: string; ring?: boolean };
};

export const projects: Project[] = [
  {
    slug: "moigo",
    planet: { light: "#a9b8ff", base: "#4f6ef7", ring: true },
    // grading numbers from the Supabase 성적표 used in the final presentation
    metrics: [
      { value: "0원", label: "서버 · DB · 배포 운영 비용", note: "Vercel · Supabase · Oracle Cloud 무료 인프라" },
      { value: "76건", label: "AI 추천 자동 채점", note: "2026.11.03 – 12.05" },
      { value: "61.5%", label: "최고 모델 적중률", note: "Gemini · 시장 대비 +2.97%p" },
      { value: "약 65%", label: "전체 커밋 중 내 비중", note: "3인 팀 백엔드 리드" },
    ],
    metricsAsOf: "2026년 12월 5일 기준",
    title: "모이고",
    tagline: "AI 뉴스 분석 기반 모의투자 웹 서비스",
    period: "2026.09 – 2026.12",
    team: "3인 팀 프로젝트",
    role: "백엔드 리드 · 전체 커밋의 약 65% 담당",
    stack: ["React", "TypeScript", "Vite", "FastAPI", "SQLAlchemy", "PostgreSQL", "Claude API", "Gemini API", "HyperCLOVA X", "Supabase", "Vercel", "Oracle Cloud"],
    summary:
      "실제 시세로 모의투자를 하고, AI가 최신 뉴스를 근거로 종목을 추천하며, 그 추천이 맞았는지 스스로 채점하는 서비스입니다.",
    problem:
      "초보 투자자는 뉴스와 주가 움직임을 연결해서 해석하기 어렵고, 시중의 AI 추천은 근거가 불분명하거나 결과가 검증되지 않습니다. 근거가 투명하고 성과가 기록되는 AI 추천을 모의투자 환경에서 제공하고자 했습니다.",
    highlights: [
      {
        title: "근거를 지어내지 못하게 만든 AI 추천",
        problem: "LLM에게 뉴스를 근거로 종목을 추천하게 하면, 실제로 없는 기사를 그럴듯하게 인용하는 환각이 생깁니다.",
        solution: "종목별 최신 뉴스를 번호 붙은 목록으로 모델에 전달하고, 근거는 그 번호로만 고르게 했습니다.",
        result: "추천에 붙는 근거는 항상 실제로 수집한 기사이고, 추천 상세에서 원문까지 확인할 수 있습니다.",
        image: "/projects/moigo/ai-detail.webp",
        imagePosition: "50% 52%",
      },
      {
        title: "추천 결과 자동 채점과 실패 회고",
        problem: "AI 추천이 실제로 맞았는지 아무도 확인하지 않으면, 어떤 모델이 나은지 감으로만 판단하게 됩니다.",
        solution:
          "검증일이 지난 추천을 그날 종가(휴일이면 직전 거래일)로 채점하되, 같은 기간 코스피·코스닥보다 나았을 때만 적중으로 봅니다. 틀린 추천은 같은 모델이 최근 뉴스를 보고 실패 이유를 씁니다.",
        result: "2026.11.03 – 12.05에 76건을 채점해 Gemini 61.5%, Claude 57.7%, HyperCLOVA X 37.5%로 모델 간 차이가 숫자로 드러났습니다.",
        image: "/projects/moigo/ai-stats.webp",
      },
      {
        title: "여러 LLM을 하나의 인터페이스로",
        problem: "Claude, Gemini, HyperCLOVA X는 API 형식이 모두 달라 같은 조건에서 비교하기 어려웠습니다.",
        solution:
          "세 API를 '시스템 지시 + 입력 → JSON' 하나의 호출 규약으로 감쌌습니다. 모델은 DB 설정으로 고르고, 429·503 같은 일시적 오류는 단계적으로 기다렸다 재시도합니다.",
        result: "같은 뉴스, 같은 프롬프트로 세 모델의 추천을 나란히 만들고 적중률을 비교할 수 있게 됐습니다.",
        image: "/projects/moigo/ai-picks.webp",
      },
    ],
    moreHighlights: [
      {
        title: "재시작에도 안전한 서버 내 스케줄러",
        description:
          "10분마다 채점하고, 새 추천은 평일 장 마감 후(16시 이후)에만 만듭니다. '오늘 이미 만들었는지'를 DB로 확인해 서버가 재시작돼도 중복 생성되지 않고, 기동 직후 외부 API가 몰리지 않게 첫 실행을 늦췄습니다.",
      },
      {
        title: "AI 등락 이유 캐싱",
        description:
          "종목 상세의 'AI 등락 이유'를 거래일 단위로 저장하고 장중에는 1시간마다만 갱신해, 같은 종목을 여러 사람이 봐도 LLM을 반복 호출하지 않게 했습니다.",
      },
      {
        title: "도메인별로 나눈 REST API",
        description:
          "인증(JWT), 포트폴리오, 랭킹, 커뮤니티, 알림 등 라우터를 도메인별로 나누고, API 명세·ERD·순차 마이그레이션 문서로 팀원과 맞췄습니다.",
      },
    ],
    roles: {
      mine: [
        "AI 추천 전체 — LLM 연동, 추천 생성·채점 스케줄러, 종목 AI 등락 이유",
        "인증 · 포트폴리오 · 랭킹 · 커뮤니티 · 알림 API",
        "AI 추천 · 성적표 화면을 포함한 프론트엔드 화면 다수",
        "무료 인프라 배포와 운영 (Vercel · Supabase · Oracle Cloud)",
      ],
      team: [
        { name: "정경찬", role: "API 및 백엔드 — 시세 차트(일·주·월·년봉) 데이터, 토스 시세 연동, DB 스키마" },
        { name: "김만기", role: "프론트엔드 및 백엔드 — 대시보드 · 종목 상세 화면, 뉴스 · 주문 체결" },
      ],
    },
    architecture: {
      flow: [
        { title: "브라우저", description: "사용자" },
        { title: "Vercel", description: "React 화면 · /v1 요청을 백엔드로 전달" },
        { title: "Oracle Cloud", description: "FastAPI · AI 스케줄러 · nginx HTTPS" },
        { title: "Supabase", description: "PostgreSQL · 사진 Storage" },
      ],
      server: "Oracle Cloud",
      external: [
        { title: "토스증권 API", description: "시세 · 등록된 고정 IP에서만 호출" },
        { title: "네이버 뉴스 API", description: "종목별 최신 뉴스" },
        { title: "Claude · Gemini · HyperCLOVA X", description: "추천 · 채점 회고 · 등락 이유" },
      ],
    },
    troubleshooting: [
      {
        title: "서버리스 대신 상시 서버를 고른 이유",
        description:
          "토스증권 API는 등록된 고정 IP에서만 호출되고, 차트 갱신·주문 체결·AI 스케줄러는 계속 돌아야 했습니다. 그래서 Oracle Cloud 무료 서버에 고정 IP를 붙이고 nginx와 Let's Encrypt로 HTTPS를 구성했습니다. Vercel이 /v1 요청을 백엔드로 넘기게 해 화면과 API가 같은 주소로 동작하므로 CORS 설정도 필요 없어졌습니다.",
      },
      {
        title: "AI 추천이 열흘 넘게 비어 있던 문제",
        description:
          "11월 말 추천 기록이 비어 있어 확인해 보니, 스케줄러가 돌던 로컬 맥이 잠들면서 서버가 멈춰 있었습니다. 백엔드를 상시 서버로 옮기고, 재시작돼도 '오늘 이미 만들었는지'를 DB로 확인해 중복 없이 이어서 돌도록 했습니다.",
      },
      {
        title: "1GB 메모리 서버가 패키지 설치 중 멈춘 문제",
        description:
          "무료 서버(메모리 약 1GB)에서 패키지 관리자 dnf가 메모리를 다 써 서버가 응답하지 않았습니다. 스왑 2GB를 추가하고, 자동 캐시 갱신을 끄고, 설치할 때는 필요한 저장소만 쓰도록 바꿨습니다.",
      },
    ],
    lessons: [
      "AI 기능은 '그럴듯한 답'보다 '검증할 수 있는 답'이 중요했습니다. 근거를 제한하고 결과를 채점하니 모델 간 차이가 숫자로 보였습니다.",
      "로컬에서 잘 돌던 스케줄러가 맥이 잠들자 멈추는 걸 보고, 서비스는 항상 켜져 있는 곳에서 돌아야 한다는 걸 배웠습니다.",
    ],
    cover: { src: "/projects/moigo/home.png", width: 2880, height: 1332, caption: "모이고 메인 화면" },
    screenshots: [
      { src: "/projects/moigo/ai-picks.webp", width: 2200, height: 1044, caption: "모델별 AI 종목 추천과 누적 적중률" },
      { src: "/projects/moigo/ai-stats.webp", width: 2200, height: 1222, caption: "모델별 적중률 · 평균 수익 · 주별 적중률 추이" },
      { src: "/projects/moigo/ai-history.webp", width: 2200, height: 1458, caption: "지난 추천 성적표 — 검증일 종가로 자동 채점" },
      { src: "/projects/moigo/ai-detail.webp", width: 707, height: 1531, caption: "추천 상세 — 근거 뉴스는 수집한 기사 중에서만 선택", mobile: true },
      { src: "/projects/moigo/ai-insight.webp", width: 600, height: 2072, caption: "종목 상세의 AI 등락 이유와 모델별 의견", mobile: true },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/puri0822-new/moigo" },
      { label: "모이고 체험하기", href: "https://moigo-design.vercel.app", icon: "/projects/moigo/logo.svg" },
    ],
    featured: true,
  },
  {
    slug: "lol-puri",
    planet: { light: "#9be7b0", base: "#1f9d55" },
    // counted from the live Supabase tables
    metrics: [
      { value: "51판", label: "기록된 내전", note: "2026.04 – 11" },
      { value: "29명", label: "실제 참여 플레이어", note: "지인 커뮤니티에서 운영 중" },
      { value: "510건", label: "플레이어별 경기 기록", note: "KDA · CS · 피해량 · MVP/ACE" },
      { value: "5회", label: "1인당 하루 AI 사용 한도", note: "동시 요청에도 초과 없음" },
    ],
    metricsAsOf: "2026년 12월 7일 기준",
    title: "lol.puri",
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
        problem: "한 경기마다 10명의 챔피언·KDA·CS·피해량을 손으로 입력하면 오래 걸리고 오타가 잦았습니다.",
        solution:
          "경기 결과 스크린샷을 올리면 Claude가 이미지를 읽어 입력 폼을 채웁니다. 응답은 zod 스키마로 구조를 강제하고, 챔피언·플레이어 목록을 함께 넘겨 이름 인식 정확도를 높였습니다.",
        result: "입력은 채워진 값을 확인·수정만 하면 되고, 지금까지 51판 · 510건의 플레이어 기록이 쌓였습니다.",
        image: "/projects/lol-puri/matches-2.webp",
      },
      {
        title: "직접 설계한 ELO · CP 알고리즘",
        problem: "내전은 공식 전적에 남지 않아, 누가 잘하는지와 팀을 어떻게 나눠야 공정한지를 매번 감으로 정했습니다.",
        solution:
          "상대 팀 평균 ELO로 기대 승률을 구해 K-factor를 적용하고, 경기 기여도(CP) 상위자 승리 보너스와 패배 팀 ACE 보너스를 더했습니다. 모든 계수는 관리자 화면에서 조정합니다.",
        result: "29명의 플레이어가 하나의 랭킹과 티어로 정리되고, 팀 짜기에도 그대로 쓰입니다.",
        image: "/projects/lol-puri/elo-2.webp",
      },
      {
        title: "동시 요청에도 뚫리지 않는 AI 사용량 제한",
        problem: "AI 기능은 호출마다 비용이 들고, 버튼을 동시에 여러 번 누르면 단순한 '세고 나서 기록' 방식으로는 한도를 넘을 수 있었습니다.",
        solution:
          "'먼저 기록하고 센다' 방식으로 바꾸고, 호출이 실패하면 예약을 취소해 횟수를 돌려줍니다. IP는 HMAC 해시로만 저장합니다.",
        result: "1인당 하루 5회, 사이트 전체 50회 한도를 동시 요청에도 넘지 않습니다.",
      },
    ],
    moreHighlights: [
      {
        title: "AI 팀 빌더",
        description:
          "내전 기록과 솔로랭크 티어(Riot API)를 함께 고려해 팀을 배치하고 분석까지 제공합니다. 배치와 분석을 하나의 호출로 합쳐 응답 시간과 비용을 줄였습니다.",
      },
    ],
    architecture: {
      flow: [
        { title: "브라우저", description: "사용자 · 관리자" },
        { title: "Vercel", description: "Next.js 화면 + API Routes" },
        { title: "Supabase", description: "PostgreSQL · Auth · RLS" },
      ],
      server: "Vercel",
      external: [
        { title: "Claude API", description: "스크린샷 전적 인식 · AI 팀 빌더" },
        { title: "Riot API", description: "솔로랭크 티어 조회" },
      ],
    },
    troubleshooting: [
      {
        title: "Firebase MVP에서 Supabase 풀스택으로 재구축",
        description:
          "Firebase 웹과 Expo 안드로이드 앱(EAS Build · GitHub Actions 배포)으로 시작했지만, 플레이어·경기·챔피언을 엮는 통계와 서버 측 권한 관리가 필요해지면서 한계가 왔습니다. Next.js API + Supabase(PostgreSQL)로 다시 설계하고, 기존 데이터는 이전 스크립트로 옮겼습니다.",
      },
      {
        title: "보안 취약점 때문에 막힌 배포",
        description:
          "Next.js 15.5.4에 알려진 취약점(CVE-2025-66478)이 있어 Vercel이 배포를 차단했습니다. 패치된 버전으로 올려 해결하고, 이후로는 의존성 경고를 배포 전에 확인합니다.",
      },
    ],
    lessons: [
      "실제 친구들이 쓰는 서비스라 불편한 점이 바로 돌아왔고, 그 피드백이 스크린샷 입력과 팀 빌더 같은 기능으로 이어졌습니다.",
      "데이터 구조가 서비스의 한계를 정한다는 걸 Firebase에서 Supabase로 옮기며 배웠습니다.",
    ],
    screenshots: [
      { src: "/projects/lol-puri/home-2.webp", width: 3200, height: 2000, caption: "홈 — 요약 통계, ELO 랭킹, Most Pick/Ban" },
      { src: "/projects/lol-puri/matches-2.webp", width: 3200, height: 2000, caption: "전적 — 경기 상세 (KDA · CS · 피해량 · MVP/ACE)" },
      { src: "/projects/lol-puri/elo-2.webp", width: 3200, height: 2000, caption: "ELO 랭킹 — 티어 기준과 전체 순위표" },
      { src: "/projects/lol-puri/team-builder-2.webp", width: 3200, height: 2000, caption: "팀 짜기 — 참가자 선택과 자동 · AI 배치" },
      { src: "/projects/lol-puri/player-2.webp", width: 3200, height: 2000, caption: "플레이어 상세 — ELO · 모스트 · 포지션 · 팀운" },
      { src: "/projects/lol-puri/home-mobile-2.webp", width: 1170, height: 4515, caption: "모바일 홈", mobile: true },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/puri0822-new/lol.puri" },
      { label: "lol.puri 체험하기", href: "https://lol-puri.vercel.app", icon: "/projects/lol-puri/logo.png" },
    ],
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
