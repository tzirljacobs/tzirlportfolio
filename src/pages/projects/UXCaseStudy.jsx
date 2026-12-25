import React from 'react';
import ProjectPage from '../../components/ProjectPage';

const stages = [
  ['Discover', 'DAFpwnd-huM', 'I audited the fitness app and mapped the experience of someone trying to build a healthier routine. The research shifted my focus from setting goals to helping people see whether they were making progress.'],
  ['Define', 'DAFyQbhjdgA', 'I mapped the steps from tracking an activity to sharing a streak. I developed rough sketches into Figma wireframes and a clickable prototype, considering accessibility as I refined the layout.'],
  ['Develop', 'DAF2H3Gsh-w/TLMbEpmsTJ5wJrSkoAqHIg', 'I tested the sharing flow. People weren’t sure whether they could post without a comment or what would happen to a draft if they tapped Cancel. I recommended an explicit option to skip the comment and clearer labels for the draft decision.'],
];

export default function UXCaseStudy() {
  return <ProjectPage title="HabitHero" type="research"
    overview="How can people see the progress they’re making and share it on their own terms? I explored that question in a 2023 UX project at King’s College London."
    technologies={['User research','Journey mapping','Figma','Usability testing']}>
    {stages.map(([name,id,text],i)=>
      <section className="mb-8" key={id}>
        <h2 className="text-2xl font-semibold mb-2 text-navy">0{i+1} · {name}</h2>
        <p className="text-lg mb-3">{text}</p>
        {i===2 && <div className="rounded-xl bg-teal-50 p-5 mb-4">
          <p className="eyebrow">Proposed button labels</p>
          <p className="my-2">“Cancel” and “Continue” left the outcome unclear.</p>
          <p className="font-semibold text-teal-900">Clear draft &nbsp; / &nbsp; Keep draft</p>
        </div>}
        <a className="underline text-navy" href={'https://www.canva.com/design/'+id+'/view'}>View the {name} slides ↗</a>
      </section>)}
  </ProjectPage>;
}
