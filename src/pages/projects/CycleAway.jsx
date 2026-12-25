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
        title: 'Try a rental',
        content: 'Choose a bike, sign up as a fictional rider and confirm a simulated booking. No email or card is required. Your demo bookings stay in this tab. Cancel a rental or select Reset demo to start again.',
      },
      {
        title: 'Key Features',
        type: 'list',
        content: [
          'Address autocomplete and live map display for location services',
          'Role-based authentication for customers and employees',
          'Stripe test checkout in the full app',
          'Print functionality for rental agreements and receipts',
          'Real-time asset tracking system',
          'Custom PostgreSQL schema design',
        ],
      },
    ],
    technologies: ['React', 'Supabase', 'PostgreSQL'],
    images: [
      { url: '/projects/cycleaway/demo.jpg', caption: 'Interactive demo with sample bikes and simulated checkout' },
      { url: '/projects/cycleaway/booking.jpg', caption: 'Find bikes by location and rental dates' }],
    liveLink: 'https://cycleaway.vercel.app/demo',
    liveLinkText: 'Try the CycleAway demo',

  };

  return <ProjectPage {...projectData} />;
}
