import React from 'react';
import {Link} from 'react-router-dom';

export default function Hero(){
  return <div className="frame">
    <section className="intro">
      <div>
        <p className="eyebrow">Full-stack developer · UI/UX designer</p>
        <h1>I design interfaces<br/>and <em>build the apps</em><br/>behind them.</h1>
        <p className="lede">I build web, iOS and Android products, from the first wireframe to the APIs behind each screen. Years leading a school art department shaped how I use contrast, spacing and colour to make the next step clear.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a className="explore" href="#work">Explore my work ↓</a>
          <Link className="underline" to="/contact">Get in touch</Link>
        </div>
      </div>
      <a href="#widely" className="showcase">
        <div className="flex justify-center gap-4">
          <img src="/projects/widely/calls.png" alt="Widely call history" />
          <img src="/projects/widely/keypad.png" alt="Widely dialler" />
        </div>
        <span>Widely Mobile <u>See my role ↓</u></span>
      </a>
    </section>
    <div className="numbers">
      <span><strong>3 years</strong> in software development</span>
      <span><strong>UX/UI</strong> design and prototyping</span>
      <span><strong>3 platforms</strong> Web, iOS and Android</span>
    </div>
  </div>;
}
