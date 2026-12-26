import React from 'react';
import {Link} from 'react-router-dom';

export default function Hero(){
  return <div className="frame">
    <section className="intro">
      <div>
        <p className="eyebrow hero-roles"><span>Full-Stack Developer</span> · <span>UI/UX Designer</span> <span>· AI-Driven Development</span></p>
        <h1>A designer’s eye.<br/><em>A developer’s mind.</em></h1>
        <p className="lede">I design and build web, iOS and Android apps. I use AI to explore layouts, prototype ideas and debug code, drawing on three years in software development and a background in art and UX.</p>
        <p className="mb-5 text-sm"><strong>Certificate of Higher Education (CertHE)</strong> · The Open University</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link className="explore" to="/projects">Explore my work →</Link>
          <Link className="underline" to="/contact">Get in touch</Link>
        </div>
      </div>
      <div className="showcase">
        <div className="devices">
          <a href="https://cycleaway.vercel.app/demo" className="laptop"><img src="/projects/cycleaway/demo.jpg" alt="Try the CycleAway bike rental demo" /></a>
          <a href="/projects#widely" className="phone"><img src="/projects/widely/keypad.png" alt="Explore my work on Widely Mobile" /></a>
        </div>
        <span><a href="https://cycleaway.vercel.app/demo">CycleAway ↗</a><a href="/projects#widely">Widely Mobile →</a></span>
      </div>
    </section>
    <div className="numbers">
      <strong>AI-assisted design &amp; development</strong>
      <span>Claude · Cursor · ChatGPT · Codex · GitHub Copilot · Grok</span>
    </div>
  </div>;
}
