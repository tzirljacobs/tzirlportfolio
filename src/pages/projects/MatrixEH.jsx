import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function MatrixEH() {
  const projectData = {
    title: 'MatrixEH Business Website',
    type: 'website',
    overview: 'I designed and built a responsive WordPress site for MatrixEH. These images document my original client work. The current website has changed since handover.',
    sections: [
      { title: 'From client brief to layout', content: 'I researched the business and its market, sketched a site structure and explored the visual direction with a moodboard. I mapped the main user journeys in Figma before refining the screens.' },
      { title: 'Building and handing over the site', content: 'I translated the designs into a responsive WordPress site, configured security, SEO and Google Analytics, and trained the client to manage the site.' },
    ],
    technologies: ['WordPress', 'Figma', 'Google Analytics', 'SEO'],
    images: ['Moodboard, colours and typography', 'Early website wireframes', 'Detailed page layouts', 'The original design across desktop, tablet and mobile'].map((caption,i)=>({caption,url:'/design/web'+[3,1,2,4][i]+'.jpg'})),
  };

  return <ProjectPage {...projectData} />;
}
