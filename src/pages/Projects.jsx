import Widely from '../components/Widely';

import GraphicGallery from '../components/GraphicGallery';
import React from 'react';
import { Link } from 'react-router-dom';

const work = [
  {
    title: 'Widely website',
    links: [['Visit Widely', 'https://widely-mobile.com/en/']],
    area: 'Corporate website',
    description: 'I helped build the site where travellers compare SIM and eSIM options and check international rates. I also helped set up Widely’s Amazon Seller account to sell eSIMs.',
  },
  {
    title: 'SwiftMobile Solutions',
    links: [
      ['Visit Swift Platform', 'https://swiftmobilesolutions.com/'],
      ['Partner portal sign-in', 'https://portal.swiftmobilesolutions.com/login'],
    ],
    area: 'Corporate website',
    description: 'I worked on the corporate website for SwiftMobile Solutions. The site now shows mobile operators how to offer coverage across networks.',
  },
];

const categories = [
  ['software', 'Software & Mobile'],
  ['ux', 'UX/UI'],
  ['web-design', 'Web Design'],
  ['graphic-design', 'Graphic Design'],
];

export default function Projects() {
  return (
    <main className="max-w-5xl mx-auto py-12 px-6 text-navy">
      <h1 className="text-4xl font-bold">My work</h1>
      <nav aria-label="Work categories" className="flex flex-wrap gap-3 mt-6 mb-10">
        {categories.map(([id, label]) =>
          <Link key={id} className="rounded-full border border-teal-800 px-4 py-3 text-sm font-semibold hover:bg-teal-50" to={'/projects#'+id}>{label} ↓</Link>)}
      </nav>
      <section id="software" className="scroll-mt-8">
        <h2 className="text-3xl font-semibold mb-4">Software &amp; Mobile</h2>
        <p className="eyebrow">SwiftMobile Solutions · Current role</p>
      <p className="mt-3 mb-7 max-w-2xl text-slate-600">
        I started at UVM Soft and moved with my team to SwiftMobile Solutions. I design and build features for Widely and Swiftcom across iOS, Android and the web. I work in Swift and Kotlin on mobile and use React, Python, SQL and REST APIs across a codebase of around 30 repositories.
      </p>
      <Widely />
      <div className="grid md:grid-cols-2 gap-6">
        {[
          {
            name: 'CycleAway', slug: 'cycleaway', image: 'demo',
            url: 'https://cycleaway.vercel.app/demo', action: 'Try the live demo',
            detail: 'Book a bike, try checkout and reset your booking. The demo uses sample data and needs no personal details or payment.',
          },
          {
            name: 'AI design tool finder', slug: 'ai-comparator', image: 'main',
            url: 'https://ai-design-tools-comparator.vercel.app/', action: 'Explore the tools',
            detail: 'Search 47 tools by task and budget, compare up to three side by side and export filtered results as a CSV.',
          },
        ].map(({name, slug, image, url, action, detail}) => (
          <article key={slug} className="flex flex-col border border-slate-200 bg-white overflow-hidden">
            <img src={`/projects/${slug}/${image}.jpg`} alt={name + ' interface'} className="w-full aspect-video object-cover object-top"/>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-2xl font-semibold">{name}</h3>
              <p className="my-4 text-slate-700 flex-1">{detail}</p>
              <div className="flex flex-wrap items-center gap-4">
                <a className="explore" href={url}>{action} ↗</a>
                <Link className="underline" to={'/projects/' + slug} aria-label={name + ' project details'}>Project details</Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      </section>
      <section id="ux" className="scroll-mt-8 mt-12">
        <h2 className="text-3xl font-semibold mb-5">UX/UI</h2>
        <div className="grid md:grid-cols-2 gap-5">
        <article className="rounded-2xl p-7 bg-[#e3e8f3]">
          <p className="eyebrow">UX work experience · London</p>
          <h3 className="text-2xl font-semibold mt-3">Creative Navy</h3>
          <p className="mt-2 font-semibold text-sm">King’s College London · Distinction · 2023</p>
          <p className="my-4">During the UX Design Career Accelerator, presented in collaboration with FourthRev, I worked with Creative Navy, a London UX agency, on a team design sprint. I turned research findings into user flows and Figma prototypes, then tested the flows with users.</p>
          <Link className="underline font-semibold" to="/projects/kings-ux">My role in the design sprint →</Link>
        </article>
      <article className="rounded-2xl p-7 bg-teal-50">
        <p className="eyebrow">Usability testing · HabitHero</p>
        <h3 className="text-2xl font-semibold my-3">What happens to a draft when you tap Cancel?</h3>
        <p className="mb-5">Testing a fitness app prototype revealed why people hesitated before sharing a streak. I proposed clearer choices for saving or discarding their draft.</p>
        <Link className="underline font-semibold" to="/projects/ux-case-study">Explore the fitness app case study →</Link>
      </article>
        </div>
      </section>
      <section id="web-design" className="scroll-mt-8 mt-12">
        <h2 className="text-3xl font-semibold mb-5">Web Design</h2>
        <div className="grid md:grid-cols-2 items-center rounded-2xl overflow-hidden bg-[#f5e6dc] mb-5">
          <Link to="/projects/matrixeh"><img className="w-full" src="/design/web4.jpg" alt="Explore the MatrixEH responsive website layouts" /></Link>
        <div className="rounded-2xl p-7 bg-[#f5e6dc]">
          <p className="eyebrow">Visual design</p>
          <h3 className="text-2xl font-semibold mt-3">MatrixEH</h3>
          <p className="my-4">I design and build responsive websites, from initial concepts and wireframes through to polished, functional experiences. My approach combines visual design, usability and technical implementation, choosing the right platform for each project.</p>
          <p className="mb-4 text-sm"><strong>Tools &amp; platforms</strong><br />React · WordPress · Wix · Figma · HTML · CSS · JavaScript</p>
          <Link className="block underline font-semibold mb-3" to="/projects/matrixeh">See the MatrixEH case study →</Link>
        </div>
        </div>
      <div className="grid md:grid-cols-2 gap-5">
        {work.map(({ title, area, description, links }) => (
          <article key={title} className="flex flex-col rounded-xl bg-white border border-slate-200 border-t-4 border-t-accent p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest font-semibold text-teal-700">{area}</p>
            <h3 className="text-xl font-semibold mt-3 mb-2">{title}</h3>
            <p className="text-slate-600 flex-1">{description}</p>
            <div className="mt-5 flex flex-col gap-3 text-sm font-semibold">
              {links.map(([label, url]) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-teal-700">{label} ↗</a>
              ))}
            </div>
          </article>
        ))}
      </div>
        <Link className="inline-block mt-5 underline" to="/projects/portfolio">How I built this portfolio →</Link>
      </section>
      <GraphicGallery />
          <Link className="inline-block mt-5 underline" to="/about#fine-art">Explore my fine art background →</Link>
      <section className="mt-12 mb-12 border-y border-teal-900/20 py-8">
        <p className="eyebrow">Published writing · Medium</p>
        <h2 className="mt-3 mb-4 font-serif text-3xl">Can Facebook predict what you will eat tomorrow?</h2>
        <p className="max-w-2xl mb-4">In a one-week design sprint, I explored how people understand what appears in their Facebook feed and sketched ways to make those controls easier to find.</p>
        <a className="font-semibold underline" href="https://medium.com/@tzirljacobs/can-facebook-predict-what-you-will-eat-tomorrow-f001269c87dd">Read on Medium ↗</a>
      </section>
      <Link className="explore" to="/contact">Get in touch →</Link>
    </main>
  );
}
