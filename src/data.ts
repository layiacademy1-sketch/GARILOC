import { Vehicle, Condition, Advantage, Review } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'bmw-serie-1',
    brand: 'BMW',
    model: 'Série 1 - 120i (M Sport)',
    category: 'Citadine Sportive',
    powerCV: 178,
    transmission: 'Automatique',
    pricePerDay: 120,
    caution: 1500,
    minimumDuration: '1 jour',
    fuelType: 'Essence (SP98)',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Finition Premium M Sport',
      'Cockpit Digital Professionnel',
      'Éclairage d’ambiance à LED personnalisable',
      'Toit ouvrant panoramique',
      'Caméra de recul & Radars 360°',
      'Système Audio Hi-Fi Premium'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=1000&q=80'
    ],
    reasonsToRent: [
      'Dynamisme et précision de conduite inégalée',
      'Look sportif affirmé grâce au Pack M',
      'Confort ultime avec les sièges sport semi-baquet'
    ],
    specs: {
      acceleration: '7.2s',
      consumption: '5.9 L/100',
      seats: 5,
      suitcases: 2
    }
  },
  {
    id: 'peugeot-3008',
    brand: 'PEUGEOT',
    model: '3008 (GT Line)',
    category: 'SUV Premium',
    powerCV: 130,
    transmission: 'Automatique',
    pricePerDay: 80,
    caution: 1000,
    minimumDuration: '1 jour',
    fuelType: 'Diesel (Haut de gamme)',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
    features: [
      'i-Cockpit 3D immersif',
      'Finition GT Line haut de gamme',
      'Projecteurs Peugeot Full LED Technology',
      'Aide au maintien en voie active',
      'GPS connecté 3D avec écran tactile 10"',
      'Climatisation automatique bi-zone'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1621993202323-f438eec934ff?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80'
    ],
    reasonsToRent: [
      'Excellente habitabilité pour les longs trajets',
      'Poste de conduite révolutionnaire ultra-ergonomique',
      'Sensation de sécurité et confort de haut vol'
    ],
    specs: {
      acceleration: '9.7s',
      consumption: '4.8 L/100',
      seats: 5,
      suitcases: 4
    }
  },
  {
    id: 'mini-cabriolet',
    brand: 'MINI COOPER',
    model: 'Cabriolet',
    category: 'Cabriolet Premium',
    powerCV: 136,
    transmission: 'Automatique',
    pricePerDay: 110,
    caution: 1200,
    minimumDuration: '1 jour',
    fuelType: 'Essence',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Capote souple entièrement électrique',
      'Système d’infodivertissement circulaire LED',
      'Régulateur de vitesse avec fonction freinage',
      'Caméra de recul intégrée',
      'Sièges chauffants sport en cuir',
      'Apple CarPlay sans fil & Android Auto'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80'
    ],
    reasonsToRent: [
      'Le plaisir de conduire cheveux au vent',
      'Style rétro-moderne irrésistible et chic',
      'Maniabilité karting fantastique'
    ],
    specs: {
      acceleration: '8.8s',
      consumption: '5.6 L/100',
      seats: 4,
      suitcases: 1
    }
  },
  {
    id: 'audi-q2',
    brand: 'AUDI',
    model: 'Q2 (S-Line)',
    category: 'Crossover Premium',
    powerCV: 150,
    transmission: 'Automatique',
    pricePerDay: 95,
    caution: 1200,
    minimumDuration: '1 jour',
    fuelType: 'Essence (S-Tronic)',
    image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Finition S-Line au design agressif',
      'Audi Virtual Cockpit interactif',
      'Boite auto S-Tronic double embrayage',
      'Projecteurs Audi Matrix LED',
      'Étriers de freins sportifs',
      'Châssis sport dynamique'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1000&q=80'
    ],
    reasonsToRent: [
      'Silhouette robuste combinée au dynamisme Audi',
      'Insonorisation parfaite de l’habitacle',
      'Sensation sportive d’une boîte de vitesse éclair'
    ],
    specs: {
      acceleration: '8.1s',
      consumption: '5.4 L/100',
      seats: 5,
      suitcases: 3
    }
  },
  {
    id: 'renault-clio',
    brand: 'RENAULT',
    model: 'Clio V (R.S. Line)',
    category: 'Citadine Polyvalente',
    powerCV: 140,
    transmission: 'Automatique',
    pricePerDay: 50,
    caution: 800,
    minimumDuration: '1 jour',
    fuelType: 'E-Tech Hybride Essence',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Look de sportive R.S. Line',
      'Moteur E-Tech hybride ultra sobre',
      'Grand écran tactile vertical EASY LINK',
      'Assistance au maintien de voie',
      'Sièges baquets siglés R.S.',
      'Démarrage mains libres intelligent'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80'
    ],
    reasonsToRent: [
      'Excellente agilité et facilité de stationnement',
      'Très faible consommation en ville',
      'Style agressif avec bâche de calandre R.S. Line'
    ],
    specs: {
      acceleration: '9.0s',
      consumption: '4.3 L/100',
      seats: 5,
      suitcases: 2
    }
  }
];

export const CONDITIONS: Condition[] = [
  {
    id: 'cond-1',
    title: 'Véhicule rendu propre',
    description: 'Le véhicule doit être restitué propre (intérieur et extérieur). Dans le cas contraire, un forfait nettoyage adapté sera facturé.',
    iconName: 'Sparkles'
  },
  {
    id: 'cond-2',
    title: 'Même niveau de carburant',
    description: 'Le véhicule est fourni avec le plein ou un niveau spécifique et doit être rendu avec le même niveau. Le carburant manquant sera facturé.',
    iconName: 'Fuel'
  },
  {
    id: 'cond-3',
    title: 'Documents obligatoires',
    description: 'Permis de conduire original en cours de validité (min. 2 ans pour certains modèles), pièce d’identité valide et justificatif de domicile récents.',
    iconName: 'FileText'
  },
  {
    id: 'cond-4',
    title: 'Retard facturé',
    description: 'Toute heure de retard non signalée au préalable fera l’objet d’une pénalité forfaitaire pour respecter les réservations des clients suivants.',
    iconName: 'Clock'
  },
  {
    id: 'cond-5',
    title: 'Caution obligatoire',
    description: 'Une caution bancaire non débitée (par empreinte bancaire ou virement) est exigée au départ et restituée immédiatement suite à l’état des lieux retour.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'cond-6',
    title: 'Respect du véhicule',
    description: 'Une conduite responsable est exigée. Les dérapages, courses ou surrégimes sont formellement proscrits et enregistrés sur les balises de sécurité.',
    iconName: 'HeartHandshake'
  }
];

export const ADVANTAGES: Advantage[] = [
  {
    id: 'adv-1',
    title: 'Livraison possible sur devis',
    description: 'Nous livrons votre véhicule à domicile, gare, aéroport ou lieu de travail pour simplifier votre quotidien.',
    iconName: 'Truck'
  },
  {
    id: 'adv-2',
    title: 'Véhicules récents',
    description: 'Notre flotte est régulièrement renouvelée pour vous certifier sécurité, technologie et propreté irréprochable.',
    iconName: 'Car'
  },
  {
    id: 'adv-3',
    title: 'Service ultra rapide',
    description: 'Pas d’attente interminable au guichet. Signature du contrat numérique et remise des clés en moins de 10 minutes.',
    iconName: 'Zap'
  },
  {
    id: 'adv-4',
    title: 'Disponible Tarbes et alentours',
    description: 'Idéalement implantés sur Tarbes, nous desservons toute la région avec souplesse et réactivité immédiate.',
    iconName: 'MapPin'
  },
  {
    id: 'adv-5',
    title: 'Support WhatsApp 7j/7',
    description: 'Une question ou un imprévu ? Contactez-nous à tout moment, nos conseillers vous répondent instantanément.',
    iconName: 'MessageSquare'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Julien M.',
    rating: 5,
    comment: 'Superbe expérience de location ! La BMW Série 1 était impeccable, propre et sentait le neuf. Le système de réservation WhatsApp de GARILOC est d’une rapidité incroyable.',
    date: '12 mai 2026',
    vehicle: 'BMW Série 1 - 120i (M Sport)'
  },
  {
    id: 'rev-2',
    name: 'Sarah L.',
    rating: 5,
    comment: 'J’ai loué le Peugeot 3008 pour un week-end entre amis dans les Pyrénées. Véhicule spacieux, service de livraison à domicile parfait. Je recommande à 100%.',
    date: '3 mai 2026',
    vehicle: 'PEUGEOT 3008 (GT Line)'
  },
  {
    id: 'rev-3',
    name: 'Nicolas V.',
    rating: 5,
    comment: 'Équipe super sympa disponible et à l’écoute. La Mini Cooper cabriolet a fait sensation lors de notre sortie de mariage. Caution levée immédiatement au retour.',
    date: '24 avril 2026',
    vehicle: 'MINI COOPER Cabriolet'
  }
];
