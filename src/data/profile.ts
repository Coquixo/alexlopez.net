// Facts that are the same in every language. The texts live in src/i18n.
export const person = {
  name: 'Alex Marcelo López Quiroga',
  shortName: 'Alex López',
  email: 'contact@alexlopez.net',
  linkedin: 'https://www.linkedin.com/in/alex-marcelo-lopez-quiroga5555/',
  github: 'https://github.com/Coquixo',
  // public/alex-lopez-cv.pdf. This copy leaves out the phone number on purpose.
  cv: '/alex-lopez-cv.pdf',
};

// Same order as `jobs` in src/i18n. `shape` is the drawing, see src/client/shapes.ts.
export const companies = [
  { id: 'nextflow', name: 'The Next Flow', shape: 'plane' },
  { id: 'hotelinking', name: 'Hotelinking', shape: 'hotel' },
  { id: 'mjolnir', name: 'Mjölnir Capital', shape: 'rig' },
  { id: 'kinexio', name: 'Kinexio', shape: 'phone' },
] as const;

// The Software section and its menu link appear as soon as this list has one project. Example:
// {
//   name: 'Project name',
//   text: { en: 'What it does, in one or two sentences.', es: 'Qué hace, en una o dos frases.' },
//   tech: 'Angular, Java, AWS',
//   links: [['GitHub', 'https://github.com/Coquixo/project']],
// },
// A language without its own text shows the English one.
type Project = {
  name: string;
  text: { en: string } & Partial<Record<'es' | 'de' | 'zh' | 'ar', string>>;
  tech: string;
  links: [label: string, url: string][];
};
export const software: Project[] = [];
