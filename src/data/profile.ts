export const profile = {
  name: "박효수",
  role: "풀스택 개발자",
  headline: "아이디어를 끝까지 동작하는 서비스로 만드는 개발자",
  intro:
    "프론트엔드부터 서버, 데이터베이스, 배포까지 한 서비스를 처음부터 끝까지 만들어 운영해 왔습니다. 요즘은 LLM을 실제 서비스 기능에 믿을 수 있게 녹이는 일 — 응답 검증, 결과 채점 — 에 관심이 많습니다. 프론트엔드·백엔드·AI 어느 자리든, 서비스가 실제로 돌아가게 만드는 역할을 찾고 있습니다.",
  // space motto shown at the top of the about planet
  motto: { before: "발사로 끝내지 않고,", highlight: "궤도", after: "에 올립니다." },
  availability: "2027년 2월 졸업 예정 · 신입 포지션 지원",
  email: "puri0822@gmail.com",
  github: "https://github.com/puri0822-new",
};

export const facts = [
  { label: "학교", value: "신구대학교 컴퓨터소프트웨어학과" },
  { label: "졸업", value: "2027년 2월 (예정)" },
  { label: "지원 분야", value: "백엔드 · 프론트엔드 · 풀스택 · AI 서비스" },
] as const;

export const about: { title: string; body: string }[] = [
  {
    title: "끝까지 만들고 운영합니다",
    body: "화면에서 끝내지 않고 서버·DB·배포까지 직접 합니다. 모이고는 Vercel·Supabase·Oracle Cloud 무료 인프라에 올려 지금도 운영하고 있습니다.",
  },
  {
    title: "AI를 믿을 수 있게 붙입니다",
    body: "모이고는 번호 붙은 뉴스 목록에서만 근거를 고르게 해 환각을 막고, 추천 결과를 시장 수익률과 비교해 자동으로 채점합니다.",
  },
  {
    title: "팀에서 백엔드를 이끕니다",
    body: "모이고에서 백엔드 리드로 전체 커밋의 약 65%를 맡고 API 명세·ERD·마이그레이션 문서로 팀과 맞췄습니다. 캡스톤에서는 팀 리드로 서버와 AWS 배포를 맡았습니다.",
  },
];

export const timeline = [
  { date: "2027.02", title: "신구대학교 컴퓨터소프트웨어학과 졸업 (예정)" },
  {
    date: "2026.09 – 12",
    title: "모이고 — AI 뉴스 분석 기반 모의투자 웹 서비스",
    detail: "3인 팀 · 백엔드 리드 · 전체 커밋의 약 65% 담당",
    href: "/projects/moigo",
  },
  {
    // date from the final paper file (last saved 2026-05-12); exact publication date unconfirmed
    date: "2026.05",
    title: "한국인공지능융합기술학회(KAICTS) 학술대회 논문 게재",
    detail: "「냉장고 재료 기반 AI 맞춤형 레시피 추천 모바일 앱 '요리조리' 설계 및 구현」 · 제1저자 (박효수 외 3인)",
  },
  {
    date: "2026.04 – 10",
    title: "lol.puri — LoL 내전 전적 · ELO 랭킹 · AI 팀 빌더",
    detail: "개인 프로젝트 · 기획부터 프론트엔드 · 백엔드까지 전체",
    href: "/projects/lol-puri",
  },
  {
    date: "2026.03 – 06",
    title: "캡스톤 디자인 '요리조리' 팀 리드",
    detail: "3인 팀 FRAME · 백엔드 · AWS 인프라",
  },
] as const;

export const focusStack = [
  { name: "FastAPI", did: "모이고 백엔드", used: "추천·채점 API" },
  { name: "Next.js", did: "lol.puri 프론트엔드", used: "전적·랭킹 화면" },
  { name: "Claude API", did: "모이고·lol.puri AI", used: "종목 추천, 전적 인식" },
  { name: "PostgreSQL", did: "모이고·lol.puri 데이터베이스", used: "주문·전적 저장" },
] as const;
