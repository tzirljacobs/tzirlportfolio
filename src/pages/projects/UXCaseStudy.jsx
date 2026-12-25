import { designPortfolio } from '../../portfolioLinks';
import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function UXCaseStudy() {
  const projectData = {
    title: 'UX Case Study Series',
    type: 'research',
    liveLink: designPortfolio,
    liveLinkText: 'View my UX portfolio on Canva',
    overview:
      'A comprehensive UX design portfolio showcasing the complete UX process through three key phases: Discover, Define, and Develop.',
    sections: [
      {
        title: 'Project Components',
        type: 'list',
        content: [
          'User Research and Analysis',
          'Persona Development',
          'User Flow Mapping',
          'Journey Mapping',
          'Wireframe Creation',
          'Interactive Prototyping',
          'Usability Testing and Iteration',
        ],
      },
    ],
    technologies: ['UX Process', 'Personas', 'Prototyping', 'Testing'],

  };

  return <ProjectPage {...projectData} />;
}
