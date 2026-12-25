import React from 'react';
import {Link} from 'react-router-dom';

export default function Hero(){
  return <div className="frame">
    <section className="intro">
      <div>
        <p className="eyebrow">Full-stack developer</p>
        <h1>I design interfaces<br/>and <em>build the apps</em><br/>behind them.</h1>
        <p className="lede">I design and build web, iOS and Android apps. My background in art and UX guides the layout of each screen. I also write the code that connects those screens to APIs and databases.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a className="explore" href="#work">Explore my work ↓</a>
          <Link className="underline" to="/contact">Get in touch</Link>
        </div>
      </div>
      <a href="https://cycleaway.vercel.app/demo" className="showcase">
        <img src="/projects/cycleaway/demo.jpg" alt="CycleAway bike rental interface"/>
        <span>CycleAway <u>Try the live demo ↗</u></span>
      </a>
    </section>
    <div className="numbers">
      <span><strong>3 years</strong> in software development</span>
      <span><strong>UX/UI</strong> design and prototyping</span>
      <span><strong>3 platforms</strong> Web, iOS and Android</span>
    </div>
  </div>;
}
