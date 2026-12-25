import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function CycleAway() {
  const projectData = {
    title: 'CycleAway Rental App',
    type: 'fullstack',
    overview:
      'A full-stack React app built from scratch for managing a cycle rental service with real-time customer and employee dashboards.',
    sections: [
      {
        title: 'Key Features',
        type: 'list',
        content: [
          'Address autocomplete and live map display for location services',
          'Role-based authentication for customers and employees',
          'Integrated Stripe payment processing',
          'Print functionality for rental agreements and receipts',
          'Real-time asset tracking system',
          'Custom PostgreSQL schema design',
        ],
      },
    ],
    technologies: ['React', 'Supabase', 'PostgreSQL'],
    images: [{ url: '/projects/cycleaway/booking.jpg', caption: 'Find bikes by location and rental dates' }],
    liveLink: 'https://cycleaway.vercel.app',

  };

  return <ProjectPage {...projectData} />;
}
