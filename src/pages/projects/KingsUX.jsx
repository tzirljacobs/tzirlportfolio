import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function KingsUX() {
  const projectData = {
    title: 'Creative Navy UX Team Project',
    type: 'ux',
    overview:
      "A collaborative UX design sprint completed through King's College London's UX Career Accelerator program, partnering with Creative Navy.",
    sections: [
      {
        title: 'Key Contributions',
        type: 'list',
        content: [
          'Research synthesis and analysis',
          'Information architecture development',
          'Figma wireflow creation',
          'Prototype development',
          'User flow validation through usability testing',
          'Team collaboration and project management',
        ],
      },
    ],
    technologies: ['UX Research', 'Wireframes', 'Usability Testing'],

  };

  return <ProjectPage {...projectData} />;
}
