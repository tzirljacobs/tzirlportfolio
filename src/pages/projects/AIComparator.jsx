import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function AIComparator() {
  const projectData = {
    title: 'AI UX/UI Tool Comparator',
    type: 'website',
    overview: 'I built a searchable catalogue of AI design tools so designers can compare options by task and budget.',
    sections: [
      {
        title: 'From search to shortlist',
        content: 'Choose a design stage, such as user research or prototyping, then filter by price. Each result includes a description and a link to the tool. Export the filtered list as a CSV to share it with a team.',
      },
      {
        title: 'How I built it',
        content: 'I stored the catalogue as JSON inside a single HTML page. JavaScript filters the entries, updates the results count and generates the CSV directly in the browser.',
      },
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'JSON'],
    images: [{ url: '/projects/ai-comparator/main.jpg', caption: 'Search and filter AI design tools' }],
    liveLink: 'https://ai-design-tools-comparator.vercel.app/',


  };

  return <ProjectPage {...projectData} />;
}
