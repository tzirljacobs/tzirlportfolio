import React from 'react';
import Hero from '../components/Hero';
import SkillsSnapshot from '../components/SkillsSnapshot';
import { Work } from './Projects';

export default function Home() {
  return <>
    <Hero />
    <div className="frame"><Work /></div>
    <SkillsSnapshot />
  </>;
}
