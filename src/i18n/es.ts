import type { Texts } from './en';

const es: Texts = {
  description: 'Alex Lopez, de España. Software para aerolíneas y hoteles, liderazgo de equipos y un proyecto empresarial propio.',
  skip: 'Ir al contenido',
  menu: { about: 'Sobre mí', experience: 'Experiencia', software: 'Software', find: 'Contacto', sections: 'Secciones', language: 'Idioma', companies: 'Empresas' },
  intro: 'Creo software para aerolíneas y hoteles, he liderado un equipo de desarrollo y construí un rig de minería de Ethereum con dos socios.',
  portrait: 'Retrato de Alex dibujado con pequeñas líneas de luz',
  photo: 'Alex mirando las colinas al atardecer',
  cv: 'Descargar CV (en inglés)',
  email: 'Correo',
  country: 'España',
  about: [
    'Vivo en España. Me encanta el software y me encanta trabajar viajando. También me interesan la tecnología, la economía y los deportes de velocidad.',
    'Mi trabajo se mueve entre el código, la infraestructura en la nube y las personas. También trabajo con hardware.',
  ],
  jobs: {
    nextflow: {
      role: 'Desarrollador full stack',
      line: 'Software para aerolíneas, desde diciembre de 2025',
      text: [
        'Trabajo en la tienda online de una aerolínea y en su flujo de reserva, desde las páginas que usan los viajeros hasta los servicios que hay detrás.',
        'Buena parte consiste en conectar sistemas. Integro proveedores de contenido de vuelos, guardo reservas, vuelos y disponibilidad en nuestra propia base de datos y envío datos de vuelos a metabuscadores. Todo funciona sobre AWS.',
      ],
    },
    hotelinking: {
      role: 'Team Lead',
      line: 'Tecnología hotelera, de 2023 a 2025',
      text: [
        'Más de 1.000 hoteles usan la plataforma de Hotelinking. Entré como desarrollador full stack y acabé liderando un equipo de hasta cinco personas.',
        'Liderar era planificar el trabajo, revisar código, acompañar a los desarrolladores júnior y decidir con producto y diseño qué construir después. También seguí desarrollando, tanto las aplicaciones como la infraestructura en la nube que las sostiene.',
      ],
    },
    mjolnir: {
      role: 'Cofundador',
      line: 'Minería de Ethereum, con dos socios',
      text: ['Construí mi propio rig para minar Ethereum junto a dos socios. Llamamos a nuestra sociedad Mjölnir Capital, por el martillo de Thor.'],
    },
    kinexio: {
      role: 'Especialista de soporte en el lanzamiento de una app móvil',
      line: 'Comercio, febrero de 2026',
      text: [
        'Estuve presente en el lanzamiento de una app móvil en un entorno comercial, junto al equipo de dirección de ventas y de atención técnica al cliente.',
        'Me encargué del soporte técnico y operativo durante la puesta en marcha, con el personal de las tiendas y las personas que usaban la app.',
      ],
    },
  },
};
export default es;
