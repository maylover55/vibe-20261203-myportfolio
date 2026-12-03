import { Layers, Rocket, ShieldCheck } from 'lucide-react';

const TIPS = [
  {
    icon: Layers,
    title: '1. 작은 기능부터 완성하기',
    desc: 'MyToDo처럼 화면 하나, 저장 기능 하나만 동작해도 충분합니다. 작게 완성하고 조금씩 기능을 붙이는 것이 가장 빠릅니다.',
  },
  {
    icon: ShieldCheck,
    title: '2. 샘플 데이터·모드로 먼저 검증하기',
    desc: 'MyDataInsight의 sample-data.csv나 MyTechResearch의 샘플 모드처럼, API 키나 복잡한 DB 연결 전에도 UI를 먼저 테스트하세요.',
  },
  {
    icon: Rocket,
    title: '3. GitHub + 무료 배포로 바로 공유하기',
    desc: '정적 웹앱은 GitHub Pages, Vite/React 앱은 Vercel에 연결하면 푸시할 때마다 자동으로 최신 서비스 주소가 만들어집니다.',
  },
];

export function BeginnerGuide() {
  return (
    <section id="guide" className="guide-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">VIBE CODING TIPS</span>
          <h2>바이브코딩 입문자를 위한 실전 팁</h2>
          <p>3개의 웹앱을 만들며 정리한, 시행착오를 줄이는 핵심 원칙입니다.</p>
        </div>

        <div className="guide-grid">
          {TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <div key={tip.title} className="guide-card">
                <div className="guide-icon">
                  <Icon size={20} />
                </div>
                <h3>{tip.title}</h3>
                <p>{tip.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
