// All the text on the site lives in this file.
export const site = {
  title: 'Alex Lopez',
  description:
    'Alex Lopez, from Spain. Software for airlines and hotels, team leadership and projects of his own.',
};

export const person = {
  name: 'Alex Marcelo Lopez Quiroga',
  shortName: 'Alex Lopez',
  location: 'Spain',
  email: 'contact@alexlopez.net',
  linkedin: 'https://www.linkedin.com/in/alex-marcelo-lopez-quiroga5555/',
  github: 'https://github.com/Coquixo',
  // public/alex-lopez-cv.pdf. This copy leaves out the phone number on purpose.
  cv: '/alex-lopez-cv.pdf',
};

export const intro =
  'I build software for airlines and hotels, I have led a development team, and I once built an Ethereum mining rig with two friends.';

// `shape` is the drawing shown next to the text. See src/client/shapes.ts.
export const experience = [
  {
    company: 'The Next Flow',
    shape: 'plane',
    line: 'Airline software, since December 2025',
    text: [
      'I work on an airline’s online store and its booking flow, from the pages travellers use to the services behind them.',
      'A good part of it is connecting systems. I integrate flight content providers, keep bookings, flights and availability in our own database, and send flight data to metasearch engines. All of it runs on AWS.',
    ],
  },
  {
    company: 'Hotelinking',
    shape: 'hotel',
    line: 'Hotel technology, 2023 to 2025',
    text: [
      'Hotelinking’s platform is used by more than 1,000 hotels. I joined as a developer and went on to lead a team of up to five people.',
      'Leading meant planning the work, reviewing code, mentoring junior developers and deciding with product and design what to build next. I kept building too, both the applications and the cloud infrastructure under them.',
    ],
  },
  {
    company: 'Mjölnir Capital',
    shape: 'rig',
    line: 'Ethereum mining, with two friends',
    text: [
      'I built my own mining rig to mine Ethereum together with two friends. We called our venture Mjölnir Capital, after Thor’s hammer.',
    ],
  },
  {
    company: 'Kinexio',
    shape: 'phone',
    line: 'Mobile app launch, February 2026',
    text: [
      'I was on site for the launch of a mobile app in a retail environment, working next to the sales director and the technical customer service manager.',
      'My part was technical and operational support while the app went live, together with the shop staff and the people using it.',
    ],
  },
];

// The Software section and its menu link appear as soon as this list has one project. Example:
// {
//   name: 'Project name',
//   text: 'What it does, in one or two sentences.',
//   tech: 'Angular, Java, AWS',
//   links: [['Code', 'https://github.com/Coquixo/project']],
// },
type Project = { name: string; text: string; tech: string; links: [label: string, url: string][] };
export const software: Project[] = [];

export const about = [
  'I am based in Spain. Spanish and Catalan are my native languages, and I work comfortably in English.',
  'My work moves between code, cloud infrastructure and people. I also work hands-on with AI tools, mainly Claude.',
];
