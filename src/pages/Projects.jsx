import Widely from '../components/Widely';
import { Development } from '../components/SkillsSnapshot';

import GraphicGallery from '../components/GraphicGallery';
import React from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-navy mb-10 text-center">
        Projects
      </h1>

      <Work />
      <Link className="underline" to="/projects/portfolio">How I built this portfolio →</Link>
    </div>
  );
}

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

export function Work() {
  return (
    <section id="work" className="py-12 text-navy">
      <p className="eyebrow mb-2">Current role · Full-stack developer</p>
      <h2 className="text-3xl font-semibold">SwiftMobile Solutions</h2>
      <p className="mt-3 mb-7 max-w-2xl text-slate-600">
        For three years, I’ve designed and built features for Widely and Swiftcom across iOS, Android and the web. I work in Swift and Kotlin on mobile and use React, Python, SQL and REST APIs across a codebase of around 30 repositories.
      </p>
      <Widely />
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

      <section className="my-10 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl p-7 bg-[#f5e6dc]">
          <p className="eyebrow">Visual design</p>
          <h2 className="text-2xl font-semibold mt-3">Web Design &amp; Development</h2>
          <p className="my-4">I design and build responsive websites, from initial concepts and wireframes through to polished, functional experiences. My approach combines visual design, usability and technical implementation, choosing the right platform for each project.</p>
          <p className="mb-4 text-sm"><strong>Tools &amp; platforms</strong><br />React · WordPress · Wix · Figma · HTML · CSS · JavaScript</p>
          <Link className="block underline font-semibold mb-3" to="/projects/matrixeh">See the MatrixEH case study →</Link>
          <Link className="underline" to="/about#fine-art">Explore my fine art background →</Link>
        </div>
        <article className="rounded-2xl p-7 bg-[#e3e8f3]">
          <p className="eyebrow">UX work experience · London</p>
          <h2 className="text-2xl font-semibold mt-3">Creative Navy</h2>
          <p className="mt-2 font-semibold text-sm">King’s College London · Distinction · 2023</p>
          <p className="my-4">During the UX Design Career Accelerator, presented in collaboration with FourthRev, I worked with Creative Navy, a London UX agency, on a team design sprint. I turned research findings into user flows and Figma prototypes, then tested the flows with users.</p>
          <Link className="underline font-semibold" to="/projects/kings-ux">My role in the design sprint →</Link>
        </article>
      </section>
      <h2 className="text-3xl font-semibold mt-12 mb-6">Interactive projects</h2>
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

      <article className="mt-8">
        <p className="eyebrow">Usability testing · HabitHero</p>
        <h2 className="text-2xl font-semibold my-3">What happens to a draft when you tap Cancel?</h2>
        <Link className="underline font-semibold" to="/projects/ux-case-study">Explore the fitness app case study →</Link>
      </article>
      <div className="mt-6"><Development /></div>
      <GraphicGallery />
      <section className="mt-12 mb-12 border-y border-teal-900/20 py-8">
        <p className="eyebrow">Published writing · Medium</p>
        <h2 className="mt-3 mb-4 font-serif text-3xl">Can Facebook predict what you will eat tomorrow?</h2>
        <p className="max-w-2xl mb-4">In a one-week design sprint, I explored how people understand what appears in their Facebook feed and sketched ways to make those controls easier to find.</p>
        <a className="font-semibold underline" href="https://medium.com/@tzirljacobs/can-facebook-predict-what-you-will-eat-tomorrow-f001269c87dd">Read on Medium ↗</a>
      </section>
    </section>
  );
}
