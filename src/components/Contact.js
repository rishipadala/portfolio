'use client';

export default function Contact() {
  return (
    <section className="s" id="contact">
      <div className="s__in s__in--c">
        <span className="s__lbl rv">05 / Contact</span>
        <h2 className="contact__h">
          <span className="hw"><span className="section__heading-word-inner">Let&apos;s Work</span></span>
          <br />
          <span className="hw"><span className="section__heading-word-inner">Together.</span></span>
        </h2>
        <p className="contact__sub rv">
          Open to full-time Java Developer &amp; Software Engineer roles.
          <br />Based in Mumbai. Available immediately.
        </p>
        <a href="mailto:rvpadala20@gmail.com" className="b b--fill b--large rv" data-hover>
          <span>Send Me a Message</span>
          <span className="b-arrow">→</span>
        </a>
        <div className="contact__links rv">
          <a href="https://github.com/rishipadala" target="_blank" rel="noopener noreferrer" className="contact__a" data-hover>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            GitHub
          </a>
          <span className="contact__dot">·</span>
          <a href="https://www.linkedin.com/in/rishi-padala-4023b723b/" target="_blank" rel="noopener noreferrer" className="contact__a" data-hover>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            LinkedIn
          </a>
          <span className="contact__dot">·</span>
          <a href="https://www.instagram.com/rishipadala20/" target="_blank" rel="noopener noreferrer" className="contact__a" data-hover>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            Instagram
          </a>
          <span className="contact__dot">·</span>
          <a href="mailto:rvpadala20@gmail.com" className="contact__a" data-hover>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            rvpadala20@gmail.com
          </a>
          <span className="contact__dot">·</span>
          <span className="contact__a" style={{ cursor: 'default' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            +91 9175734828
          </span>
        </div>
      </div>
    </section>
  );
}
