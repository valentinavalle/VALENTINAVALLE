/**
 * Los casos del portfolio. Cada objeto de la lista genera su propia página en /proyectos/<slug>.
 *
 * - El orden de la lista define el número (01, 02, 03…).
 * - Las fotos se toman solas de src/assets/proyectos/<slug>/ (la primera es la portada).
 * - Los campos con "?" son opcionales: si no los completás, esa sección no se muestra.
 *
 * Para sumar un caso: copiá un bloque, cambiá el slug, creá la carpeta con ese nombre
 * en src/assets/proyectos/ y listo (más detalles en el README).
 */

export interface Dato {
  valor: string;
  etiqueta: string;
}

export interface Proyecto {
  /** Va en la URL: /proyectos/<slug>. Sin espacios ni acentos. Es también el nombre de la carpeta de fotos. */
  slug: string;
  /** Marca o cliente (se muestra arriba del título). */
  marca: string;
  titulo: string;
  /** Una o dos frases: se usa como meta description al compartir el caso. */
  descripcion: string;
  etiquetas: string[];
  /** En qué grupo aparece en el home: casos de marca o de experiencias. */
  tipo: 'marca' | 'experiencia';
  /** Sello sobre la tarjeta (ej. "EN CURSO"). */
  sello?: string;
  desafio?: string;
  /** Un texto o una lista de puntos. */
  hice: string | string[];
  resultado?: string;
  /** Resultado grande, amarillo sobre rojo. */
  destacado?: string;
  /** Cifras grandes (ej. 6 marcas). */
  cifras?: Dato[];
  /** Chips con eventos puntuales. */
  eventos?: string[];
  /** Textos alternativos de las fotos, en el mismo orden que los nombres de archivo (opcional). */
  alts?: string[];
}

export const proyectos: Proyecto[] = [
  {
    slug: 'influencers-ugc',
    tipo: 'marca',
    marca: 'Rabieta, Pampa y Guinness',
    titulo: 'Influencers y UGC para tres marcas a la vez',
    descripcion:
      'Campañas con creadores para Rabieta, Pampa y Guinness en simultáneo, y el lanzamiento de una cerveza con creadores UGC que se agotó y abrió un canal nuevo para la compañía.',
    etiquetas: ['Influencers', 'UGC'],
    sello: 'SE AGOTÓ',
    desafio: 'Sostener comunicación con creadores para tres marcas con personalidades distintas.',
    hice: [
      'Lancé una cerveza con una campaña de creadores UGC que seleccioné y briefeé yo.',
      'Selección de perfiles, negociación de fees y condiciones, y coordinación de campañas UGC.',
      'Adaptación de las campañas globales de Guinness al mercado argentino, bajo los lineamientos de Diageo.',
      'Además capacité a nuevos ingresos del equipo.',
    ],
    resultado: 'La cerveza se agotó y abrió un canal que la compañía nunca había usado.',
  },
  {
    slug: 'rabieta-x-kakawa',
    tipo: 'marca',
    marca: 'Cervecería Rabieta × Kakawa',
    titulo: 'Una cerveza de chocolate en colaboración',
    descripcion:
      'Una cerveza de chocolate en colaboración con Kakawa: propuse la alianza, acordé las condiciones y coordiné el lanzamiento.',
    etiquetas: ['Lanzamiento', 'Colaboración'],
    desafio: 'Generar un lanzamiento distinto y atraer público nuevo con otra marca.',
    hice: 'Propuse la colaboración con la chocolatería, acordé las condiciones y coordiné el lanzamiento de punta a punta.',
  },
  {
    slug: 'disoluta',
    tipo: 'marca',
    marca: 'Cervecería Rabieta',
    titulo: 'DISOLUTA, una edición limitada con relato',
    descripcion:
      'DISOLUTA, una coffee stout añejada en barricas de bourbon creada con la maestra cervecera y un poeta. Lideré el concepto, el cobranding y la comunicación.',
    etiquetas: ['Lanzamiento', 'Cobranding'],
    desafio: 'Lanzar un estilo único que se diferenciara del resto de la línea.',
    hice: 'Una coffee stout añejada en barricas de bourbon, creada junto a la maestra cervecera y un poeta. Lideré el concepto, el cobranding con tostadores de café de especialidad y la comunicación.',
    resultado: 'Una cerveza con historia propia, más allá del estilo.',
  },
  {
    slug: 'primavera-pampa-rabieta',
    tipo: 'marca',
    marca: 'Pampa y Rabieta · Cervecería Rabieta',
    titulo: 'Primavera: flores en el vaso',
    descripcion:
      'Una campaña de primavera para Pampa y Rabieta: picnic, creadores de contenido, difusión en medios y una cerveza de perfil floral.',
    etiquetas: ['Campaña', 'Creadores', 'Lanzamiento'],
    desafio: 'Celebrar la llegada de la primavera con acciones de marca para vivir y compartir.',
    hice: 'Para Pampa organicé un picnic de primavera con producción de materiales, una campaña con creadores de contenido y difusión en medios. Desde Rabieta lanzamos una cerveza de perfil floral que unió las flores con el sabor.',
    resultado: 'Campaña con presencia en redes y en medios, y una experiencia de marca propia de la temporada.',
  },
  {
    slug: 'brut-ipa-rose',
    tipo: 'marca',
    marca: 'Cervecería Rabieta',
    titulo: 'Brut IPA Rosé, por la prevención del cáncer de mama',
    descripcion:
      'Una campaña de octubre por la prevención del cáncer de mama: envíos especiales junto a otras marcas e invitaciones al bar para degustar una cerveza especial.',
    etiquetas: ['Campaña', 'Cobranding'],
    hice: 'Una campaña de octubre con envíos especiales armados junto a otras marcas en alianza con Rabieta, e invitaciones al bar para degustar una cerveza especial.',
  },
  {
    slug: 'cafeteria-de-barrio',
    tipo: 'marca',
    marca: 'Cafetería de especialidad · Buenos Aires',
    titulo: 'Dos campañas para que el barrio la conozca',
    descripcion:
      'Una cafetería de especialidad que reabrió en un local nuevo y quería hacerse conocida en el barrio: dos campañas cerradas, una en el local y otra con instituciones cercanas.',
    etiquetas: ['Campaña', 'Gastronomía'],
    sello: 'EN CURSO',
    desafio: 'Reabrir en un local nuevo y sumar clientes del barrio, sin sumar un fee mensual.',
    hice: [
      'Una campaña en el local: un especial del día a precio promo, con afiches en la cafetería y en el barrio.',
      'Una campaña con 9 instituciones cercanas: 800 flyers con descuento y un beneficio diario para quienes se suman a la comunidad.',
      'Coordino instituciones e impresiones, y mido canjes y resultados para decidir los próximos pasos.',
    ],
    resultado: 'En marcha desde noviembre de 2026. Cuando cierre, sumo acá los resultados.',
  },
  {
    slug: 'portfolio-eventos-motos',
    tipo: 'experiencia',
    marca: '11 marcas · Grupo La Emilia',
    titulo: 'Única responsable de eventos para todo un portfolio',
    descripcion:
      'Responsable única de los eventos de 11 marcas en Grupo La Emilia: calendario, presupuesto, proveedores, logística, viajes y reporting.',
    etiquetas: ['Eventos', 'Gestión de proyectos'],
    hice: [
      'Planificación del calendario anual, presupuesto, control de desvíos y gestión en SAP.',
      'Búsqueda y negociación con proveedores, logística, viajes, merch, montaje, cierre y reporting de cada evento.',
      'Coordinación con marketing, comercial, concesionarios, agencias y diseño.',
    ],
    cifras: [
      { valor: '11', etiqueta: 'marcas' },
      { valor: '1', etiqueta: 'responsable' },
    ],
    eventos: ['Agrobikes', 'Expomoto Gualeguaychú', 'Supercross Suzuki', 'Rider Fest', 'Motobeat', 'Moto Travel Fest'],
  },
  {
    slug: 'malaguti-lanzamiento',
    tipo: 'experiencia',
    marca: 'MALAGUTI · Grupo La Emilia',
    titulo: 'Lanzamiento de una marca nueva en Argentina',
    descripcion:
      'Lideré de punta a punta el lanzamiento de MALAGUTI en Argentina: venue, timing, kit de invitación para prensa e influencers y show en vivo.',
    etiquetas: ['Lanzamiento', 'Eventos'],
    desafio: 'Presentar en sociedad una marca de motos recién llegada al mercado local.',
    hice: 'Lideré el evento de punta a punta: comparativa de venues, propuesta de timing, kit de invitación para prensa e influencers y contratación del show en vivo.',
    resultado: 'Lanzamiento en Rosa Negra con prensa e influencers presentes.',
  },
  {
    slug: 'motomel-shark-150',
    tipo: 'experiencia',
    marca: 'Motomel · Festival Un Poco de Ruido, Vélez',
    titulo: 'Pre-lanzamiento de la Shark 150',
    descripcion:
      'Una activación con jam en vivo en el festival Un Poco de Ruido para mostrar la Shark 150 antes de su salida y captar contactos propios para la marca.',
    etiquetas: ['Activación', 'Pre-lanzamiento'],
    desafio: 'Mostrar una moto nueva en un festival de música y generar contacto real con el público.',
    hice: 'Diseñé una activación con jam en vivo donde el público tocaba instrumentos en tandas, más registro por QR con sorteo de una Skua 150. Armé el brief y coordiné a las promotoras.',
    resultado: 'Contactos propios captados para la marca y producto presentado antes de su salida.',
  },
];

export const numeroDe = (indice: number) => String(indice + 1).padStart(2, '0');
