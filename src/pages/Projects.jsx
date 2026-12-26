import { Development } from '../components/SkillsSnapshot';

import GraphicGallery from '../components/GraphicGallery';
import React from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const projects = [
    {
      title: 'Creative Navy UX Team Project',
      description:
        'A collaborative UX design sprint with Creative Navy, focusing on research synthesis and user flow validation.',
      technologies: 'UX Research · Wireframes · Usability Testing',
      link: '/projects/kings-ux',
    },
    {
      title: 'HabitHero · UX case study',
      description:
        'A comprehensive portfolio showcasing the complete UX design process across three key phases.',
      technologies: 'UX Process · Personas · Prototyping · Testing',
      link: '/projects/ux-case-study',
    },
    {
      title: 'Developer Portfolio',
      description: 'I built this site in React with reusable project pages and responsive layouts.',
      technologies: 'React · Tailwind CSS',
      link: '/projects/portfolio',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-navy mb-10 text-center">
        Projects
      </h1>

      <Work />
      <h2 className="text-2xl font-semibold text-navy mb-6">Other projects</h2>
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-semibold text-navy mb-2">
              {project.title}
            </h2>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-3 justify-between items-center">
              <span className="text-navy font-medium text-sm">
                {project.technologies}
              </span>
              <Link
                to={project.link}
                className="bg-accent text-navy shrink-0 px-4 py-2 rounded hover:bg-accent/90 transition-colors"
              >
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const work = [
  {
    title: 'Widely VoIP',
    area: 'Mobile app',
    links: [['Widely web app sign-in', 'https://webapp.widely-mobile.com/login']],
    description: 'I worked on the calling app’s interface and features, tested changes and fixed bugs on mobile.',
  },
  {
    title: 'Widely',
    links: [['Visit Widely', 'https://widely-mobile.com/en/']],
    area: 'Corporate website',
    description: 'I helped build the site where visitors can explore Widely’s SIM and eSIM options and compare international rates.',
  },
  {
    title: 'SwiftMobile Solutions',
    links: [
      ['Visit Swift Platform', 'https://swiftmobilesolutions.com/'],
      ['Partner portal sign-in', 'https://portal.swiftmobilesolutions.com/login'],
    ],
    area: 'Corporate website',
    description: 'I contributed to the corporate website. Today it introduces Swift Platform to mobile network operators.',
  },
];

export function Work() {
  return (
    <section id="work" className="py-12 text-navy">
      <p className="eyebrow mb-2">Current role · Full-stack developer</p>
      <h2 className="text-3xl font-semibold">SwiftMobile Solutions</h2>
      <p className="mt-3 mb-7 max-w-2xl text-slate-600">
        For the past three years, I’ve designed and built features for Widely and Swiftcom across web, Android and iOS. My work spans UX/UI design, React, Python, SQL and REST APIs in a codebase of around 30 repositories.
        I also test features, fix bugs and record app demonstrations for Google Play and Apple App Store submissions.
      </p>
      <div className="grid md:grid-cols-3 gap-5">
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
      <div className="mt-6"><Development /></div>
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

      <section className="my-10 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl p-7 bg-[#f5e6dc]">
          <p className="eyebrow">Visual design</p>
          <h2 className="text-2xl font-semibold mt-3">Web Design &amp; Development</h2>
          <p className="my-4">I design and build responsive websites, from initial concepts and wireframes through to polished, functional experiences. My approach combines visual design, usability and technical implementation, choosing the right platform for each project.</p>
          <p className="mb-4 text-sm"><strong>Tools &amp; platforms</strong><br />React · WordPress · Wix · Figma · HTML · CSS · JavaScript</p>
          <Link className="block underline font-semibold mb-3" to="/projects/matrixeh">See the MatrixEH case study →</Link>
          <Link className="underline" to="/about#fine-art">Explore my fine art background →</Link>
        </div>
        <div className="rounded-2xl p-7 bg-[#e3e8f3]">
          <p className="eyebrow">UX research &amp; design</p>
          <h2 className="text-2xl font-semibold mt-3">HabitHero</h2>
          <p className="my-4">What happens to a draft when you tap Cancel? A fitness app prototype revealed how a single button label can leave people guessing.</p>
          <div className="flex gap-4 flex-wrap font-semibold underline">
            <Link to="/projects/ux-case-study">Explore HabitHero →</Link>
            <Link to="/projects/kings-ux">Creative Navy case study →</Link>
          </div>
        </div>
      </section>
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
