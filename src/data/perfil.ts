/**
 * Todos tus datos personales y textos del sitio viven acá.
 * Editá este archivo y el sitio se actualiza solo (no hace falta tocar componentes).
 */

export const perfil = {
  nombre: 'Valentina Valle',
  nombrePila: 'Valentina',
  apellido: 'Valle',
  ubicacion: 'Buenos Aires, Argentina',
  rol: 'Project manager de marketing',
  bajada: 'Campañas, lanzamientos y creadores de contenido, de la estrategia a la ejecución.',

  // Se usan en <title>, meta description y al compartir el link (Open Graph).
  seo: {
    titulo: 'Valentina Valle · Project manager de marketing y brand experience',
    descripcion:
      'Licenciada en Comunicación Social con seis años en marketing y brand experience (Cervecería Rabieta, Grupo La Emilia, Grupo Sancor Seguros). Busco sumarme a una agencia o a una marca como project manager, account, brand manager o en influencer marketing. Buenos Aires.',
  },

  contacto: {
    mail: 'valentina.valle@outlook.es',
    whatsappTexto: '+54 9 11 3840-6375',
    whatsappLink: 'https://wa.me/5491138406375',
    linkedin: 'https://www.linkedin.com/in/valentina-valle1',
    // Los PDF van en public/cv/ con exactamente estos nombres.
    cv: '/cv/CV_Valentina_Valle_2026.pdf',
    cvEn: '/cv/CV_Valentina_Valle_2026_EN.pdf',
  },

  navegacion: [
    { etiqueta: 'Sobre mí', href: '#sobre-mi' },
    { etiqueta: 'Qué busco', href: '#que-busco' },
    { etiqueta: 'Trabajos', href: '#proyectos' },
    { etiqueta: 'Trayectoria', href: '#trayectoria' },
  ],

  hero: {
    sello: 'Buscando mi próximo equipo',
  },

  sobreMi: {
    titulo: 'Sobre mí',
    texto:
      'Soy Licenciada en Comunicación Social, orientación Publicidad, con seis años en marketing y brand experience en Grupo Sancor Seguros, Cervecería Rabieta y Grupo La Emilia. Llevo campañas, lanzamientos y activaciones desde la estrategia hasta la ejecución, en portfolios multimarca: presupuestos, cronogramas y coordinación de equipos, agencias y proveedores. Uso IA todos los días para contenido, planificación y automatización.',
    // Se muestra en lugar de la foto (el sitio va sin foto).
    cita: 'Me muevo igual de cómoda en lo creativo que en lo operativo.',
    cifras: [
      { valor: '6', etiqueta: 'años en marketing y brand experience' },
      { valor: '11', etiqueta: 'marcas en simultáneo en Grupo La Emilia' },
      { valor: '3', etiqueta: 'marcas con identidad propia en Rabieta: Rabieta, Pampa y Guinness' },
      { valor: 'C1', etiqueta: 'de inglés' },
    ],
  },

  // Lo que sé hacer: máximo 3, texto corto y un ejemplo que linkea a su caso (slug de proyectos.ts).
  servicios: {
    titulo: 'Lo que sé hacer',
    bajada: 'Tres cosas que hice muchas veces y quiero seguir haciendo.',
    items: [
      {
        icono: 'gestion',
        titulo: 'Proyectos y cuentas',
        texto: 'Cronogramas, presupuestos y coordinación con áreas internas, agencias y proveedores, de punta a punta.',
        ejemplo: { texto: 'Eventos de 11 marcas a la vez', slug: 'portfolio-eventos-motos' },
      },
      {
        icono: 'lanzamiento',
        titulo: 'Marca y lanzamientos',
        texto: 'Campañas y lanzamientos para marcas con identidad, incluidas campañas globales adaptadas al mercado local.',
        ejemplo: { texto: 'DISOLUTA, edición limitada', slug: 'disoluta' },
      },
      {
        icono: 'eventos',
        titulo: 'Creadores y UGC',
        texto: 'Selección de perfiles, briefs y gestión de creadores de contenido para campañas y lanzamientos.',
        ejemplo: { texto: 'Una cerveza que se agotó con UGC', slug: 'influencers-ugc' },
      },
    ],
  },

  // Lo que me gustaría hacer: puestos en orden de preferencia y cómo quiero trabajar.
  busqueda: {
    titulo: 'Qué busco',
    bajada:
      'Quiero sumarme a un equipo en relación de dependencia, en una agencia o en una marca con identidad. Me interesan especialmente bebidas, gastronomía, lifestyle y consumo.',
    roles: [
      {
        titulo: 'Project manager o ejecutiva de cuentas',
        texto: 'En agencias creativas o integrales, llevando cuentas y proyectos de punta a punta.',
      },
      {
        titulo: 'Brand manager o coordinadora de marketing',
        texto: 'En marcas con identidad: bebidas, gastronomía, lifestyle y consumo.',
      },
      {
        titulo: 'Influencer marketing y contenidos',
        texto: 'Estrategia con creadores, UGC y contenidos.',
      },
    ],
    modalidad: ['Relación de dependencia', 'Full time o part time', 'Híbrido o remoto', 'Buenos Aires'],
    nota: 'De marzo a noviembre de 2027 curso Creatividad Integral en Brother, Escuela de Creativos, para sumar conceptualización y redacción a la gestión de proyectos.',
  },

  proyectos: {
    titulo: 'Trabajos realizados',
    bajada: 'Algunos proyectos que llevé. Elegí uno y te cuento cómo lo hice.',
  },

  marcas: {
    titulo: 'Marcas con las que trabajé',
    bajada: 'Bebidas, gastronomía, seguros y movilidad: marcas grandes y marcas chicas, cada una con su propia identidad.',
    items: [
      'Cervecería Rabieta',
      'Guinness',
      'Pampa',
      'Kakawa',
      'Grupo Sancor Seguros',
      'Suzuki',
      'MALAGUTI',
      'Motomel',
      'TVS',
      'Kove',
      'Morbidelli',
      'Benelli',
      'SYM',
      'Scott',
      'Orbea',
      'IKA',
    ],
  },

  trayectoria: {
    titulo: 'Trayectoria',
    items: [
      {
        fecha: 'Nov 2026 – hoy',
        empresa: 'Consultora freelance',
        rol: 'Marketing',
        actual: true,
        puntos: [
          'Influencer marketing para una empresa del exterior: reclutamiento y gestión de creadores UGC en Argentina.',
          'Campañas y proyectos de comunicación para locales gastronómicos.',
        ],
      },
      {
        fecha: 'Sep 2025 – Oct 2026',
        empresa: 'Grupo La Emilia',
        rol: 'Responsable de Eventos y Brand Experience',
        puntos: [
          'Eventos y activaciones de las marcas de motos, bicicletas y lifestyle del grupo, con cronogramas y presupuesto por marca.',
          'Coordinación con compras, logística, comercial, planta, distribuidores, agencias y proveedores.',
          'KPI del área, reportes y encuestas de satisfacción. Contenidos creativos y guiones junto a Marketing.',
        ],
      },
      {
        fecha: 'Jul 2023 – Sep 2025',
        empresa: 'Cervecería Rabieta',
        rol: 'Marketing & Brand Experience Senior',
        puntos: [
          'Marketing y brand experience de Rabieta, Pampa y Guinness, cada una con su identidad.',
          'Adaptación de las campañas globales de Guinness al mercado argentino, bajo los lineamientos de Diageo.',
          'Lanzamiento de una cerveza con creadores UGC que seleccioné y briefeé: se agotó y abrió un canal nuevo para la compañía.',
          'Campañas digitales con redes, influencers y prensa. Presupuesto del área y proveedores.',
        ],
      },
      {
        fecha: 'Dic 2020 – Jul 2023',
        empresa: 'Grupo Sancor Seguros',
        rol: 'De pasante a Analista de Relaciones Institucionales',
        puntos: [
          'Eventos corporativos y sponsoreo a nivel nacional.',
          'Presupuesto del área y experiencias en Movistar Arena y Teatro El Nacional.',
        ],
      },
    ],
    formacion: [
      { titulo: 'Creatividad Integral', detalle: 'Brother, Escuela de Creativos · 2027' },
      { titulo: 'Licenciatura en Comunicación Social, orientación Publicidad', detalle: 'UCES · 2026' },
      { titulo: 'Liderazgo y Gestión de Equipos', detalle: 'Coderhouse · 2024' },
    ],
    idiomas: 'Español nativo · Inglés C1 · Portugués básico',
    herramientas: 'SAP · Pilot · Emblue · Canva (avanzado) · Illustrator (básico) · Microsoft Office',
  },

  contactoSeccion: {
    titulo: 'Hablemos',
    bajada: 'Si tu agencia o tu marca busca a alguien para llevar proyectos, cuentas o creadores, escribime y te cuento más.',
  },
};

export type Perfil = typeof perfil;
