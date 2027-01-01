const en = {
  description: 'Alex Lopez, from Spain. Software for airlines and hotels, team leadership and a venture of his own.',
  skip: 'Skip to content',
  menu: { about: 'About', experience: 'Experience', software: 'Software', find: 'Find me', sections: 'Sections', language: 'Language', companies: 'Companies' },
  intro: 'I build software for airlines and hotels, I have led a development team, and I built an Ethereum mining rig with two partners.',
  portrait: 'Portrait of Alex drawn with short lines of light',
  photo: 'Alex looking out over the hills at sunset',
  cv: 'Download CV',
  email: 'Email',
  country: 'Spain',
  about: [
    'I am based in Spain. I love software, and I love working while I travel. I am also interested in technology, economics and high-speed sports.',
    'My work moves between code, cloud infrastructure and people. I also work with hardware.',
  ],
  jobs: {
    nextflow: {
      role: 'Full Stack Developer',
      line: 'Airline software, since December 2025',
      text: [
        'I work on an airline’s online store and its booking flow, from the pages travellers use to the services behind them.',
        'A good part of it is connecting systems. I integrate flight content providers, keep bookings, flights and availability in our own database, and send flight data to metasearch engines. All of it runs on AWS.',
      ],
    },
    hotelinking: {
      role: 'Team Lead',
      line: 'Hotel technology, 2023 to 2025',
      text: [
        'Hotelinking’s platform is used by more than 1,000 hotels. I joined as a full stack developer and went on to lead a team of up to five people.',
        'Leading meant planning the work, reviewing code, mentoring junior developers and deciding with product and design what to build next. I kept building too, both the applications and the cloud infrastructure under them.',
      ],
    },
    mjolnir: {
      role: 'Co-founder',
      line: 'Ethereum mining, with two partners',
      text: ['I built my own mining rig to mine Ethereum together with two partners. We called our venture Mjölnir Capital, after Thor’s hammer.'],
    },
    kinexio: {
      role: 'Mobile App Launch Support Specialist',
      line: 'Retail, February 2026',
      text: [
        'I was on site for the launch of a mobile app in a retail environment, working next to the sales director and the technical customer service manager.',
        'My part was technical and operational support while the app went live, together with the shop staff and the people using it.',
      ],
    },
  },
};
export type Texts = typeof en;
export default en;
