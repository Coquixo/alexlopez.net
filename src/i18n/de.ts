import type { Texts } from './en';

const de: Texts = {
  description: 'Alex Lopez aus Spanien. Software für Fluggesellschaften und Hotels, Teamleitung und ein eigenes Unternehmen.',
  skip: 'Zum Inhalt springen',
  menu: { about: 'Über mich', experience: 'Erfahrung', software: 'Software', find: 'Kontakt', sections: 'Abschnitte', language: 'Sprache', companies: 'Unternehmen' },
  intro: 'Ich entwickle Software für Fluggesellschaften und Hotels, habe ein Entwicklungsteam geleitet und mit zwei Partnern ein Ethereum-Mining-Rig gebaut.',
  portrait: 'Porträt von Alex, gezeichnet aus kurzen Lichtstrichen',
  photo: 'Alex blickt bei Sonnenuntergang über die Hügel',
  cv: 'Lebenslauf (Englisch)',
  email: 'E-Mail',
  country: 'Spanien',
  about: [
    'Ich lebe in Spanien. Ich liebe Software, und ich liebe es, auf Reisen zu arbeiten. Außerdem interessiere ich mich für Technologie, Wirtschaft und Geschwindigkeitssport.',
    'Meine Arbeit bewegt sich zwischen Code, Cloud-Infrastruktur und Menschen. Ich arbeite auch mit Hardware.',
  ],
  jobs: {
    nextflow: {
      role: 'Full-Stack-Entwickler',
      line: 'Software für Fluggesellschaften, seit Dezember 2025',
      text: [
        'Ich arbeite am Onlineshop einer Fluggesellschaft und an ihrem Buchungsprozess, von den Seiten für die Reisenden bis zu den Diensten dahinter.',
        'Ein großer Teil davon ist das Verbinden von Systemen. Ich binde Anbieter von Flugdaten an, halte Buchungen, Flüge und Verfügbarkeiten in unserer eigenen Datenbank und liefere Flugdaten an Metasuchmaschinen. Alles läuft auf AWS.',
      ],
    },
    hotelinking: {
      role: 'Teamleiter',
      line: 'Hoteltechnologie, 2023 bis 2025',
      text: [
        'Mehr als 1.000 Hotels nutzen die Plattform von Hotelinking. Ich begann als Full-Stack-Entwickler und leitete später ein Team von bis zu fünf Personen.',
        'Dazu gehörte, die Arbeit zu planen, Code zu prüfen, Junior-Entwickler zu begleiten und mit Produkt und Design zu entscheiden, was als Nächstes entsteht. Ich habe auch weiter entwickelt, sowohl die Anwendungen als auch die Cloud-Infrastruktur darunter.',
      ],
    },
    mjolnir: {
      role: 'Mitgründer',
      line: 'Ethereum-Mining, mit zwei Partnern',
      text: ['Ich habe mein eigenes Mining-Rig gebaut, um gemeinsam mit zwei Partnern Ethereum zu schürfen. Unser Unternehmen nannten wir Mjölnir Capital, nach Thors Hammer.'],
    },
    kinexio: {
      role: 'Support-Spezialist für den Start einer mobilen App',
      line: 'Einzelhandel, Februar 2026',
      text: [
        'Ich war beim Start einer mobilen App im Einzelhandel vor Ort und arbeitete mit der Vertriebsleitung und der Leitung des technischen Kundendienstes zusammen.',
        'Meine Aufgabe war der technische und operative Support während der Einführung, gemeinsam mit dem Personal der Geschäfte und den Menschen, die die App nutzten.',
      ],
    },
  },
};
export default de;
