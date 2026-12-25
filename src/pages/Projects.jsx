import { Development } from '../components/SkillsSnapshot';
import DemoInvite from '../components/DemoInvite';
import { designPortfolio } from '../portfolioLinks';
import React from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const projects = [
    {
      title: 'AI UX/UI Tool Comparator',
      description:
        'Search AI design tools by task and price, then export a shortlist as a CSV file.',
      technologies: 'HTML · CSS · JavaScript',
      link: '/projects/ai-comparator',
    },
    {
      title: 'CycleAway Rental App',
      description:
        'A full-stack bike rental app. Try a booking with sample data and simulated checkout, then cancel it or reset the demo.',
      technologies: 'React · Supabase · PostgreSQL',
      link: '/projects/cycleaway',
    },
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
      <section className="my-8 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl p-7 bg-[#f5e6dc]">
          <p className="eyebrow">Visual design</p>
          <h2 className="text-3xl font-semibold mt-3">Graphic &amp; web design</h2>
          <p className="my-4">I bring my background in graphic design to typography, colour and layout. Alongside custom development, I’ve built a complete website in WordPress and helped update a Wix site.</p>
          <a href={designPortfolio} className="underline font-semibold">Explore my UX portfolio on Canva ↗</a>
        </div>
        <Link to="/projects/ai-comparator" className="rounded-2xl p-6 bg-[#e3e8f3]">
          <img loading="lazy" className="rounded-lg w-full h-40 object-cover object-top" src="/projects/ai-comparator/main.jpg" alt="AI design tools filtered by stage and price"/>
          <span className="block font-semibold mt-4">AI design tool comparator →</span>
        </Link>
      </section>
      <DemoInvite />
      <div className="flex flex-wrap gap-5 mt-6">

      <Link to="/projects/cycleaway" className="underline">CycleAway project details</Link>
      </div>
    </section>
  );
}
