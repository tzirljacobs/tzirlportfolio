import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

const highlights = [
  {
    title: 'Widely Mobile', category: 'iOS & Android',
    visual: <div className="flex gap-3 justify-center bg-[#ceece5] pt-5 h-full">
      {['calls','identity'].map(name => <img key={name} className="w-[34%] self-start rounded-xl shadow-md" src={'/projects/widely/'+name+'.png'} alt="" />)}
    </div>,
    summary: 'I design and build calling features in Swift and Kotlin for a live app with 1,000+ Android downloads.',
    action: 'See my contribution', to: '/projects#widely',
  },
  {
    title: 'Creative Navy', category: 'UX design sprint',
    visual: <div className="bg-[#e3e8f3] h-full grid place-content-center text-center">
      <span className="font-serif text-4xl italic">Distinction</span>
      <span className="text-sm mt-2">King’s College London · 2023</span>
    </div>,
    summary: 'I worked with London UX agency Creative Navy to turn research into a Figma prototype and test how people moved through it.',
    action: 'Explore the sprint', to: '/projects/kings-ux',
  },
  {
    title: 'AI Design Tool Finder', category: 'Interactive web app',
    visual: <div className="bg-[#ebe4f5] h-full px-5 pt-5"><img className="rounded-lg shadow-lg" src="/projects/ai-comparator/main.jpg" alt="" /></div>,
    summary: 'I built a searchable catalogue that helps designers narrow down 47 tools by task and budget, then compare their choices side by side.',
    action: 'See how it works', to: '/projects/ai-comparator',
  },
];

export default function Home() {
  return <>
    <Hero />
    <main className="frame py-12">
      <section id="work" className="scroll-mt-12">
        <p className="eyebrow">Selected work</p>
        <h2 className="text-3xl font-semibold mt-3">From interface design to production code</h2>
        <p className="mt-4 mb-7 max-w-2xl text-slate-700">At SwiftMobile Solutions, I work across roughly 30 repositories. I design user flows, build React interfaces and connect them to Python services, REST APIs and SQL databases.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {highlights.map(({title, category, visual, summary, action, to}) =>
            <Link key={title} to={to} className="group flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">{visual}</div>
              <div className="p-5 flex flex-col flex-1">
                <p className="eyebrow">{category}</p>
                <h3 className="text-2xl font-semibold mt-2">{title}</h3>
                <p className="mt-3 mb-5 text-slate-700 flex-1">{summary}</p>
                <span className="font-semibold underline underline-offset-4 group-hover:text-teal-700">{action} →</span>
              </div>
            </Link>)}
        </div>
        <div className="flex flex-wrap items-center gap-5 mt-7">
          <Link className="explore" to="/projects">View all work →</Link>
          <Link className="underline" to="/projects#web-design">Web design</Link>
          <Link className="underline" to="/projects#graphic-design">Graphic design gallery</Link>
        </div>
      </section>
      <section className="mt-12 rounded-2xl p-7 bg-[#f5e6dc]">
        <h2 className="font-serif text-3xl">How teaching art shapes my design work</h2>
        <p className="mt-3 mb-5 max-w-2xl">When I led a school art department, I taught students to guide the viewer’s eye. Today I use contrast, colour and spacing to help people find the next step on a screen.</p>
        <div className="flex flex-wrap gap-5 font-semibold underline">
          <Link to="/about">More about me →</Link>
          <Link to="/contact">Get in touch →</Link>
        </div>
      </section>
    </main>
  </>;
}
