import React from 'react';

export default function DemoInvite() {
  return (
    <aside className="my-6 rounded-xl bg-navy text-white p-6">
      <h2 className="text-2xl font-semibold">CycleAway · Try the interactive demo</h2>
      <p className="my-3 max-w-2xl">Explore the booking system with sample data. Choose a bike, create a fictional rider profile, simulate checkout and manage your bookings.</p>
      <p className="mb-5 font-semibold">No personal details or payment required. Use Reset Demo anytime to start again.</p>
      <a className="inline-block rounded-lg bg-accent px-5 py-3 text-navy font-semibold hover:bg-white" href="https://cycleaway.vercel.app/demo">
        <span aria-hidden="true">▶ </span>Try Live Demo
      </a>
    </aside>
  );
}
