import React from 'react';
import {Link} from 'react-router-dom';

export default function Hero(){
  return <div className="frame">
    <section className="intro">
      <div>
        <p className="eyebrow">Full-stack developer</p>
        <h1>I design interfaces<br/>and <em>build the apps</em><br/>behind them.</h1>
        <p className="lede">At SwiftMobile Solutions, I build for web, iOS and Android. My background in art and UX shapes how I design each screen and how people move between them.</p>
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
      <span><strong>3 years</strong> at SwiftMobile</span>
      <span><strong>~30</strong> repositories</span>
      <span><strong>3 platforms</strong> Web, iOS and Android</span>
    </div>
  </div>;
}
