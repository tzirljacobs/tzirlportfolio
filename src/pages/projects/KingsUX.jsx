import UXQualification from '../../components/UXQualification';
import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function KingsUX() {
  const projectData = {
    title: 'Creative Navy · UX design sprint',
    type: 'ux',
    overview:
      "I gained industry experience with Creative Navy, a London UX design agency, through the King’s College London UX Design Career Accelerator, presented in collaboration with FourthRev. I completed the programme with Distinction in 2023. Our team worked from research findings to a testable prototype.",
    sections: [
      {
        title: 'From research to structure',
        content: 'I worked with the team to synthesise research and organise the information people needed at each step. I connected screens in Figma to show how users would move through the experience.',
      },
      {
        title: 'Testing the flow',
        content: 'I helped turn the wireframes into a prototype and validate the user flows through usability testing. I also helped coordinate the team’s work during the sprint.',
      },
    ],
    technologies: ['UX Research', 'Wireframes', 'Usability Testing'],

  };

  return <ProjectPage {...projectData}><UXQualification /></ProjectPage>;
}
