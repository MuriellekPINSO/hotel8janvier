
import { Apartment, Location, Service } from './types';
import hotelImage from './assets/hotel.jpg';
import chambreImage from './assets/chambre.avif';
import chambre2Image from './assets/chambre2.jpg';
import receptionImage from './assets/RECEPTION.jpg';
import salonImage from './assets/salon.jpeg';

export const APARTMENTS: Apartment[] = [
  {
    id: '1',
    name: 'Suite Royale Panorama',
    price: 95000,
    image: chambreImage,
    gallery: [
      chambreImage,
      chambre2Image,
      salonImage
    ],
    features: ['2 Chambres', 'Vue Mer', 'WiFi 6', 'Mini-bar'],
    description: "Une expérience royale avec une vue imprenable sur l'océan Atlantique. Cette suite combine design contemporain et confort traditionnel pour un séjour inoubliable.",
    maxGuests: 4,
    size: '85m²'
  },
  {
    id: '2',
    name: 'Chambre Deluxe Executive',
    price: 75000,
    image: chambre2Image,
    gallery: [
      chambre2Image,
      chambreImage
    ],
    features: ['1 Chambre', 'Salon VIP', 'Espace Travail'],
    description: "Parfaite pour les voyageurs d'affaires, cette chambre offre un environnement calme et sophistiqué avec un espace de travail ergonomique.",
    maxGuests: 2,
    size: '45m²'
  },
  {
    id: '3',
    name: 'Suite Ambassadeur Prestige',
    price: 120000,
    image: salonImage,
    gallery: [
      salonImage,
      chambreImage
    ],
    features: ['3 Chambres', 'Jacuzzi', 'Salon Privé'],
    description: "L'apogée du luxe. Trois chambres spacieuses, un jacuzzi privé et un salon de réception pour vos invités de marque.",
    maxGuests: 6,
    size: '120m²'
  },
  {
    id: '4',
    name: 'Suite Présidentielle',
    price: 180000,
    image: receptionImage,
    gallery: [
      receptionImage,
      salonImage
    ],
    features: ['Service Majordome', 'Terrasse Privée', 'Cuisine Équipée'],
    description: "Une résidence de prestige au sein de notre hôtel. Bénéficiez d'un service de majordome dédié 24h/24 et d'une terrasse offrant le plus beau coucher de soleil de Cotonou.",
    maxGuests: 4,
    size: '150m²'
  },
];

export const LOCATIONS: Location[] = [
  {
    id: 'cotonou',
    name: 'Hôtel 8 Janvier – Cotonou',
    description: "Le cœur battant du luxe au centre-ville. Idéal pour vos voyages d'affaires et séjours VIP.",
    tag: 'CAPITALE ÉCONOMIQUE',
    image: hotelImage,
  },
  {
    id: 'porto-novo',
    name: 'Annexe Porto-Novo',
    description: 'Élégance et sérénité au bord de la lagune. Un cadre historique revisité avec modernité.',
    tag: 'SÉRÉNITÉ ROYALE',
    image: receptionImage,
  },
  {
    id: 'ekpe',
    name: 'Annexe Ekpè',
    description: 'Un havre de paix moderne à l\'entrée de la ville. Le parfait compromis entre calme et proximité.',
    tag: 'NOUVEAU HAVRE',
    image: salonImage,
  },
];

export const SERVICES: Service[] = [
  {
    id: 'wifi',
    name: 'Wi-Fi Ultra-Rapide',
    description: "Connexion fibre optique gratuite dans tout l'établissement.",
    icon: 'wifi',
  },
  {
    id: 'gastronomy',
    name: 'Gastronomie',
    description: 'Une cuisine raffinée mêlant saveurs locales et internationales.',
    icon: 'restaurant',
  },
  {
    id: 'events',
    name: 'Espaces Événementiels',
    description: 'Salles de conférence modulables pour vos réunions et mariages.',
    icon: 'groups',
  },
  {
    id: 'reception',
    name: 'Réception 24/7',
    description: 'Une équipe dévouée à votre service à toute heure du jour et de la nuit.',
    icon: 'support_agent',
  },
  {
    id: 'bedding',
    name: 'Literie Premium',
    description: 'Matelas orthopédiques et draps en coton égyptien pour vos nuits.',
    icon: 'hotel',
  },
  {
    id: 'shuttle',
    name: 'Service Navette',
    description: 'Transferts aéroport sécurisés et chauffeurs privés sur demande.',
    icon: 'directions_car',
  },
];
