const en = {
  description: 'Alex López, from Spain. Software for airlines and hotels, team leadership and a venture of his own.',
  skip: 'Skip to content',
  menu: { about: 'About', experience: 'Experience', software: 'Software', find: 'Find me', sections: 'Sections', language: 'Language', companies: 'Companies' },
  headline: 'Full Stack Developer · AWS Cloud',
  intro: 'I build software for airlines and hotels. Along the way, I have led a development team and built an Ethereum mining rig.',
  portrait: 'Portrait of Alex drawn with short lines of light',
  photo: 'Alex looking out over the hills at sunset',
  cv: 'Download CV',
  email: 'Email',
  country: 'Spain',
  about: [
    'Software is both my job and something I truly enjoy. Home is Spain, though few things beat working while travelling. My other interests are technology, economics and high-speed sports.',
    'My work brings together code, cloud infrastructure, hardware and the people behind them.',
  ],
  jobs: {
    nextflow: {
      role: 'Full Stack Developer',
      line: 'Airline software, since December 2025',
      text: [
        'At The Next Flow, I develop software for airlines, mainly an online store and its booking flow, from the pages travellers use to the services behind them.',
        'A good part of the job is making different systems talk to each other. That includes integrating flight content providers, keeping bookings, flights and availability in our own database, and sending flight data to metasearch engines. Everything runs on AWS.',
        'My work also covers web analytics with Google Analytics and Google Tag Manager, automated emails, and code quality checks with Sonar.',
      ],
    },
    hotelinking: {
      role: 'Team Lead',
      line: 'Hotel technology, 2023 to 2025',
      text: [
        'More than 1,000 hotels use Hotelinking’s platform. After joining as a full stack developer, I went on to lead a team of up to five people.',
        'Leading the team meant planning the work, reviewing code, mentoring junior developers and deciding with product and design what to build next. Hands-on development never stopped, both on the applications and on the cloud infrastructure under them.',
      ],
    },
    mjolnir: {
      role: 'Co-founder',
      line: 'Ethereum mining with two partners, 2021 to 2022',
      text: ['Mjölnir Capital was a venture with two partners, named after Thor’s hammer. Our goal was to mine Ethereum, and for that I built my own mining rig.'],
    },
    kinexio: {
      role: 'Mobile App Launch Support Specialist',
      line: 'Retail, February 2026',
      text: [
        'When a mobile app launched in a retail environment, I was there on site, working next to the sales director and the technical customer service manager.',
        'My part was technical and operational support while the app went live, alongside the shop staff and the people using it.',
      ],
    },
  },
};
export type Texts = typeof en;
export default en;
