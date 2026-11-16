export const profile = {
  name: "박효수",
  role: "풀스택 개발자",
  headline: "아이디어를 끝까지 동작하는 서비스로 만드는 개발자",
  intro:
    "프론트엔드부터 API 서버, 데이터베이스, 배포까지 한 서비스를 처음부터 끝까지 만들어 왔습니다. 최근에는 LLM을 실제 서비스 기능에 안전하게 녹이는 일 — 응답 검증, 사용량 제한, 결과 채점 — 에 관심이 많습니다.",
  email: "puri0822@gmail.com",
  github: "https://github.com/puri0822-new",
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "React Native (Expo)"] },
  { category: "Backend", items: ["Python · FastAPI", "Node.js · Express", "Next.js API Routes", "SQLAlchemy"] },
  { category: "Database", items: ["PostgreSQL", "MySQL", "Supabase", "Firebase Firestore", "SQLite"] },
  { category: "AI · Infra", items: ["Claude API", "HyperCLOVA X", "AWS EC2 · Lambda", "EAS Build", "GitHub Actions"] },
];
