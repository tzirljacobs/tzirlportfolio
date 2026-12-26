import React from 'react';
import Hero from '../components/Hero';
import { Work } from './Projects';

export default function Home() {
  return <>
    <Hero />
    <div className="frame"><Work /></div>
    <div className="frame pb-12"><a className="explore" href="/contact">Get in touch →</a></div>
  </>;
}
