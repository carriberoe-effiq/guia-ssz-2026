
export const APP_YEAR = '2026';

export enum Screen {
  Inicio = 'inicio',
  Plan = 'plan',
  Horarios = 'horarios',
  Mapa = 'mapa',
  Agenda = 'agenda',
  Imprescindibles = 'imprescindibles',
  Consejos = 'consejos',
  Detalle = 'detalle',
  ConsejoDetalle = 'consejoDetalle',
  DetalleDia = 'detalleDia',
  DetalleZona = 'detalleZona',
  SponsorDetail = 'sponsorDetail'
}

export interface SponsorLocation {
  label: string;
  address: string;
  mapsUrl: string;
  phone?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  description: string;
  phone?: string;
  website?: string;
  address?: string;
  mapsUrl?: string;
  email?: string;
  locations?: SponsorLocation[];
}

export interface Brotherhood {
  id: string;
  name: string;
  processionDay: string;
  foundation: string;
  brothers: string;
  habit: string;
  pasosOrTitulares: string[];
  officialLink?: string;
}

export interface KeyPoint {
  label: string;
  description?: string;
  mapOpenUrl: string;
}

export interface Procession {
  id: string;
  name: string;
  time: string;
  location: string;
  description: string;
  image: string;
  logo?: string;
  period: 'Mañana' | 'Tarde' | 'Noche';
  isRecommended?: boolean;
  startPlace?: string;
  routeText?: string;
  dayLabel?: string;
  dateLabel?: string;
  brotherhoodId?: string;
  mapEmbedUrl?: string;
  mapOpenUrl?: string;
  keyPointTitle?: string;
  keyPoints?: KeyPoint[];
}

export interface AgendaItem {
  id: string;
  title: string;
  time: string;
  location: string;
  type: 'procesion' | 'cultural';
  image?: string;
  date: string;
  dayLabel?: string;
  startPlace?: string;
  routeText?: string;
  brotherhoodId?: string;
  mapEmbedUrl?: string;
  mapOpenUrl?: string;
}

export interface MustSee {
  id: string;
  titleShort: string;
  whatIs: string;
  when: string;
  where: string;
  whySpecial: string[];
  practicalTip: string[];
  alternativeNearby: string;
  sources: string[];
  image: string;
}

export interface CityMustSee {
  id: string;
  title: string;
  description: string;
  sources?: string[];
}
