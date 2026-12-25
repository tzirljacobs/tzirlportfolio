import React from 'react';
import { Code2, Database, Palette, Bot, Smartphone } from 'lucide-react';

export default function SkillsSnapshot() {
  return (
    <section className="bg-white py-12 px-6 text-navy">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center">Skills Snapshot</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center p-6 bg-softwhite rounded-lg hover:shadow-md transition-shadow">
            <Code2 size={32} className="text-accent mb-3" />
            <h3 className="font-semibold mb-2">Frontend</h3>
            <div className="text-sm text-center space-y-1">
              <p>JavaScript</p>
              <p>React</p>
              <p>Tailwind CSS</p>
            </div>
          </div>

          <div className="flex flex-col items-center p-6 bg-softwhite rounded-lg hover:shadow-md transition-shadow">
            <Database size={32} className="text-accent mb-3" />
            <h3 className="font-semibold mb-2">Backend</h3>
            <div className="text-sm text-center space-y-1">
              <p>Python</p>
              <p>SQL · PostgreSQL</p>
              <p>REST APIs</p>
              <p>Node.js</p>
            </div>
          </div>

          <div className="flex flex-col items-center p-6 bg-softwhite rounded-lg hover:shadow-md transition-shadow">
            <Palette size={32} className="text-accent mb-3" />
            <h3 className="font-semibold mb-2">Design</h3>
            <div className="text-sm text-center space-y-1">
              <p>Figma</p>
              <p>UX Research</p>
              <p>Wireframing</p>
              <p>WordPress · Wix</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export function Development(){
  return (
    <div className="grid md:grid-cols-2 gap-6 text-navy">
      <section className="rounded-xl bg-teal-50 p-6">
        <h2 className="flex gap-3 items-center font-semibold text-2xl">
          <Bot aria-hidden="true" /> Coding with AI
        </h2>
        <p className="my-4 leading-relaxed">I use AI to understand existing code, track down bugs and test changes. For CycleAway, I used ChatGPT and Codex to build a demo where visitors can book a bike, cancel and start again.</p>
        <ul className="flex flex-wrap gap-2 text-sm">
          {['Claude','Cursor','ChatGPT','Codex','Grok','GitHub Copilot'].map(tool =>
            <li className="rounded-full bg-white py-1 px-3" key={tool}>{tool}</li>)}
        </ul>
      </section>
      <section className="rounded-xl bg-slate-50 p-6">
        <h2 className="flex gap-3 items-center font-semibold text-2xl">
          <Smartphone aria-hidden="true" /> Mobile development
        </h2>
        <p className="my-4 leading-relaxed">At SwiftMobile Solutions, I work on mobile apps alongside full-stack web projects. I contributed to Widely’s VoIP app, which lets people make voice calls over the internet.</p>
        <dl className="space-y-2">
          <div className="flex gap-3"><dt className="font-semibold w-20">iOS</dt><dd>Swift in Xcode</dd></div>
          <div className="flex gap-3"><dt className="font-semibold w-20">Android</dt><dd>Kotlin in Android Studio</dd></div>
        </dl>
      </section>
    </div>
  );
}
