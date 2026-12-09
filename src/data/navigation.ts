type Localized = { en: string; de: string };

export type NavigationIcon = 'layers' | 'activity' | 'tools' | 'building' | 'network' | 'book' | 'message' | 'people';

interface Link {
  href: string;
  title: Localized;
}

interface FeaturedLink extends Link {
  description: Localized;
  icon: NavigationIcon;
}

interface Menu {
  id: string;
  label: Localized;
  sections: string[];
  featured: FeaturedLink[];
  groups: { title: Localized; links: Link[] }[];
}

export const navigation: Menu[] = [
  {
    id: 'expertise',
    label: { en: 'Expertise', de: 'Expertise' },
    sections: ['/industries/'],
    featured: [
      {
        href: '/#approach', icon: 'tools',
        title: { en: 'Engineering approach', de: 'Engineering-Vorgehen' },
        description: { en: 'See how we take platform work from architecture through implementation and operations.',
          de: 'So begleiten wir Plattformprojekte von der Architektur bis zur Umsetzung und zum Betrieb.' },
      },
      {
        href: '/industries/', icon: 'building',
        title: { en: 'Industry expertise', de: 'Branchenkompetenz' },
        description: { en: 'Explore how engineering decisions address different industrial and regulated environments.',
          de: 'Entdecken Sie Engineering-Ansätze für industrielle und regulierte Umgebungen.' },
      },
    ],
    groups: [
      {
        title: { en: 'Industries', de: 'Branchen' },
        links: [
          { href: '/industries/industrial-manufacturing/', title: { en: 'Industry & manufacturing', de: 'Industrie & Fertigung' } },
          { href: '/industries/banking-and-insurance/', title: { en: 'Banking & insurance', de: 'Banken & Versicherungen' } },
        ],
      },
      {
        title: { en: 'In practice', de: 'In der Praxis' },
        links: [
          { href: '/industries/use-cases-and-success-stories/', title: { en: 'Architecture use cases', de: 'Architektur-Anwendungsfälle' } },
        ],
      },
    ],
  },
  {
    id: 'services',
    label: { en: 'Services', de: 'Leistungen' },
    sections: ['/kubernauts-kubernetes-services/', '/services/'],
    featured: [
      {
        href: '/kubernauts-kubernetes-services/', icon: 'activity',
        title: { en: 'Kubernetes consulting & operations', de: 'Kubernetes-Beratung & Betrieb' },
        description: { en: 'Plan, secure and operate Kubernetes environments with experienced engineers.',
          de: 'Kubernetes-Umgebungen mit erfahrenen Engineers planen, absichern und betreiben.' },
      },
      {
        href: '/kubernauts-kubernetes-services/platform-engineering/', icon: 'layers',
        title: { en: 'Platform Engineering', de: 'Platform Engineering' },
        description: { en: 'Design platforms with clear interfaces, GitOps workflows and automation.',
          de: 'Plattformen mit klaren Schnittstellen, GitOps-Workflows und Automatisierung gestalten.' },
      },
    ],
    groups: [
      {
        title: { en: 'Engineering', de: 'Engineering' },
        links: [
          { href: '/kubernauts-kubernetes-services/cloud-native-transformation/', title: { en: 'Cloud Native Transformation', de: 'Cloud Native Transformation' } },
          { href: '/services/enterprise-ai-engineering/', title: { en: 'AI software & integration', de: 'KI-Software & Integration' } },
          { href: '/#services', title: { en: 'All services', de: 'Alle Leistungen' } },
        ],
      },
      {
        title: { en: 'AI infrastructure & operations', de: 'KI-Infrastruktur & Betrieb' },
        links: [
          { href: '/kubernauts-kubernetes-services/ai-mlops-services/', title: { en: 'AI infrastructure & MLOps', de: 'KI-Infrastruktur & MLOps' } },
          { href: '/kubernauts-kubernetes-services/sovereign-agentic-ai-operations/', title: { en: 'Sovereign AI operations', de: 'Souveräner KI-Betrieb' } },
        ],
      },
    ],
  },
  {
    id: 'technologies',
    label: { en: 'Technologies', de: 'Technologien' },
    sections: ['/products/', '/openkubes/', '/kubernautic/'],
    featured: [
      {
        href: '/openkubes/', icon: 'layers',
        title: { en: 'OpenKubes', de: 'OpenKubes' },
        description: { en: 'Explore an open Kubernetes platform framework for cloud, data center and edge.',
          de: 'Ein offenes Kubernetes-Plattform-Framework für Cloud, Rechenzentrum und Edge.' },
      },
      {
        href: '/kubernautic/', icon: 'network',
        title: { en: 'Kubernautic', de: 'Kubernautic' },
        description: { en: 'Discover the platform vision for infrastructure-independent Kubernetes and AI-assisted operations.',
          de: 'Die Plattformvision für anbieterunabhängiges Kubernetes und KI-gestützten Betrieb kennenlernen.' },
      },
    ],
    groups: [
      {
        title: { en: 'Portfolio', de: 'Portfolio' },
        links: [
          { href: '/products/', title: { en: 'Products & platforms', de: 'Produkte & Plattformen' } },
          { href: '/products/#products-solutions', title: { en: 'Specialized solutions', de: 'Spezialisierte Lösungen' } },
        ],
      },
      {
        title: { en: 'OpenKubes technologies', de: 'OpenKubes-Technologien' },
        links: [
          { href: '/openkubes/inhouse-ai/', title: { en: 'Inhouse AI', de: 'Inhouse AI' } },
          { href: '/products/bare-metal/', title: { en: 'Bare Metal', de: 'Bare Metal' } },
          { href: '/products/robotics/', title: { en: 'Robotics', de: 'Robotik' } },
          { href: '/products/security/', title: { en: 'Security', de: 'Security' } },
          { href: '/openkubes/openkubes-edge/', title: { en: 'Industrial Edge', de: 'Industrial Edge' } },
        ],
      },
    ],
  },
  {
    id: 'community',
    label: { en: 'Community', de: 'Community' },
    sections: ['/insights/'],
    featured: [
      {
        href: '/insights/', icon: 'book',
        title: { en: 'Engineering insights', de: 'Engineering-Insights' },
        description: { en: 'Read practical perspectives on Kubernetes platforms, architecture and agentic operations.',
          de: 'Praxisperspektiven zu Kubernetes-Plattformen, Architektur und Agentic Operations lesen.' },
      },
      {
        href: 'https://www.meetup.com/kubernauts/', icon: 'people',
        title: { en: 'Kubernauts Worldwide Meetup', de: 'Kubernauts Worldwide Meetup' },
        description: { en: 'Meet practitioners and exchange experience with the cloud-native community.',
          de: 'Menschen aus der Cloud-Native-Praxis treffen und Erfahrungen austauschen.' },
      },
    ],
    groups: [
      {
        title: { en: 'Selected articles', de: 'Ausgewählte Artikel' },
        links: [
          { href: '/insights/adrs-contracts/', title: { en: 'Architecture decisions & contracts', de: 'Architekturentscheidungen & Verträge' } },
          { href: '/insights/ai-thinks-evidence-proves/', title: { en: 'Evidence in agentic operations', de: 'Evidenz in Agentic Operations' } },
        ],
      },
    ],
  },
  {
    id: 'company',
    label: { en: 'Company', de: 'Unternehmen' },
    sections: ['/careers/', '/contact/', '/imprint/', '/impressum/', '/privacy/', '/datenschutz/'],
    featured: [
      {
        href: '/contact/', icon: 'message',
        title: { en: 'Contact', de: 'Kontakt' },
        description: { en: 'Talk with our team about your engineering project or operational requirements.',
          de: 'Sprechen Sie mit unserem Team über Ihr Engineering-Projekt oder Ihre Betriebsanforderungen.' },
      },
      {
        href: '/careers/', icon: 'people',
        title: { en: 'Careers', de: 'Karriere' },
        description: { en: 'Explore opportunities in engineering and enterprise technology.',
          de: 'Berufliche Möglichkeiten im Engineering und im Enterprise-Technologieumfeld entdecken.' },
      },
    ],
    groups: [
      {
        title: { en: 'Company information', de: 'Unternehmensinformationen' },
        links: [
          { href: '/imprint/', title: { en: 'Imprint', de: 'Impressum' } },
          { href: '/privacy/', title: { en: 'Privacy', de: 'Datenschutz' } },
        ],
      },
    ],
  },
];
