import { Development } from '../components/SkillsSnapshot';

import { designPortfolio } from '../portfolioLinks';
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
      title: 'UX Case Study Series',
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
      <h2 className="text-3xl font-semibold mb-6">Featured projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          {
            name: 'CycleAway', slug: 'cycleaway', image: 'demo',
            url: 'https://cycleaway.vercel.app/demo', action: 'Try the live demo',
            detail: 'Book a bike, try checkout and reset your booking. The demo uses sample data and needs no personal details or payment.',
          },
          {
            name: 'AI design tool comparator', slug: 'ai-comparator', image: 'main',
            url: 'https://ai-design-tools-comparator.vercel.app/', action: 'Explore the tools',
            detail: 'Find design tools by task and price, compare options and export a shortlist to share with your team.',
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
          <h2 className="text-2xl font-semibold mt-3">Graphic &amp; web design</h2>
          <p className="my-4">I bring my background in graphic design to typography, colour and layout. Alongside custom development, I’ve built a complete website in WordPress and helped update a Wix site.</p>
          <Link className="underline font-semibold" to="/about#fine-art">My fine art background →</Link>
        </div>
        <div className="rounded-2xl p-7 bg-[#e3e8f3]">
          <p className="eyebrow">UX research &amp; design</p>
          <h2 className="text-2xl font-semibold mt-3">From research to prototype</h2>
          <p className="my-4">Explore how I turn user research into personas, map journeys and test designs with interactive prototypes.</p>
          <div className="flex gap-4 flex-wrap font-semibold underline">
            <a href={designPortfolio}>View UX portfolio ↗</a>
            <Link to="/projects/kings-ux">Creative Navy case study →</Link>
          </div>
        </div>
      </section>
      <h2 className="text-3xl font-semibold">My work at SwiftMobile Solutions</h2>
      <p className="mt-3 mb-7 max-w-2xl text-slate-600">
        I design and build features for Widely and Swiftcom across web, Android and iOS. My work spans UX/UI design, React, Python, SQL and REST APIs in a codebase of around 30 repositories.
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
    </section>
  );
}
