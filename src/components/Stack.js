'use client';

const SKILLS = [
  { cat: 'Languages', items: ['Java (Core Java)', 'JavaScript', 'HTML & CSS', 'Python'] },
  { cat: 'Frameworks', items: ['Spring Boot', 'Spring Security (JWT & OAuth2)', 'React', 'Next.js', 'REST API', 'FastAPI'] },
  { cat: 'Tools & Platforms', items: ['Git & GitHub', 'Docker', 'Kafka', 'Redis', 'Maven', 'Postman', 'Swagger / OpenAPI 3.0', 'IntelliJ IDEA', 'VS Code', 'GenAI / Claude / Cursor AI'] },
  { cat: 'Databases', items: ['MongoDB', 'SQL (Oracle)'] },
];

export default function Stack() {
  return (
    <section className="s" id="stack">
      <div className="s__in">
        <span className="s__lbl rv">02 / Stack</span>
        <h2 className="s__h">
          <span className="hw"><span className="section__heading-word-inner">Technologies</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">I Work</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">With.</span></span>
        </h2>

        <div>
          {SKILLS.map((g) => (
            <div className="sk__cat rv" key={g.cat}>
              <div className="sk__cl">{g.cat}</div>
              <div className="sk__items stagger-group">
                {g.items.map((item) => (
                  <div className="sk__pill stagger-item" key={item} data-hover style={{ opacity: 0, transform: 'translateY(16px)' }}>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
