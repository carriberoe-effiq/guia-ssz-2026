import { Procession, AgendaItem, Sponsor, Screen, Brotherhood, MustSee, CityMustSee, KeyPoint } from './types';

const PLACE_KEY = 'ssz_internal_vector';

export const SPONSORS: Sponsor[] = [
  {
    id: 'cancelo',
    name: 'Supermercados Cancelo',
    logo: 'assets/sponsors/cancelo.png',
    description: 'Compra rápida en el centro y a un paso de tu ruta.',
    phone: '+34622406712',
    website: '',
    email: '',
    address: 'Zamora (3 ubicaciones)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Supermercados%20Cancelo%2C%20Zamora%2C%20Espa%C3%B1a',
  },
  {
    id: 'suiz',
    name: 'Suiz System',
    logo: 'assets/sponsors/suiz-system.png',
    description: 'Fontanería sin obra y aislamientos sin obra.',
    phone: '+34615606066',
    website: 'https://www.fontaneriasinobrasalamanca.es/',
    email: 'info@fontaneriasinobra.es',
    address: 'Salamanca / Zamora',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Suiz%20System%2C%20Zamora%2C%20Espa%C3%B1a',
  },
  {
    id: 'karsal',
    name: 'Grupo Karsal',
    logo: 'assets/sponsors/karsal.png',
    description: 'Servicios profesionales en Zamora.',
    phone: '+34980514030',
    website: '',
    email: 'info@grupokarsal.es',
    address: 'Zamora',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grupo%20Karsal%20Zamora%2C%20Zamora%2C%20Espa%C3%B1a',
  },
  {
    id: 'tuokasion',
    name: 'tuOkasion.es',
    logo: 'assets/sponsors/tuokasion.png',
    description: 'Ocasiones y oportunidades locales.',
    website: 'https://www.tuokasion.es',
    email: 'info@tuokasion.es',
    address: 'Zamora (2 ubicaciones)',
    locations: [
      {
        label: 'Zamora',
        address: 'C/ Villalpando 46 bis, 49023 Zamora',
        phone: '+34646265617',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Calle%20Villalpando%2046%20bis%2C%2049023%20Zamora',
      },
      {
        label: 'Valcabado del Pan',
        address: 'Carretera Villacastín‑Vigo KM 273,5, 49172 Valcabado del Pan (Zamora)',
        phone: '+34980670715',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Carretera%20Villacast%C3%ADn-Vigo%20KM%20273.5%2C%2049172%20Valcabado%20del%20Pan%20Zamora',
      },
    ],
  },
  {
    id: 'haloterapia',
    name: 'Haloterapia',
    logo: 'assets/sponsors/haloterapia.png',
    description: 'Bienestar y cuidado personal.',
    phone: '+34689874119',
    website: 'https://haloterapiazamora.com',
    email: '',
    address: 'C/ Amargura, 10, 49013 Zamora',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=C%2F%20Amargura%2010%2C%2049013%20Zamora',
  },
  {
    id: 'mvbelleza',
    name: 'MV Belleza',
    logo: 'assets/sponsors/mvbelleza.png',
    description: 'Estética y belleza.',
    phone: '+34659076734',
    website: 'https://www.mvbelleza.es',
    email: 'info@mvbelleza.es',
    address: 'C/ Amargura, 10, 49013 Zamora',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=C%2F%20Amargura%2010%2C%2049013%20Zamora',
  },
];


export const PROJECT_SPONSOR_IDS = ['cancelo', 'suiz', 'karsal', 'tuokasion', 'haloterapia', 'mvbelleza'];

export const SPONSOR_BY_SECTION: Partial<Record<Screen, string>> = {
  [Screen.Plan]: 'cancelo',
  [Screen.Horarios]: 'suiz',
  [Screen.Mapa]: 'karsal',
  [Screen.Agenda]: 'tuokasion',
  [Screen.Imprescindibles]: 'haloterapia',
  [Screen.Consejos]: 'mvbelleza',
  [Screen.Detalle]: 'karsal',
};

export const BROTHERHOODS: Brotherhood[] = [
  { id: 'vera-cruz', name: 'Cofradía de la Santa Vera Cruz', processionDay: 'Jueves Santo', foundation: '1508', brothers: '2500', habit: 'Terciopelo morado', pasosOrTitulares: ['La Flagelación', 'La Caída', 'La Urna'] },
  { id: 'espiritu-santo', name: 'Hermandad del Cristo del Espíritu Santo', processionDay: 'Viernes de Dolores', foundation: '1974', brothers: '1000', habit: 'Estameña blanca', pasosOrTitulares: ['Cristo del Espíritu Santo'] },
  { id: 'luz-y-vida', name: 'Hermandad de Jesús, Luz y Vida', processionDay: 'Sábado de Pasión', foundation: '1988', brothers: '700', habit: 'Color hueso', pasosOrTitulares: ['Jesús, Luz y Vida'] },
  { id: 'borriquita', name: 'Real Cofradía de la Borriquita', processionDay: 'Domingo de Ramos', foundation: '1948', brothers: '150', habit: 'Raso blanco y púrpura', pasosOrTitulares: ['Entrada Triunfal'] },
  { id: 'tercera-caida', name: 'Hermandad de la Tercera Caída', processionDay: 'Lunes Santo', foundation: '1942', brothers: '2000', habit: 'Raso negro y blanco', pasosOrTitulares: ['Tercera Caída', 'Virgen de la Amargura'] },
  { id: 'buena-muerte', name: 'Hermandad del Cristo de la Buena Muerte', processionDay: 'Lunes Santo', foundation: '1974', brothers: '350', habit: 'Estameña blanca', pasosOrTitulares: ['Cristo de la Buena Muerte'] },
  { id: 'via-crucis', name: 'Cofradía de Jesús del Vía Crucis', processionDay: 'Martes Santo', foundation: '1938', brothers: '2000', habit: 'Estameña blanca', pasosOrTitulares: ['Nazareno de San Frontis', 'Virgen de la Esperanza'] },
  { id: 'siete-palabras', name: 'Hermandad de las Siete Palabras', processionDay: 'Martes Santo', foundation: '1968', brothers: '1600', habit: 'Estameña blanca y verde', pasosOrTitulares: ['Cristo de la Agonía'] },
  { id: 'silencio', name: 'Hermandad del Silencio', processionDay: 'Miércoles Santo', foundation: '1925', brothers: '2350', habit: 'Estameña blanca y rojo', pasosOrTitulares: ['Cristo de las Injurias'] },
  { id: 'capas-pardas', name: 'Hermandad de las Capas Pardas', processionDay: 'Miércoles Santo', foundation: '1956', brothers: '150', habit: 'Capa alistana', pasosOrTitulares: ['Cristo del Amparo'] },
  { id: 'esperanza', name: 'Cofradía de la Virgen de la Esperanza', processionDay: 'Jueves Santo', foundation: '2010', brothers: '2000', habit: 'Raso blanco y verde', pasosOrTitulares: ['Virgen de la Esperanza'] },
  { id: 'yacente', name: 'Hermandad de Jesús Yacente', processionDay: 'Jueves Santo', foundation: '1941', brothers: '1700', habit: 'Estameña blanca', pasosOrTitulares: ['Jesús Yacente'] },
  { id: 'congregacion', name: 'Cofradía de Jesús Nazareno (Congregación)', processionDay: 'Viernes Santo', foundation: '1651', brothers: '11500', habit: 'Percal negro', pasosOrTitulares: ['Camino del Calvario', 'Jesús Nazareno', 'Virgen de la Soledad'] },
  { id: 'santo-entierro', name: 'Real Cofradía del Santo Entierro', processionDay: 'Viernes Santo', foundation: '1593', brothers: '3400', habit: 'Terciopelo negro', pasosOrTitulares: ['La Urna', 'Virgen de los Clavos'] },
  { id: 'angustias', name: 'Cofradía de Nuestra Madre de las Angustias', processionDay: 'Viernes Santo', foundation: '1412', brothers: '4500', habit: 'Estameña blanca y negro', pasosOrTitulares: ['Nuestra Madre'] },
  { id: 'damas-soledad', name: 'Damas de la Virgen de la Soledad', processionDay: 'Sábado Santo', foundation: '1946', brothers: '3500', habit: 'Luto riguroso', pasosOrTitulares: ['Virgen de la Soledad'] },
  { id: 'resurreccion', name: 'Cofradía de la Resurrección', processionDay: 'Domingo de Resurrección', foundation: '1562', brothers: '1400', habit: 'Ropa de domingo', pasosOrTitulares: ['Jesús Resucitado', 'Virgen del Encuentro'] }
];

const RAW_PROCESSIONS: Procession[] = [ 
  {
    id: `2026_01`,
    name: `Traslado del Nazareno de San Frontis`,
    time: `20:30`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Jueves de Pasión`,
    dateLabel: `2026-03-26`,
    period: `Noche`,
    description: `Consulta el recorrido.`,
    image: PLACE_KEY,
    brotherhoodId: `via-crucis`,
    routeText: `A LAS 20:00 TENDRÁ LUGAR LA CELEBRACIÓN DE LA LITURGIA DE LA PALABRA, TRAS LA CUAL, A LAS 20:30 SALDRÁ DE LA IGLESIA DE SAN FRONTIS POR PLAZA DE SAN FRONTIS, CALLE FERMOSELLE, AVDA. DEL NAZARENO DE SAN FRONTIS, PUENTE DE PIEDRA, CALLE PUENTE, PLAZA DE SANTA LUCÍA, CALLE DE LOS HERREROS, CALLE ALFONSO XII, CALLE RAMOS CARRIÓN PASANDO POR LA PLAZA MAYOR DE PASO, CALLE SAN ANDRÉS, PLAZA DEL SEMINARIO PARA FINALIZAR EN LA IGLESIA DE SAN ANDRÉS.`,
    keyPoints: [
      {
        label: `Puente de Piedra`,
        description: `paso hacia el centro`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza Mayor`,
        description: `paso`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia de San Andrés`,
        description: `final`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Andr%C3%A9s%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_02`,
    name: `Cristo del Espíritu Santo`,
    time: `22:30`,
    location: `IGLESIA DEL SANTÍSIMO CRISTO DEL ESPÍRITU SANTO`,
    startPlace: `IGLESIA DEL SANTÍSIMO CRISTO DEL ESPÍRITU SANTO`,
    dayLabel: `Viernes de Dolores`,
    dateLabel: `2026-03-27`,
    period: `Noche`,
    description: `Acto: LOS HERMANOS SE COLOCARÁN ALREDEDOR DE DICHA PLAZA, SIN ENTRAR AL ATRIO, EN ELLA SE PROCLAMARÁ LA PASIÓN DE NUESTRO SEÑOR Y A CONTINUA`,
    image: PLACE_KEY,
    brotherhoodId: `espiritu-santo`,
    routeText: `A LAS 22.30 HORAS COMENZARÁ LA PROCESIÓN DESDE LA IGLESIA DEL SANTÍSIMO CRISTO DEL ESPÍRITU SANTO, CONTINUANDO POR LA CALLE ESPÍRITU SANTO, AVDA. DE LA FRONTERA, CALLE ALMARAZ, CALLE DE LA VEGA, SILLÓN DE LA REINA, CUESTA DEL MERCADILLO, RÚA DE LOS NOTARIOS, PLAZA DE LOS CIENTO, CALLE ARCIPRESTE, PLAZA FRAY DIEGO DE DEZA, PLAZA DE ARIAS GONZALO, TRAVESÍA DEL TRONCOSO, CALLE DEL TRONCOSO, PLAZA DE ANTONIO DEL ÁGUILA Y PLAZA DE LA CATEDRAL, DONDE LOS HERMANOS SE COLOCARÁN ALREDEDOR DE DICHA PLAZA, SIN ENTRAR AL ATRIO, EN ELLA SE PROCLAMARÁ LA PASIÓN DE NUESTRO SEÑOR Y A CONTINUACIÓN  EL CORO DE LA HERMANDAD INTERPRETARÁ EL “CHRISTUS FACTUS EST”. CONTINÚA LA PROCESIÓN POR LA RÚA DE LOS NOTARIOS, CUESTA DEL MERCADILLO, SILLÓN DE LA REINA, CALLE DE LA VEGA, CALLE ALMARÁZ, AVDA. DE LA FRONTERA, CTRA. DE ALMARÁZ, Y CALLE DEL ESPÍRITU SANTO, PARA RETORNAR AL TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Plaza de la Catedral`,
        description: `Christus Factus Est`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia del Espíritu Santo`,
        description: `salida y retorno`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20del%20Esp%C3%ADritu%20Santo%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_03`,
    name: `Jesús, Luz y Vida`,
    time: `20:00`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Sábado de Pasión`,
    dateLabel: `2026-03-28`,
    period: `Noche`,
    description: `Acto: TENDRÁ LUGAR EL ACTO DE CRECUERDO POR TODOS LOS FALLECIDOS, UNA VEZ FINALIZADO ESTE, REGRESO POR ROTONDA DEL CEMENTERIO, CALLE CABAÑAL`,
    image: PLACE_KEY,
    brotherhoodId: `luz-y-vida`,
    routeText: `A LAS 20:00 HORAS COMENZARÁ EL DESFILE PROCESIONAL DEL CONVENTO DEL TRÁNSITO, PARA PROSEGUIR POR RÚA DE LOS FRANCOS, PLAZA DE VIRIATO (SOLO PASO), PLAZA DE CLAUDIO MOYANO, CALLE EDUARDO BARRÓN, PLAZA DE SAN CIPRIANO, CUESTA DE SAN CIPRIANO, PLAZA DE SANTA LUCÍA, CALLE PUENTE, PUENTE DE PIEDRA (CRUZÁNDOLO), CALLE CABAÑALES, ROTONDA DEL CEMENTERIO, PARA ENTRAR EN EL APARCAMIENTO DEL CEMENTERIO SAN ATILANO, DONDE TENDRÁ LUGAR EL ACTO DE CRECUERDO POR TODOS LOS FALLECIDOS, UNA VEZ FINALIZADO ESTE, REGRESO POR ROTONDA DEL CEMENTERIO, CALLE CABAÑALES, PUENTE DE PIEDRA (CRUZÁNDOLO), CALLE PUENTE, PLAZA DE SANTA LUCÍA, CALLE DE LOS HERREROS, CALLE ALFONSO XII, CALLE RAMOS CARRIÓN, PLAZA DE VIRIATO (SIN DAR VUELTA), CALLE DE BARANDALES, PLAZA DE SANTA MARÍA LA NUEVA, DONDE SE DARÁ POR FINALIZADO EL RECORRIDO PROCESIONAL.`,
    keyPoints: [
      {
        label: `Cementerio San Atilano`,
        description: `acto de recuerdo`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Cementerio%20San%20Atilano%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza de Viriato`,
        description: `paso`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Santa María la Nueva`,
        description: `final`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Santa%20Mar%C3%ADa%20la%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_04`,
    name: `Jesús en su Entrada Triunfal (La Borriquita)`,
    time: `17:15`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Domingo de Ramos`,
    dateLabel: `2026-03-29`,
    period: `Tarde`,
    description: `Consulta el recorrido.`,
    image: PLACE_KEY,
    brotherhoodId: `borriquita`,
    routeText: `A LAS 17:15 HORAS BENDICIÓN DE PALMAS EN LA CALLE SAN BERNABÉ, SEGUIDAMENTE CONTINUAREMOS POR LA CALLE SAN MARTÍN, RÚA DE LOS NOTARIOS, PLAZA DE VIRIATO, RAMOS CARRIÓN, PLAZA MAYOR, CALLE RENOVA, PLAZA SAGASTA, SAN TORCUATO, CALLE BENAVENTE, CALLE SANTA CLARA, SAGASTA, PLAZA MAYOR, RAMOS CARRIÓN, PLAZA VIRIATO, RÚA DE LOS NOTARIOS, CALLE SAN MARTÍN, PARA FINALIZAR EN LA CARPA DE SAN BERNABÉ.`,
    keyPoints: [
      {
        label: `Calle San Bernabé`,
        description: `bendición de palmas`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Calle%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza Mayor`,
        description: `paso`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Carpa de San Bernabé`,
        description: `final`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Carpa%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_05`,
    name: `Jesús en su Tercera Caída`,
    time: `20:00`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Lunes Santo`,
    dateLabel: `2026-03-30`,
    period: `Noche`,
    description: `Acto: SE REALIZARÁ EL ACTO EN RECUERDO A LOS FALLECIDOS DE LA HERMANDAD, PLAZA JUAN NICASIO GALLEGO, CALLE LA REINA, CALLE DEL CORRAL PINTAD`,
    image: PLACE_KEY,
    brotherhoodId: `tercera-caida`,
    routeText: `A LAS 20:00 HORAS SALE DE LA IGLESIA PARROQUIAL DE SAN LÁZARO, PARA CONTINUAR POR  CUESTA DE LA MORANA, CALLE PUEBLA DE SANABRIA, ROTONDA DE LA RONDA LA FERIA (EN SENTIDO INVERSO AL TRÁFICO), CALLE LA FERIA, CALLE EL RIEGO, CALLE SAN TORCUATO, CALLE BENAVENTE, CALLE SANTA CLARA, PLAZA DE SAGASTA, CALLE RENOVA, PLAZA MAYOR (POR EL CENTRO), DONDE SE REALIZARÁ EL ACTO EN RECUERDO A LOS FALLECIDOS DE LA HERMANDAD, PLAZA JUAN NICASIO GALLEGO, CALLE LA REINA, CALLE DEL CORRAL PINTADO Y PLAZA SANTA MARÍA LA NUEVA CON ENTRADA EN LA IGLESIA CON MISMO NOMBRE.`,
    keyPoints: [
      {
        label: `Iglesia de San Lázaro`,
        description: `salida`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20L%C3%A1zaro%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza Mayor`,
        description: `acto por los fallecidos`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Santa María la Nueva`,
        description: `entrada`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Santa%20Mar%C3%ADa%20la%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_06`,
    name: `Cristo de la Buena Muerte`,
    time: `00:00`,
    location: `Iglesia de SAN VICENTE MÁRTIR`,
    startPlace: `Iglesia de SAN VICENTE MÁRTIR`,
    dayLabel: `Lunes Santo`,
    dateLabel: `2026-03-30`,
    period: `Noche`,
    description: `Acto: EL CORO DE LA HERMANDAD ENTONARÁ EL JERUSALEM, JERUSALEM, EN HONOR DEL STMO`,
    image: PLACE_KEY,
    brotherhoodId: `buena-muerte`,
    routeText: `A LAS 00 DE LA NOCHE SE INICIA EL DESFILE PROCESIONAL EN LA IGLESIA DE SAN VICENTE MÁRTIR, PARA CONTINUAR POR LA CALLE DE SAN VICENTE, PLAZA DEL FRESCO, CALLE DE MARIANO BENLLIURE, PLAZA MAYOR, BALBORRAZ, ZAPATERÍA, PLAZA DE SANTA LUCÍA, DONDE EL CORO DE LA HERMANDAD ENTONARÁ EL JERUSALEM, JERUSALEM, EN HONOR DEL STMO. CRISTO DE LA BUENA MUERTE, PARA SEGUIR POR CUESTA DE SAN CIPRIANO, CHIMENEAS, DONCELLAS, MORENO, DAMAS, HOSPITAL, PLAZA SANTA MARÍA LA NUEVA, MOTÍN DE LA TRUCHA, RONDA DE SANTA MARÍA LA NUEVA, ARCO DE DOÑA URRACA, PLAZA DE LA LEÑA, RAMÓN ÁLVAREZ, PLAZA MAYOR POR DELANTE DE LOS SOPORTALES DEL EXCMO. AYUNTAMIENTO, MARIANO BENLLIURE, PLAZA DEL FRESCO, PARA RETORNAR AL TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Plaza de Santa Lucía`,
        description: `canto «Jerusalem, Jerusalem»`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Santa%20Luc%C3%ADa%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia de San Vicente Mártir`,
        description: `salida y retorno`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_07`,
    name: `Jesús del Vía Crucis`,
    time: `20:15`,
    location: `Iglesia de SAN ANDRÉS`,
    startPlace: `Iglesia de SAN ANDRÉS`,
    dayLabel: `Martes Santo`,
    dateLabel: `2026-03-31`,
    period: `Noche`,
    description: `Acto: TENDRÁ LUGAR EL ACTO DEL REZO DEL VÍA CRUCIS`,
    image: PLACE_KEY,
    brotherhoodId: `via-crucis`,
    routeText: `A LAS 20:15 HORAS SE INICIA EL DESFILE EN LA IGLESIA DE SAN ANDRÉS, CALLE SAN ANDRÉS, PASANDO POR LA PLAZA MAYOR EN DIRECCIÓN A LA CALLE RAMOS CARRIÓN, CALLE ALFONSO XII, CALLE DE LOS HERREROS, PLAZA DE SANTA LUCÍA, CALLE PUENTE, PUENTE DE PIEDRA, EN LA SALIDA DEL PUENTE DE PIEDRA TENDRÁ LUGAR EL ACTO DE LA DESPEDIDA, TRAS EL CUAL LA VIRGEN DE LA ESPERANZA SEGUIRÁ SU CAMINO POR CALLE CABAÑALES HASTA EL CONVENTO DE LA DOMINICAS DUEÑAS DE CABAÑALES Y EL NAZARENO DE SAN FRONTIS CONTINUARÁ HACIA LA AVENIDA DEL NAZARENO DE SAN FRONTIS, CALLE DE FERMOSELLE Y PLAZA DE SAN FRONTIS DONDE TENDRÁ LUGAR EL ACTO DEL REZO DEL VÍA CRUCIS.`,
    keyPoints: [
      {
        label: `Salida del Puente de Piedra`,
        description: `acto de la despedida`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Salida%20del%20Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza de San Frontis`,
        description: `rezo del Vía Crucis`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20San%20Frontis%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Convento Dominicas Dueñas (Cabañales)`,
        description: `Virgen de la Esperanza`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Convento%20Dominicas%20Due%C3%B1as%20%28Caba%C3%B1ales%29%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_08`,
    name: `Las Siete Palabras`,
    time: `12:00`,
    location: `Iglesia de SANTA MARÍA DE LA HORTA`,
    startPlace: `Iglesia de SANTA MARÍA DE LA HORTA`,
    dayLabel: `Martes Santo`,
    dateLabel: `2026-03-31`,
    period: `Tarde`,
    description: `Acto: SE EFECTUARÁ EL REZO), CALLE DE RAMOS CARRIÓN, PLAZA MAYOR (POR AYUNTAMIENTO VIEJO), CALLE BALBORRAZ, CALLE LA PLATA, CALLE CALDEREROS`,
    image: PLACE_KEY,
    brotherhoodId: `siete-palabras`,
    routeText: `A LAS 12:00 DE LA NOCHE SE INICIA EL DESFILE EN LA IGLESIA DE SANTA MARÍA DE LA HORTA PARA CONTINUAR POR CALLE HORTA, PLAZA DE LA HORTA, CALLE PATERNÓSTER, CALLE BUSCARRUIDOS, PLAZA SANTO TOMÁS, CALLE CORREDERA, CALLE PUERTA NUEVA, CUESTA DEL PIÑEDO, PLAZA SANTA EULALIA, CALLE SANTA OLAYA, CALLE SAN ANDRÉS, PLAZA MAYOR (POR AYUNTAMIENTO VIEJO), CALLE RAMOS CARRIÓN, PLAZA DE VIRIATO (DONDE SE EFECTUARÁ EL REZO), CALLE DE RAMOS CARRIÓN, PLAZA MAYOR (POR AYUNTAMIENTO VIEJO), CALLE BALBORRAZ, CALLE LA PLATA, CALLE CALDEREROS, PLAZA DE SAN LEONARDO, CALLE HORTA PARA RETORNAR AL TEMPLO DE PARTIDA.`,
    keyPoints: [
      {
        label: `Plaza de Viriato`,
        description: `rezo`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia de Santa María de la Horta`,
        description: `salida y retorno`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20de%20la%20Horta%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_09`,
    name: `Cristo de las Injurias (Silencio)`,
    time: `20:30`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Miércoles Santo`,
    dateLabel: `2026-04-01`,
    period: `Noche`,
    description: `Acto: FINALIZARÁ LA PROCESIÓN RECOGIÉNDOSE EN LA CONSTRUCCIÓN PERMANENTE ALLÍ UBICADA`,
    image: PLACE_KEY,
    brotherhoodId: `silencio`,
    routeText: `A LAS 20.30 HORAS SE CONGREGAN LOS HERMANOS EN LA PLAZA DE LA CATEDRAL, TRAS LA OFRENDA DE SILENCIO Y JURAMENTO, SE INICIA EL RECORRIDO  POR PLAZA DE ANTONIO DEL ÁGUILA, CALLE OBISPO MANSO, PLAZA DE ARIAS GONZALO, RÚA DEL SILENCIO, PLAZA DE LOS CIENTO, RÚA DE LOS NOTARIOS,  RÚA DE LOS FRANCOS,  PLAZA DE VIRIATO, CALLE DE RAMOS CARRIÓN, PLAZA MAYOR (SIN VUELTA), CALLE RENOVA, PLAZA SAGASTA, CALLE DE SANTA CLARA,  AVENIDA DE ALFONSO IX, CALLE DE SAN TORCUATO, PLAZA SAGASTA, CALLE RENOVA, PLAZA MAYOR (SIN VUELTA), CALLE DE RAMOS CARRIÓN, PLAZA DE VIRIATO, RÚA DE LOS FRANCOS, PLAZA DE SAN ILDEFONSO, CALLE DE SAN MARTÍN,Y CALLE DE SAN BERNABÉ DONDE FINALIZARÁ LA PROCESIÓN RECOGIÉNDOSE EN LA CONSTRUCCIÓN PERMANENTE ALLÍ UBICADA.`,
    keyPoints: [
      {
        label: `Plaza de la Catedral`,
        description: `ofrenda de silencio y juramento`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Rúa del Silencio`,
        description: `paso emblemático`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_10`,
    name: `Hermandad de Penitencia (Capas Pardas)`,
    time: `00:00`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Miércoles Santo`,
    dateLabel: `2026-04-01`,
    period: `Noche`,
    description: `Acto: SE REZARÁ EL VÍA CRUCIS AL PASO DE LA PROCESIÓN, PLAZA DE ARIAS GONZALO, CALLE OBISPO MANSO, PLAZA ANTONIO DE ÁGUILA, CALLE PUERTA DEL`,
    image: PLACE_KEY,
    brotherhoodId: `capas-pardas`,
    routeText: `SALE A LAS DOCE DE LA NOCHE DE LA IGLESIA DE SAN CLAUDIO DE OLIVARES PARA SEGUIR POR PLAZA DE SAN CLAUDIO, CALLE CABILDO, AVDA. DE VIGO, CUESTA  DE PIZARRO, CALLE  PIZARRO, RÚA DE LOS FRANCOS, ARCO Y PLAZA DE SAN ILDEFONSO, PLAZA DE FRAY DIEGO DE DEZA, DONDE SE REZARÁ EL VÍA CRUCIS AL PASO DE LA PROCESIÓN, PLAZA DE ARIAS GONZALO, CALLE OBISPO MANSO, PLAZA ANTONIO DE ÁGUILA, CALLE PUERTA DEL OBISPO, PUERTA DEL OBISPO, CUESTA DEL OBISPO, CALLE TRASCASTILLO, CALLE SANTA COLOMBA, CALLE RODRIGO ARIAS, PLAZA DE SAN CLAUDIO, DONDE SE ENTONARÁ EL MISERERE CASTELLANO, PARA RETORNAR A SU TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Plaza de Fray Diego de Deza`,
        description: `Vía Crucis al paso`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Fray%20Diego%20de%20Deza%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza de San Claudio`,
        description: `Miserere castellano`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20San%20Claudio%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_11`,
    name: `Virgen de la Esperanza`,
    time: `10:00`,
    location: `CONVENTO DE SANTA MARÍA LA REAL DE LAS DOMINICAS DUEÑAS`,
    startPlace: `CONVENTO DE SANTA MARÍA LA REAL DE LAS DOMINICAS DUEÑAS`,
    dayLabel: `Jueves Santo`,
    dateLabel: `2026-04-02`,
    period: `Mañana`,
    description: `Acto: SE ENTONARÁ LA SALVE Y DANDO POR CONCLUIDA LA PROCESIÓN`,
    image: PLACE_KEY,
    brotherhoodId: `esperanza`,
    routeText: `SALE A LAS 10:00 DE LA MAÑANA DESDE EL CONVENTO DE SANTA MARÍA LA REAL DE LAS DOMINICAS DUEÑAS PARA SEGUIR POR: CALLE CABAÑALES, PUENTE DE PIEDRA, AVENIDA DEL MENGUE, PLAZA SAN JULIÁN DEL MERCADO, CALLE LA PLATA, BALBORRAZ, PLAZA MAYOR, RAMOS CARRIÓN, PLAZA DE VIRIATO, RÚA DE LOS FRANCOS, RÚA DE LOS NOTARIOS Y PLAZA DE LA CATEDRAL PARA ENTRAR EN EL ATRIO DONDE SE ENTONARÁ LA SALVE Y DANDO POR CONCLUIDA LA PROCESIÓN.`,
    keyPoints: [
      {
        label: `Balborraz`,
        description: `paso destacado`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Balborraz%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza de la Catedral`,
        description: `Salve (atrio)`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_12`,
    name: `Santa Vera Cruz`,
    time: `16:30`,
    location: `PLAZA DE LA CATEDRAL`,
    startPlace: `PLAZA DE LA CATEDRAL`,
    dayLabel: `Jueves Santo`,
    dateLabel: `2026-04-02`,
    period: `Tarde`,
    description: `Acto: SE REALIZARÁ UNA ESTACIÓN DE VEINTE MINUTOS`,
    image: PLACE_KEY,
    brotherhoodId: `vera-cruz`,
    routeText: `SALE A LAS 16:30 HORAS DE LA CARPA SITA EN LA CALLE SAN BERNABÉ PARA CONTINUAR POR CALLE SAN BERNABÉ, CALLE SAN MARTÍN, PLAZA DE SAN ILDEFONSO, RÚA DE LOS FRANCOS, PLAZA DE VIRIATO, CALLE DE RAMOS CARRIÓN, PLAZA MAYOR (POR EL MEDIO), PLAZA DE JUAN NICASIO GALLEGO, CALLE REINA, CALLE DEL CORRAL PINTADO, PLAZA DE SANTA MARÍA LA NUEVA, CALLE HOSPITAL, CALLE DAMAS, CALLE SOR DOSITEA ANDRÉS, RÚA DE LOS FRANCOS, PLAZA DE SAN ILDEFONSO, RÚA DE LOS NOTARIOS Y PLAZA DE LA CATEDRAL, DONDE SE REALIZARÁ UNA ESTACIÓN DE VEINTE MINUTOS. EL REGRESO SE INICIARÁ DESDE LA PLAZA DE LA CATEDRAL PARA CONTINUAR POR PLAZA DE ANTONIO DEL ÁGUILA, CALLE OBISPO MANSO, PLAZA DE ARIAS GONZALO, RÚA DEL SILENCIO, PLAZA DE LOS CIENTOS, CALLE SAN BERNABÉ Y CONCLUIR EN LA CARPA DE LA CALLE SAN BERNABÉ.`,
    keyPoints: [
      {
        label: `Plaza de la Catedral`,
        description: `estación 20 minutos`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Parque / Calle San Bernabé`,
        description: `salida y final`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Parque%20/%20Calle%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_13`,
    name: `Jesús Yacente`,
    time: `23:00`,
    location: `IGLESIA DEL TRÁNSITO`,
    startPlace: `IGLESIA DEL TRÁNSITO`,
    dayLabel: `Jueves Santo`,
    dateLabel: `2026-04-02`,
    period: `Noche`,
    description: `Consulta el recorrido.`,
    image: PLACE_KEY,
    brotherhoodId: `yacente`,
    routeText: `PENITENTE HERMANDAD DE JESÚS YACENTEPARTIENDO DE LA IGLESIA DEL TRÁNSITO, A LAS 23 HORAS POR RÚA DE LOS FRANCOS, SOR DOSITEA ANDRÉS, CARNICEROS, PLAZA DE STA. MARÍA LA NUEVA, CORRAL PINTADO, REINA, ARCO DOÑA URRACA, SAN BARTOLOMÉ, RIEGO, COSTANILLA DE SAN ANTOLÍN, SANCHO IV, CORTALAIRE, MAZARIEGOS, CORTARRABOS, SAMPIRO, PLAZA DE SAN SEBASTIÁN, DOCTOR GRADO, CONSEJOS, LANEROS, SAN BARTOLOMÉ, RONDA DE SANTA MARÍA, MOTÍN DE LA TRUCHA, HOSPITAL, DAMAS, MORENO, RÚA DE LOS FRANCO, PLAZA DE VIRIATO (REZO DEL MISERERE) REGRESANDO POR RÚA DE LOS FRANCOS AL TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Plaza de Viriato`,
        description: `rezo del Miserere`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia del Tránsito`,
        description: `salida y retorno`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20del%20Tr%C3%A1nsito%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_14`,
    name: `Jesús Nazareno (Vulgo Congregación)`,
    time: `05:00`,
    location: `CRUCERO CON LA TRADICIONAL REVERENCIA`,
    startPlace: `CRUCERO CON LA TRADICIONAL REVERENCIA`,
    dayLabel: `Viernes Santo`,
    dateLabel: `2026-04-03`,
    period: `Noche`,
    description: `Acto: DESPUÉS DEL DESCANSO ESTATUTARIO DE 35 MINUTOS SE REANUDA LA PROCESIÓN DESDE EL CRUCERO CON LA TRADICIONAL REVERENCIA POR LA AVENIDA D`,
    image: PLACE_KEY,
    brotherhoodId: `congregacion`,
    routeText: `SALE A LAS CINCO DE LA MADRUGADA DE LA IGLESIA DE SAN JUAN BAUTISTA CONTINUANDO POR PLAZA MAYOR, CALLE RENOVA, PLAZA DE SAGASTA, CALLE SAN TORCUATO, PLAZA DE ALEMANIA, AVENIDA DE VICTOR GALLEGO, AVENIDA TRES CRUCES, DONDE DESPUÉS DEL DESCANSO ESTATUTARIO DE 35 MINUTOS SE REANUDA LA PROCESIÓN DESDE EL CRUCERO CON LA TRADICIONAL REVERENCIA POR LA AVENIDA DE LAS TRES CRUCES, CALLE AMARGURA, AVENIDA PRÍNCIPE DE ASTURIAS, CALLE SANTA CLARA, PLAZA DE SAGASTA, CALLE RENOVA, PLAZA MAYOR DONDE FINALIZARÁ LA PROCESIÓN, SALVO LA SANTÍSIMA VIRGEN DE LA SOLEDAD EFECTUARÁ SU ENTRADA EN EL TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Crucero de las Tres Cruces`,
        description: `reanudación con reverencia`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Crucero%20de%20las%20Tres%20Cruces%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia de San Juan Bautista`,
        description: `salida`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20Bautista%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza Mayor`,
        description: `final`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_15`,
    name: `Santo Entierro`,
    time: `16:00`,
    location: `CONSTRUCCIÓN TEMPORAL DEL PARQUE DE SAN BERNABÉ A LAS 16:30 HORAS`,
    startPlace: `CONSTRUCCIÓN TEMPORAL DEL PARQUE DE SAN BERNABÉ A LAS 16:30 HORAS`,
    dayLabel: `Viernes Santo`,
    dateLabel: `2026-04-03`,
    period: `Tarde`,
    description: `Acto: SE REALIZARÁ EL RELEVO DE UNIDADES DE CABALLERÍA DE LA POLICÍA NACIONAL Y DE LA GUARDIA CIVIL`,
    image: PLACE_KEY,
    brotherhoodId: `santo-entierro`,
    routeText: `ACTO DEL SERMÓN DEL DESCENDIMIENTO EN LA IGLESIA DE SAN ILDEFONSO A LAS 16.00 HORAS. SALIDA DESDE LA CONSTRUCCIÓN TEMPORAL DEL PARQUE DE SAN BERNABÉ A LAS 16:30 HORAS PARA CONTINUAR POR CALLE SAN BERNABÉ, CALLE SAN MARTÍN, RÚA DE LOS FRANCOS, CALLE SOR DOSITEA ANDRÉS, CALLE DAMAS, CALLE HOSPITAL, PLAZA DE SANTA MARÍA LA NUEVA, CALLE DEL CORRAL PINTADO, CALLE REINA, PLAZA DE JUAN NICASIO GALLEGO, PLAZA MAYOR (POR EL CENTRO), CALLE DE RAMOS CARRIÓN, PLAZA DE VIRIATO (POR EL LADO DEL PARADOR), CALLE RÚA DE LOS FRANCOS, CALLE RÚA DE LOS NOTARIOS, PLAZA DE LOS CIENTO, CALLE RÚA DE LOS NOTARIOS, PLAZA DE LA CATEDRAL, DONDE SE REALIZARÁ EL RELEVO DE UNIDADES DE CABALLERÍA DE LA POLICÍA NACIONAL Y DE LA GUARDIA CIVIL. SIGUIENDO EL RETORNO POR PLAZA DE LA CATEDRAL, CALLE RÚA DE LOS NOTARIOS, PLAZA DE LOS CIENTO, CALLE RÚA DE LOS NOTARIOS, CALLE RÚA DE LOS FRANCOS, PLAZA DE VIRIATO (SIN DAR VUELTA A LA PLAZA), CALLE DAMAS, CALLE SOR DOSITEA ANDRÉS, CALLE DE SAN MARTÍN, CALLE DE SAN BERNABÉ Y PARQUE DE SAN BERNABÉ PARA FINALIZAR EN LA CONSTRUCCIÓN TEMPORAL.`,
    keyPoints: [
      {
        label: `Iglesia de San Ildefonso`,
        description: `Sermón del Descendimiento (16:00)`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Ildefonso%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza de la Catedral`,
        description: `relevo de unidades de caballería`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_16`,
    name: `Nuestra Madre de las Angustias`,
    time: `23:00`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Viernes Santo`,
    dateLabel: `2026-04-03`,
    period: `Noche`,
    description: `Acto: SE EFECTUARÁ EL CANTO POPULAR DE LA SALVE EN HONOR DE NUESTRA MADRE DE LAS ANGUSTIAS ENTONADO POR EL CORO SACRO JERÓNIMO AGUADO, PARA `,
    image: PLACE_KEY,
    brotherhoodId: `angustias`,
    routeText: `SALE A LAS 23:00 HORAS DE LA IGLESIA PARROQUIAL DE SAN VICENTE MÁRTIR, PARA CONTINUAR POR CALLE CUESTA DE SAN VICENTE, CALLE DEL RIEGO, CALLE SAN TORCUATO, PLAZA DE ALEMANIA, ALFONSO IX, CALLE SANTA CLARA, PLAZA SAGASTA, RENOVA, PLAZA MAYOR POR EL CENTRO, DONDE SE EFECTUARÁ EL CANTO POPULAR DE LA SALVE EN HONOR DE NUESTRA MADRE DE LAS ANGUSTIAS ENTONADO POR EL CORO SACRO JERÓNIMO AGUADO, PARA CONTINUAR POR LA CALLE MARIANO BENLLIURE, PLAZA DEL FRESCO Y CALLE DE SAN VICENTE.`,
    keyPoints: [
      {
        label: `Plaza Mayor`,
        description: `canto popular de la Salve`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia de San Vicente Mártir`,
        description: `salida y retorno`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_17`,
    name: `Santísima Virgen de la Soledad`,
    time: `20:00`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Sábado Santo`,
    dateLabel: `2026-04-04`,
    period: `Noche`,
    description: `Acto: SE CANTARÁ LA SALVE EN HONOR DE LA SANTÍSIMA VIRGEN PARA CONTINUAR HASTA EL TEMPLO DE SALIDA`,
    image: PLACE_KEY,
    brotherhoodId: `damas-soledad`,
    routeText: `SALE A LAS 20.00 HORAS DE LA TARDE DE LA IGLESIA DE SAN JUAN BAUTISTA CONTINUANDO POR PLAZA MAYOR, CALLE RENOVA, PLAZA SAGASTA, CALLE SANTA CLARA, ALFONSO IX, PLAZA DE ALEMANIA, CALLE DE SAN TORCUATO, PLAZA SAGASTA, CALLE RENOVA Y PLAZA MAYOR DONDE SE CANTARÁ LA SALVE EN HONOR DE LA SANTÍSIMA VIRGEN PARA CONTINUAR HASTA EL TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Plaza Mayor`,
        description: `Salve`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Iglesia de San Juan Bautista`,
        description: `salida y retorno`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20Bautista%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  },
  {
    id: `2026_18`,
    name: `Santísima Resurrección`,
    time: `09:00`,
    location: `Zamora`,
    startPlace: undefined,
    dayLabel: `Domingo de Resurrección`,
    dateLabel: `2026-04-05`,
    period: `Mañana`,
    description: `Consulta el recorrido.`,
    image: PLACE_KEY,
    brotherhoodId: `resurreccion`,
    routeText: `LA PROCESIÓN SE INICIA A LAS 09:00 HORAS DE LA IGLESIA DE SANTA MARÍA DE LA HORTA. LA IMAGEN DE JESÚS RESUCITADO INICIA SU DESFILE POR PLAZA DE SAN JULIÁN DEL MERCADO, CALLE LA PLATA, CALLE ZAPATERÍA, PLAZA DE SANTA LUCÍA, CALLE DE VIGO, CUESTA DEL PIZARRO, PLAZA FRAY DIEGO DE DEZA (DESCANSO 20 MINUTOS), ARCO DE SAN ILDEFONSO, RÚA DE LOS NOTARIOS, RÚA DE LOS FRANCOS, PLAZA DE VIRIATO, CALLE RAMOS CARRIÓN Y ENTRADA EN LA PLAZA MAYOR PARA REALIZAR EL ENCUENTRO. LA IMAGEN DE LA VIRGEN DEL ENCUENTRO SALE A LAS 09:15 H. DEL MISMO TEMPLO PARA CONTINUAR POR CALLE SAN JUAN DEL MERCADO, CUESTA DEL PIÑEDO, PLAZA SANTA EULALIA, CALLE VIRIATO, CALLE RENOVA, CALLE SAN TORCUATO, CALLE SANTIAGO (DESCANSO DE 30 MINUTOS) REINICIO POR CALLE SANTA CLARA, CALLE RENOVA Y ENTRADA EN PLAZA MAYOR PARA EFECTUAR EL ENCUENTRO (EN EL CENTRO DE LA PLAZA) PARA REGRESAR AL TEMPLO DE SALIDA LAS DOS IMÁGENES JUNTAS. EL ENCUENTRO SE EFECTUARÁ EN LA PLAZA MAYOR SOBRE LAS 11,15 HORAS PARA, SEGUIDAMENTE REGRESAR POR CUESTA DE BALBORRAZ, CALLE LA PLATA Y CALLE SAN JULIÁN DEL MERCADO AL TEMPLO DE SALIDA.`,
    keyPoints: [
      {
        label: `Plaza Mayor`,
        description: `El Encuentro (~11:15)`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a`
      },
      {
        label: `Plaza Fray Diego de Deza`,
        description: `descanso de Jesús Resucitado`,
        mapOpenUrl: `https://www.google.com/maps/search/?api=1&query=Plaza%20Fray%20Diego%20de%20Deza%2C%20Zamora%2C%20Espa%C3%B1a`
      }
    ]
  }
];


const KEYPOINTS_2025_BY_MATCH = [
  {
    "canonicalTitle": "Traslado procesional del Nazareno de San Frontis",
    "matchAny": ["san frontis","frontis","nazareno de san frontis","traslado"],
    "keyPoints": [
      {"label":"Iglesia de San Frontis","description":"liturgia de la Palabra y salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Frontis%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"cruce hacia el casco histórico","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Fray Diego de Deza","description":"paso","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Fray%20Diego%20de%20Deza%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"S.I. Catedral","description":"llegada","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Catedral%20de%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad del Santísimo Cristo del Espíritu Santo",
    "matchAny": ["espíritu santo","espiritu santo","cristo del espiritu santo"],
    "keyPoints": [
      {"label":"Iglesia del Stmo. Cristo del Espíritu Santo","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20del%20Stmo.%20Cristo%20del%20Esp%C3%ADritu%20Santo%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral (atrio)","description":"lectura de la Pasión + interpretación de «Christus Factus Est»","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"reanudación del recorrido tras el acto","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia del Stmo. Cristo del Espíritu Santo","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20del%20Stmo.%20Cristo%20del%20Esp%C3%ADritu%20Santo%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad Penitencial de Nuestro Señor Jesús de Luz y Vida",
    "matchAny": ["luz y vida"],
    "keyPoints": [
      {"label":"Plaza de la Catedral","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"paso hacia Cabañales","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Cementerio","description":"acto «Oración-Ofrenda»","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Cementerio%20Municipal%20de%20Zamora%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"regreso (fin del recorrido urbano)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Cofradía de Jesús en su Entrada Triunfal en Jerusalén (La Borriquita)",
    "matchAny": ["entrada triunfal","borriquita","jerusalén","jerusalen"],
    "keyPoints": [
      {"label":"Calle San Bernabé","description":"bendición de palmas (inicio)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Calle%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Viriato","description":"paso","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Carpa de San Bernabé","description":"final/recogida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad de Jesús en su Tercera Caída",
    "matchAny": ["tercera caída","tercera caida"],
    "keyPoints": [
      {"label":"Iglesia de San Lázaro","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20L%C3%A1zaro%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"acto en recuerdo a los fallecidos","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Lázaro","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20L%C3%A1zaro%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad Penitencial del Santísimo Cristo de la Buena Muerte",
    "matchAny": ["buena muerte"],
    "keyPoints": [
      {"label":"Iglesia de San Vicente Mártir","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Santa Lucía","description":"canto «Jerusalem, Jerusalem»","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Santa%20Luc%C3%ADa%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Vicente Mártir","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de Jesús del Vía Crucis",
    "matchAny": ["vía crucis","via crucis"],
    "keyPoints": [
      {"label":"Iglesia de San Andrés","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Andr%C3%A9s%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Belén","description":"despedida del Nazareno a la Virgen de la Esperanza","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Bel%C3%A9n%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Rúa del Silencio","description":"paso emblemático","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Andrés","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Andr%C3%A9s%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad Penitencial de las Siete Palabras",
    "matchAny": ["siete palabras"],
    "keyPoints": [
      {"label":"Iglesia de Santa María la Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20la%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Viriato","description":"rezo","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de Santa María la Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20la%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Hermandad del Santísimo Cristo de las Injurias («Cofradía del Silencio»)",
    "matchAny": ["injurias","silencio","cofradía del silencio","cofradia del silencio"],
    "keyPoints": [
      {"label":"S.I. Catedral (Seo)","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Catedral%20de%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"ofrenda de silencio y juramento","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Rúa del Silencio","description":"paso emblemático","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"S.I. Catedral (Seo)","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Catedral%20de%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad de Penitencia del Santísimo Cristo del Amparo (Capas Pardas)",
    "matchAny": ["capas pardas","cristo del amparo","amparo","hermandad de penitencia"],
    "keyPoints": [
      {"label":"Iglesia de San Claudio de Olivares","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Claudio%20de%20Olivares%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de San Claudio","description":"canto del Miserere castellano","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20San%20Claudio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Claudio de Olivares","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Claudio%20de%20Olivares%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía «Virgen de la Esperanza»",
    "matchAny": ["virgen de la esperanza","esperanza"],
    "keyPoints": [
      {"label":"Convento de las Dominicas Dueñas de Cabañales","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Convento%20de%20las%20Dominicas%20Due%C3%B1as%20de%20Caba%C3%B1ales%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"Salve popular","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Convento de las Dominicas Dueñas de Cabañales","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Convento%20de%20las%20Dominicas%20Due%C3%B1as%20de%20Caba%C3%B1ales%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de la Santa Vera Cruz («Disciplina y Penitencia»)",
    "matchAny": ["vera cruz","vera-cruz","disciplina y penitencia"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"estación (20 min)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Penitente Hermandad de Jesús Yacente (Procesión penitencial del Jubileo)",
    "matchAny": ["yacente","jesús yacente","jesus yacente"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"rezo del Miserere","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Rúa del Silencio","description":"paso emblemático","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de Jesús Nazareno Vulgo Congregación",
    "matchAny": ["nazareno","vulgo congregación","vulgo congregacion","congregación","congregacion"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida (madrugada)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Avenida Tres Cruces","description":"descanso estatutario de 35 minutos","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Avenida%20Tres%20Cruces%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Crucero de las Tres Cruces","description":"reanudación con la tradicional reverencia","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Crucero%20de%20las%20Tres%20Cruces%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"final; la Virgen de la Soledad efectúa su entrada en el templo de salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Cofradía del Santo Entierro",
    "matchAny": ["santo entierro"],
    "keyPoints": [
      {"label":"Parque de San Bernabé","description":"Sermón del Descendimiento (16:00)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Construcción temporal del Parque de San Bernabé","description":"salida procesión (16:30)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor (por el centro)","description":"paso","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"relevo de unidades de caballería (Policía Nacional y Guardia Civil)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Construcción temporal (Parque de San Bernabé)","description":"final","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Cofradía de Nuestra Madre de las Angustias",
    "matchAny": ["angustias"],
    "keyPoints": [
      {"label":"Iglesia parroquial de San Vicente Mártir","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20parroquial%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor (por el centro)","description":"canto popular de la Salve (Coro Sacro Jerónimo Aguado)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia parroquial de San Vicente Mártir","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20parroquial%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Procesión de la Santísima Virgen de la Soledad",
    "matchAny": ["soledad"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"canto de la Salve en honor de la Santísima Virgen","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de la Santísima Resurrección",
    "matchAny": ["resurrección","resurreccion","encuentro"],
    "keyPoints": [
      {"label":"Iglesia de Santa María de la Horta","description":"salidas (09:00 y 09:15)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20de%20la%20Horta%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Fray Diego de Deza","description":"descanso 20 min (Jesús Resucitado)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Fray%20Diego%20de%20Deza%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Calle Santiago","description":"descanso 30 min (Virgen del Encuentro)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Calle%20Santiago%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor (centro)","description":"El Encuentro, sobre las 11:15","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de Santa María de la Horta","description":"regreso (final)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20de%20la%20Horta%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  }
];

export function normalize(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quitar tildes
    .replace(/\(.*?\)/g, "")         // eliminar paréntesis y su contenido
    .replace(/[«»"'“”]/g, "")        // eliminar comillas
    .replace(/\s+/g, " ")            // colapsar espacios
    .trim();
}

function matchKeyPoints(procName: string): KeyPoint[] | undefined {
  const normProc = normalize(procName);
  for (const entry of KEYPOINTS_2025_BY_MATCH) {
    const hasMatch = entry.matchAny.some(token => {
      const normToken = normalize(token);
      return normProc.includes(normToken) || normToken.includes(normProc);
    });
    if (hasMatch) return entry.keyPoints;
  }
  return undefined;
}

export const PROCESSIONS_2026: Procession[] = RAW_PROCESSIONS.map(proc => {
  const matchedPoints = matchKeyPoints(proc.name);
  if (!matchedPoints) {
    console.warn("No match keyPoints for:", proc.id, proc.name);
  }
  
  const updatedProc = { ...proc, keyPoints: matchedPoints };

  if (!updatedProc.mapOpenUrl && updatedProc.keyPoints && updatedProc.keyPoints.length > 0) {
    const firstPoint = updatedProc.keyPoints[0];
    updatedProc.keyPointTitle = firstPoint.label + (firstPoint.description ? " — " + firstPoint.description : "");
    updatedProc.mapOpenUrl = firstPoint.mapOpenUrl;
  }

  return updatedProc;
});

export const PROCESSIONS_2025 = PROCESSIONS_2026; // alias por compatibilidad

export const AGENDA: AgendaItem[] = PROCESSIONS_2026.map(p => ({
  id: p.id, title: p.name, time: p.time, location: p.location, type: 'procesion', date: p.dayLabel || '', dayLabel: p.dayLabel, startPlace: p.startPlace
}));

export const MUST_SEE_DATA: MustSee[] = [
  { id: 'i1', titleShort: '1. Luz y Vida al cementerio', whatIs: "Procesión al cementerio.", when: "Sábado de Pasión tarde.", where: "Puente de Piedra.", whySpecial: ["Momento de oración.", "Entorno fluvial."], practicalTip: ["Ir con antelación."], alternativeNearby: "Catedral.", sources: ["Turismo Zamora"], image: PLACE_KEY },
  { id: 'i2', titleShort: '2. Juramento del Silencio', whatIs: "Promesa de silencio de los cofrades.", when: "Miércoles Santo tarde.", where: "Plaza Mayor.", whySpecial: ["Impactante silencio absoluto.", "Entorno monumental."], practicalTip: ["Difícil acceso, llegar muy temprano."], alternativeNearby: "Calle rúa los Francos.", sources: ["Junta Pro Semana Santa"], image: PLACE_KEY },
  { id: 'i3', titleShort: '3. Miserere del Yacente', whatIs: "Canto coral solemne.", when: "Jueves Santo noche.", where: "Plaza de Viriato.", whySpecial: ["Uno de los momentos más emocionantes.", "Coro de cientos de hombres."], practicalTip: ["Silencio total exigido."], alternativeNearby: "Salida de Santa María.", sources: ["Hermandad Yacente"], image: PLACE_KEY },
  { id: 'i4', titleShort: '4. Capas Pardas en Olivares', whatIs: "Procesión de estética alistana.", when: "Miércoles Santo noche.", where: "Barrio de Olivares.", whySpecial: ["Estética única de capas de lana.", "Sonido de matracas."], practicalTip: ["Poca luz, cuidado con el suelo."], alternativeNearby: "Plaza de la Catedral.", sources: ["Capas Pardas"], image: PLACE_KEY },
  { id: 'i5', titleShort: '5. Baile de los Pasos', whatIs: "Balanceo rítmico de las cargadores.", when: "Viernes Santo mañana.", where: "Plaza de las Tres Cruces.", whySpecial: ["Esfuerzo físico y fe.", "Tradición del 'Cinco de Copas'."], practicalTip: ["Ambiente muy familiar."], alternativeNearby: "Plaza Mayor.", sources: ["La Congregación"], image: PLACE_KEY },
  { id: 'i6', titleShort: '6. El Merlú', whatIs: "Llamada a los hermanos con trompeta y tambor.", when: "Viernes Santo madrugada.", where: "Toda la ciudad.", whySpecial: ["Sonido característico de Zamora.", "Inicio de la gran mañana."], practicalTip: ["Se oye por todas partes."], alternativeNearby: "San Juan.", sources: ["Zamora News"], image: PLACE_KEY },
  { id: 'i7', titleShort: '7. Desnudez en la rúa', whatIs: "Paso emblemático de la Vera Cruz.", when: "Jueves Santo tarde.", where: "Rúa de los Notarios.", whySpecial: ["Paso de gran calidad artística.", "Escoltado por la Guardia Civil."], practicalTip: ["Zona estrecha y vistosa."], alternativeNearby: "Plaza de la Catedral.", sources: ["Vera Cruz"], image: PLACE_KEY },
  { id: 'i8', titleShort: '8. Retorno de la Soledad', whatIs: "Regreso de la Virgen tras el desfile.", when: "Viernes Santo tarde.", where: "Plaza Mayor.", whySpecial: ["Canto de la Salve popular.", "Devoción masiva."], practicalTip: ["Muchísima gente."], alternativeNearby: "Iglesia de San Juan.", sources: ["Soledad Zamora"], image: PLACE_KEY },
  { id: 'i9', titleShort: '9. Encuentro del Resucitado', whatIs: "Encuentro de Jesús con su Madre.", when: "Domingo de Resurrección mañana.", where: "Plaza Mayor.", whySpecial: ["Alegría tras la pasión.", "Disparos de salvas."], practicalTip: ["Llevar algo de abrigo por si refresca."], alternativeNearby: "San Juan.", sources: ["Cofradía Resurrección"], image: PLACE_KEY },
  { id: 'i10', titleShort: '10. Sopas de Ajo', whatIs: "Desayuno tradicional.", when: "Viernes Santo mañana.", where: "Tres Cruces.", whySpecial: ["Símbolo de la mañana de Viernes Santo.", "Gastronomía típica."], practicalTip: ["Se suelen comer en las Tres Cruces."], alternativeNearby: "Restaurantes del centro.", sources: ["Gastronomía Zamora"], image: PLACE_KEY }
];

export const CITY_MUST_SEE_DATA: CityMustSee[] = [
  { id: 'city-1', title: 'Museo de Semana Santa', description: 'Hogar de los pasos durante el año.', sources: ['https://museosemanasanta.com'] },
  { id: 'city-2', title: 'Catedral de Zamora', description: 'La Perla del Duero, punto clave de procesiones.' }
];