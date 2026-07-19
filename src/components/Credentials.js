'use client';

const EDU = [
  { t: 'B.E. Computer Engineering', s: 'Atma Malik Institute of Technology and Research, Thane', y: '2022–2026', sc: 'CGPA: 7.25' },
  { t: 'HSC (XII)', s: 'Utkarsha Vidyalaya Jr. & Sr. College, Virar', y: '2022', sc: '68.33%' },
  { t: 'SSC (X)', s: 'U.S English Academy H.S., Nalasopara', y: '2020', sc: '85.40%' },
];

const CERTS = [
  { n: 'Introduction to Generative AI', i: 'Google Cloud Skills Boost', url: "https://www.skills.google/public_profiles/990df409-5502-4737-8851-212bd810f678/badges/21718983?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share" },
  { n: 'Prompt Engineering for ChatGPT', i: 'Vanderbilt University', url: "https://www.coursera.org/account/accomplishments/verify/RLHV85PUKUS1?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { n: 'Spring Boot Mastery: From Basics to Advanced', i: 'Engineering Digest · 2025', url: "https://www.youtube.com/playlist?list=PLA3GkZPtsafacdBLdd3p1DyRd5FGfr3Ue" },
  { n: 'Java Programming For Beginners', i: 'CodeWithHarry · 2024', url: "https://www.youtube.com/playlist?list=PLu0W_9lII9agS67Uits0UnJyrYiXhDS6q" },
  { n: 'Code4Compassion Certificate of Completion', i: 'Code4Compassion Mumbai 2025 Hackathon', url: "https://www.linkedin.com/posts/rishi-padala-4023b723b_code4compassion-hackathon-techforgood-activity-7352989737520979968-va9F?utm_source=share&utm_medium=member_desktop&rcm=ACoAADuugIIB1iU5C7O5mkUSiXCsIXCUplUK7Gk" },
];

export default function Credentials() {
  return (
    <section className="s" id="credentials">
      <div className="s__in">
        <span className="s__lbl rv">04 / Credentials</span>
        <h2 className="s__h">
          <span className="hw"><span className="section__heading-word-inner">Research &amp;</span></span>{' '}
          <span className="hw"><span className="section__heading-word-inner">Certifications.</span></span>
        </h2>

        {/* Research Card */}
        <div className="rc rv" data-hover>
          <div className="rc__top">
            <div>
              <span className="rc__lbl">Engineering Journal Paper</span>
              <h3 className="rc__title">
                <a
                  href="https://www.irjet.net/archives/V13/i4/IRJET-V13I0415.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  Intelli-Doc AI – An Agentic AI-Powered Code Documentation Platform
                </a>
              </h3>
              <p className="rc__meta">IRJET · Volume 13, Issue 4 · April 2026 · pp. 128–134</p>
              <p className="rc__meta" style={{ marginTop: 4, color: '#666' }}>
                R. Padala, S. Pal, S. Patil, D. Kumar, S. Bhoir
              </p>
            </div>
            <span className="rc__bdg">Published</span>
          </div>
        </div>

        {/* Education */}
        <div className="cr__block">
          <h3 className="cr__sub rv">Education</h3>
          {EDU.map((e) => (
            <div className="ed rv" key={e.t}>
              <div>
                <h4>{e.t}</h4>
                <p>{e.s}</p>
              </div>
              <div className="ed__r">
                <span className="ed__y">{e.y}</span>
                <span className="ed__sc">{e.sc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="cr__block">
          <h3 className="cr__sub rv">Certifications & Courses</h3>
          <div className="cg stagger-group">
            {CERTS.map((c) => (
              <a
                key={c.n}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cc stagger-item"
                data-hover
                style={{ opacity: 0, transform: 'translateY(16px)', textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <h4>{c.n}</h4>
                <p>{c.i}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
