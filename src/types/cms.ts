export interface SecurityVertical {
  id: string;
  index: string;
  code: string;
  title: string;
  thesis: string;
  tag: string;
  imageUrl: string;
  imageAlt: string;
  whatsappHref: string;
}

export interface OperationalProtocol {
  id: string;
  roman: string;
  code: string;
  title: string;
  shortTitle: string;
  thesis: string;
  metric: string;
  imageUrl: string;
  imageAlt: string;
  wixSlug: string;
}

export interface TerritoryNode {
  id: string;
  name: string;
  code: string;
  sectorTag: string;
  coordinates: string;
  responseTime: string;
  activeUnits: string;
  readout: string;
  previewImage: string;
  lng: number;
  lat: number;
  zoom: number;
  bearing: number;
  isPrimary?: boolean;
}

export interface ClientEndorsement {
  id: string;
  index: string;
  company: string;
  sector: string;
  initials: string;
  imageUrl: string;
  quote: string;
  author: string;
  role: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  url: string;
}

export interface NavigationItem {
  index: string;
  label: string;
  targetId: string;
  route?: string;
  previewImage: string;
}

export interface ServiceCatalogEntry {
  id: string;
  index: string;
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  hook: string;
  summary: string;
  pillars: string[];
  theme: 'obsidian' | 'ivory' | 'umber' | 'crimson';
  heroImage: string;
  secondaryImage: string;
  contactTopic: string;
}

export interface ServicesCatalogData {
  overview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    satellites: Array<{
      id: string;
      index: string;
      label: string;
      route: string;
      imageUrl: string;
    }>;
  };
  services: ServiceCatalogEntry[];
}

export interface HomePageData {
  brand: {
    name: string;
    legalName: string;
    tagline: string;
    yearsCount: string;
    emblemUrl: string;
    sealUrl: string;
    faviconUrl: string;
    whatsappUrl: string;
    phoneDisplay: string;
    email: string;
    address: string;
    mapsUrl: string;
    coordinates: string;
  };
  hero: {
    leftWord: string;
    rightWord: string;
    hudTag: string;
    statement: string;
    ctaLabel: string;
    imageUrl: string;
  };
  manifesto: {
    axisLabel: string;
    statement: string;
    plateA: {
      url: string;
      code: string;
      caption: string;
    };
    plateB: {
      url: string;
      code: string;
      caption: string;
    };
    counters: Array<{
      value: string;
      label: string;
    }>;
  };
  verticals: SecurityVertical[];
  protocols: OperationalProtocol[];
  territory: {
    title: string;
    nodes: TerritoryNode[];
  };
  clientLogos: ClientLogo[];
  endorsements: ClientEndorsement[];
  navigation: NavigationItem[];
}

export interface JobVacancy {
  id: string;
  code: string;
  title: string;
  area: 'Operaciones' | 'Corporativo' | 'Supervisión' | 'Monitoreo';
  city: string;
  shift: string;
  attire: string;
  compensation: string;
  excerpt: string;
  requirements: string[];
  benefits: string[];
  active: boolean;
}
