import DemoInvite from '../../components/DemoInvite';
import React from 'react';
import ProjectPage from '../../components/ProjectPage';

export default function CycleAway() {
  const projectData = {
    title: 'CycleAway Rental App',
    type: 'fullstack',
    overview: 'I built CycleAway with React and Supabase. Customers can find bikes and manage rentals, while staff use a dashboard to manage bookings and inventory.',
    sections: [
      {
        title: 'How the full application works',
        type: 'list',
        content: [
          'Supabase handles sign-in and connects the app to PostgreSQL, where I modelled bikes, locations and bookings.',
          'React and Tailwind CSS power the booking forms and dashboards. Leaflet displays rental locations on a map.',
          'Stripe handles test payments. Vercel hosts the application.',
        ],
      },
      {
        title: 'How the demo works',
        content: 'The demo stores sample bookings in the current browser tab and simulates checkout. Visitors can reset their own bookings without changing the Supabase database or affecting other visitors.',
      },
    ],
    technologies: ['React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Stripe', 'Leaflet', 'Vercel'],
    images: [
      { url: '/projects/cycleaway/demo.jpg', caption: 'Interactive demo with sample bikes and simulated checkout' },
      { url: '/projects/cycleaway/booking.jpg', caption: 'Find bikes by location and rental dates' }],
  };

  return <ProjectPage {...projectData}><DemoInvite /></ProjectPage>;
}
