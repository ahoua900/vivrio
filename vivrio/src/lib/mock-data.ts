export const categories = [
  { id: '1', name: 'Tubercules', icon: 'leaf' },
  { id: '2', name: 'Légumes', icon: 'salad' },
  { id: '3', name: 'Céréales', icon: 'wheat' },
  { id: '4', name: 'Fruits', icon: 'apple' },
  { id: '5', name: 'Légumineuses', icon: 'bean' },
  { id: '6', name: 'Épices', icon: 'flame' },
];

export type MockProduct = {
  id: string;
  name: string;
  vendor: string;
  vendorId: string;
  vendorInitials: string;
  verified: boolean;
  price: number;
  unit: string;
  unitShort: string;
  unitWeight: string;
  badge: string;
  badgeType: 'promo' | 'preorder' | 'stock' | '';
  description: string;
  category: string;
  stock: number;
  rating: number;
  sales: number;
  location: string;
  priceTiers: { range: string; price: number; active: boolean }[];
};

export const products: MockProduct[] = [
  {
    id: '1', name: 'Igname Kponan', vendor: 'Coopérative de Bouaké', vendorId: 'v1', vendorInitials: 'CB',
    verified: true, price: 8500, unit: 'sac', unitShort: 'sac', unitWeight: '25 kg',
    badge: '-15%', badgeType: 'promo',
    description: 'Igname Kponan de qualité supérieure, récoltée à Bouaké. Idéale pour la revente et la restauration. Conditionnée en sacs de 25 kg, triée et calibrée. Disponible immédiatement ou en précommande selon la récolte.',
    category: 'Tubercules', stock: 120, rating: 4.8, sales: 126, location: 'Bouaké',
    priceTiers: [
      { range: '1 – 5 sacs', price: 8500, active: false },
      { range: '6 – 20 sacs', price: 7500, active: false },
      { range: '21+ sacs', price: 6500, active: true },
    ],
  },
  {
    id: '2', name: 'Plantain Corne', vendor: 'Agnibilékrou', vendorId: 'v2', vendorInitials: 'AG',
    verified: false, price: 6000, unit: 'régime', unitShort: 'régime', unitWeight: '15 kg',
    badge: 'Précommande', badgeType: 'preorder',
    description: 'Plantain Corne de taille régulière, cultivé en zone forestière. Livraison hebdomadaire selon les récoltes.',
    category: 'Fruits', stock: 40, rating: 4.2, sales: 58, location: 'Agnibilékrou',
    priceTiers: [
      { range: '1 – 10 régimes', price: 6000, active: false },
      { range: '11 – 30 régimes', price: 5500, active: false },
      { range: '31+ régimes', price: 5000, active: true },
    ],
  },
  {
    id: '3', name: 'Tomate fraîche', vendor: 'Grossiste Adjamé', vendorId: 'v3', vendorInitials: 'GA',
    verified: true, price: 12000, unit: 'cageot', unitShort: 'cageot', unitWeight: '20 kg',
    badge: 'En stock', badgeType: 'stock',
    description: 'Tomate fraîche de saison, cueillie à maturité. Calibre régulier, idéale pour la restauration et la revente au détail.',
    category: 'Légumes', stock: 85, rating: 4.5, sales: 203, location: 'Adjamé, Abidjan',
    priceTiers: [
      { range: '1 – 5 cageots', price: 12000, active: false },
      { range: '6 – 15 cageots', price: 11000, active: false },
      { range: '16+ cageots', price: 10000, active: true },
    ],
  },
  {
    id: '4', name: 'Oignon violet', vendor: 'Korhogo', vendorId: 'v4', vendorInitials: 'KO',
    verified: true, price: 18000, unit: 'sac', unitShort: 'sac', unitWeight: '50 kg',
    badge: '', badgeType: '',
    description: 'Oignon violet de Korhogo, séché et calibré. Conservation longue durée. Emballage ventilé.',
    category: 'Légumes', stock: 60, rating: 4.6, sales: 89, location: 'Korhogo',
    priceTiers: [
      { range: '1 – 3 sacs', price: 18000, active: false },
      { range: '4 – 10 sacs', price: 16500, active: false },
      { range: '11+ sacs', price: 15000, active: true },
    ],
  },
  {
    id: '5', name: 'Manioc frais', vendor: 'Coopérative de Daloa', vendorId: 'v5', vendorInitials: 'CD',
    verified: false, price: 5500, unit: 'sac', unitShort: 'sac', unitWeight: '25 kg',
    badge: '-10%', badgeType: 'promo',
    description: 'Manioc frais de Daloa, récolté le jour même. Idéal pour la transformation (attiéké, placali) et la revente.',
    category: 'Tubercules', stock: 60, rating: 4.3, sales: 74, location: 'Daloa',
    priceTiers: [
      { range: '1 – 5 sacs', price: 5500, active: false },
      { range: '6 – 20 sacs', price: 5000, active: false },
      { range: '21+ sacs', price: 4500, active: true },
    ],
  },
  {
    id: '6', name: 'Riz local', vendor: 'Gagnoa', vendorId: 'v6', vendorInitials: 'GG',
    verified: true, price: 22000, unit: 'sac', unitShort: 'sac', unitWeight: '50 kg',
    badge: '', badgeType: '',
    description: 'Riz local de Gagnoa, décortiqué et nettoyé. Qualité premium, grain long, faible taux de brisure.',
    category: 'Céréales', stock: 200, rating: 4.7, sales: 312, location: 'Gagnoa',
    priceTiers: [
      { range: '1 – 5 sacs', price: 22000, active: false },
      { range: '6 – 20 sacs', price: 20000, active: false },
      { range: '21+ sacs', price: 18500, active: true },
    ],
  },
];

export const buyerOrders = [
  { id: 'CMD-2041', vendor: 'Coop. de Bouaké', items: 'Igname Kponan · 10 sacs', total: 75000, date: '14 juin', status: 'Expédiée', statusType: 'shipped' as const },
  { id: 'CMD-2038', vendor: 'Grossiste Adjamé', items: 'Tomate fraîche · 3 cageots', total: 36000, date: '9 juin', status: 'Livrée', statusType: 'delivered' as const },
  { id: 'CMD-2031', vendor: 'Korhogo', items: 'Oignon violet · 2 sacs', total: 36000, date: '7 juin', status: 'En préparation', statusType: 'preparing' as const },
];

export const vendorOrders = [
  { id: 'CMD-2041', buyer: 'Restaurant Le Baoulé', items: 'Igname Kponan · 10 sacs', total: 75000, status: 'À préparer', statusType: 'new' as const },
  { id: 'CMD-2040', buyer: 'Mariam K. · revendeuse', items: 'Igname Kponan · 4 sacs', total: 30000, status: 'Expédiée', statusType: 'shipped' as const },
];

export const vendorProducts = [
  { name: 'Igname Kponan', stock: '120 sacs', price: '8 500', status: 'Publié', statusType: 'ok' as const },
  { name: 'Manioc frais', stock: '60 sacs', price: '5 500', status: 'Publié', statusType: 'ok' as const },
  { name: 'Banane douce', stock: '0', price: '7 000', status: 'Rupture', statusType: 'out' as const },
];

export const conversations = [
  { id: 'c1', initials: 'CB', name: 'Coop. de Bouaké', verified: true, last: 'À ce volume, 7 500 F le sac. Soit 75 000 F.', time: '10:24', unread: 2 },
  { id: 'c2', initials: 'GA', name: 'Grossiste Adjamé', verified: true, last: 'Le cageot de tomate est à 11 500 en gros.', time: 'Hier', unread: 0 },
  { id: 'c3', initials: 'KO', name: 'Korhogo Oignons', verified: false, last: 'Merci pour votre commande !', time: 'Lun', unread: 0 },
];

export const threadMessages = [
  { me: false, text: "Bonjour, l'igname Kponan est-elle disponible en 10 sacs ?", time: '10:18' },
  { me: true, text: 'Bonjour ! Oui, 120 sacs en stock. Livraison sous 48h sur Abidjan.', time: '10:21' },
  { me: false, text: 'Parfait. Quel est le prix pour 10 sacs ?', time: '10:22' },
  { me: true, text: 'À ce volume, 7 500 F le sac au lieu de 8 500. Soit 75 000 F.', time: '10:24' },
];

export function formatPrice(n: number): string {
  return n.toLocaleString('fr-FR');
}

export function getStatusColors(type: string): { fg: string; bg: string } {
  const map: Record<string, { fg: string; bg: string }> = {
    shipped: { fg: 'text-shipped', bg: 'bg-shipped-bg' },
    delivered: { fg: 'text-vivrio', bg: 'bg-vivrio-tint' },
    preparing: { fg: 'text-warning', bg: 'bg-warning-bg' },
    new: { fg: 'text-warning', bg: 'bg-warning-bg' },
    ok: { fg: 'text-vivrio', bg: 'bg-vivrio-tint' },
    out: { fg: 'text-error', bg: 'bg-error-bg' },
  };
  return map[type] || { fg: 'text-muted', bg: 'bg-bg' };
}

export function getBadgeColors(type: string): { fg: string; bg: string } {
  const map: Record<string, { fg: string; bg: string }> = {
    promo: { fg: 'text-promo', bg: 'bg-promo-bg' },
    preorder: { fg: 'text-shipped', bg: 'bg-shipped-bg' },
    stock: { fg: 'text-vivrio', bg: 'bg-vivrio-tint' },
  };
  return map[type] || { fg: '', bg: '' };
}
