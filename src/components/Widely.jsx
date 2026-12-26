import React from 'react';

const play = 'https://play.google.com/store/apps/details?id=com.widelymobile.widely';
const apple = 'https://apps.apple.com/us/app/widely/id6753867421';

export default function Widely() {
  return <article id="widely" className="scroll-mt-20 grid md:grid-cols-2 bg-teal-50 rounded-2xl mb-5 overflow-hidden">
    <div className="p-6 md:p-9 self-center">
      <p className="eyebrow">Live product · iOS &amp; Android</p>
      <h3 className="text-3xl font-semibold mt-3">Widely Mobile</h3>
      <p className="my-4">Widely lets people manage several phone numbers in one app. They can choose which number to call from, make internet calls and send messages.</p>
      <p>I work on the calling experience, from designing interfaces to building features in Swift and Kotlin. I test changes, track down bugs and have helped bring the app to both stores.</p>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-semibold underline underline-offset-4">
        <a href={play}>Google Play ↗</a>
        <a href={apple}>App Store ↗</a>
      </div>
      <p className="mt-2 text-sm text-teal-900">1,000+ Android downloads on Google Play</p>
    </div>
    <figure className="self-center px-5 pb-6 md:pt-6">
      <div className="flex items-center justify-center gap-2">
        <img src="/projects/widely/calls.png" className="w-[30%] rounded-xl shadow-md" alt="Widely recent calls and messages" />
        <img src="/projects/widely/identity.png" className="w-[35%] rounded-xl shadow-lg" alt="Choosing a caller identity from several numbers" />
        <img src="/projects/widely/keypad.png" className="w-[30%] rounded-xl shadow-md" alt="Widely phone keypad" />
      </div>
      <figcaption className="mt-4 text-center text-xs text-slate-600">App screenshots from <a href={play} className="underline">Widely Mobile on Google Play</a></figcaption>
    </figure>
  </article>;
}
