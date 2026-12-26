import { Development } from '../components/SkillsSnapshot';
import React from 'react';
import {
  Code2,
  Lightbulb,
  GraduationCap,
  Palette,
  BookOpen,
  Rocket,
} from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      {/* Profile Section */}
      <div className="grid md:grid-cols-[2fr,1fr] gap-12 items-start mb-16">
        <div>
          <h1 className="text-4xl font-bold text-navy mb-6">About Me</h1>
          <div className="space-y-4 text-lg text-slate-700">
            <p>
              I’m a full-stack developer at SwiftMobile Solutions. My favourite part of the job is taking a screen from the first design through to working code, then testing how it feels to use.
            </p>
            <p>
              Before moving into software, I headed the Art Department at a UK secondary school. Teaching taught me to break complex ideas into clear steps. I use that same skill when I design a user journey.
            </p>
            <p>
              In 2023, I completed the King’s College London UX Design Career Accelerator with <strong>Distinction</strong>. The programme was presented in collaboration with FourthRev. As part of the programme, I worked with Creative Navy on a UX design sprint. I use user research, journey maps and Figma prototypes to explore how people will move through a product. Usability tests and accessibility checks help me refine the interface.
            </p>
          </div>
        </div>

        <div className="md:sticky md:top-8">
          <div className="rounded-lg overflow-hidden shadow-lg bg-white p-6">
            <img
              src="/Tzirl Jacobs.jpg"
              alt="Tzirl Jacobs"
              className="w-full object-cover rounded-lg mb-6"
            />
            <div className="space-y-3">
              <h3 className="font-semibold text-navy">Quick Facts</h3>
              <ul className="text-sm space-y-2 text-slate-600">
                <li className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-accent shrink-0" />
                  <span><strong>Certificate of Higher Education (CertHE)</strong><br />The Open University</span>
                </li>
                <li className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-accent" />
                  Former Head of Art Department
                </li>
                <li className="flex items-center gap-2">
                  <BookOpen size={16} className="text-accent" />
                  Curriculum Development Expert
                </li>
                <li className="flex items-center gap-2">
                  <Code2 size={16} className="text-accent" />
                  Full Stack Developer
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-16"><Development /></div>
      {/* Journey Timeline */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-navy mb-8">My Journey</h2>
        <div className="space-y-12">
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Rocket size={24} className="text-accent" />
              </div>
              <div className="w-0.5 h-full bg-accent/20 mt-4"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Full-Stack Developer · UVM Soft → SwiftMobile Solutions
              </h3>
              <p className="text-slate-600 mb-4">
                I began this role at UVM Soft. When SwiftMobile Solutions was formed, I moved with my team and continued in the same role. Over three years across both companies, I’ve worked on mobile apps, corporate websites and customer portals for Widely and Swiftcom across roughly 30 repositories.
              </p>
              <dl className="space-y-4 text-slate-700">
                {[
                  ['Frontend and UX/UI', 'I design user journeys and build responsive interfaces with React and JavaScript.'],
                  ['Backend development', 'I work with Python, SQL and REST APIs to connect interfaces to services and data.'],
                  ['Mobile development', 'I write Swift in Xcode for iOS and Kotlin in Android Studio for Android.'],
                  ['Quality assurance', 'I test new features, investigate bugs and fix issues in existing code.'],
                  ['App store releases', 'I’ve helped bring apps to the Apple App Store and Google Play, working with the team through testing, bug fixes and submission.'],
                  ['Startup operations', 'I helped set up Widely’s Amazon Seller account so the team could sell eSIMs.'],
                ].map(([area, detail]) => (
                  <div key={area}>
                    <dt className="font-semibold text-navy">{area}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Code2 size={24} className="text-accent" />
              </div>
              <div className="w-0.5 h-full bg-accent/20 mt-4"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Web Design &amp; Development
              </h3>
              <p className="text-slate-600 mb-4">
                I studied web design at The Bold Edge and worked as a freelance web designer in 2022–23. For MatrixEH, I took a client brief from early wireframes to a responsive website, adapting the layout and navigation for desktop, tablet and mobile.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Tools &amp; platforms</strong><br />
                React · WordPress · Wix · Figma · HTML · CSS · JavaScript
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Palette size={24} className="text-accent" />
              </div>
              <div className="w-0.5 h-full bg-accent/20 mt-4"></div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Head of Art Department
              </h3>
              <p className="text-slate-600 mb-4">
                I led the art teaching team at a UK secondary school, wrote the curriculum and analysed GCSE results. Teaching students to guide a viewer’s eye still informs my design work. On a busy screen, I use contrast to draw attention to the main action and spacing to group related choices.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  Data Analysis
                </span>
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  Leadership
                </span>
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  Curriculum Design
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <GraduationCap size={24} className="text-accent" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Education & Early Career
              </h3>
              <p className="text-slate-600 mb-4">
                Started in education, specializing in curriculum development and
                creative education. Built foundational skills in project
                planning, user understanding, and creative problem-solving that
                would later prove essential in tech.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  Education
                </span>
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  Project Planning
                </span>
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                  Creative Direction
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-navy mb-6">What makes me different</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            ['Creative thinking', 'My art background shapes how I use spacing, contrast and visual hierarchy to guide people through a screen.'],
            ['Technical depth', 'I can follow a feature from a button on a phone through an API call to the database behind it.'],
            ['Versatility', 'Working in a startup has taken me from designing interfaces to debugging code and supporting app releases.'],
            ['AI-assisted development', 'I use AI tools to prototype ideas, investigate bugs and test how changes affect the user experience.'],
          ].map(([title, detail]) => (
            <div key={title} className="p-6 bg-softwhite rounded-lg">
              <h3 className="font-semibold text-navy mb-2">{title}</h3>
              <p className="text-slate-700">{detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="fine-art" className="mt-12 rounded-2xl bg-[#f5e6dc] p-7 md:p-10 text-navy">
        <p className="eyebrow">Fine art</p>
        <h2 className="my-3 text-3xl font-semibold">Beyond the Code</h2>
        <p className="max-w-2xl text-lg leading-relaxed">
          I’m a practising fine artist. I regularly enter art competitions and show my paintings in gallery exhibitions. Years of teaching art and leading an art department shaped how I design interfaces. Whether I’m painting a portrait or designing a screen, I think about where the eye lands first, how colour guides it and where to leave space.
        </p>
        <a className="mt-5 inline-block font-semibold underline underline-offset-4"
          href="https://www.instagram.com/tzirl_jacobs_art/" target="_blank" rel="noopener noreferrer">
          View my artwork on Instagram ↗
        </a>
      </section>
    </div>
  );
}
