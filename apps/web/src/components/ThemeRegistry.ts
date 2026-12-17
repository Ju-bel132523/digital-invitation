// apps/web/src/components/ThemeRegistry.ts

export interface ThemeConfig {
  id: string;
  name: string;
  category: 'luxury' | 'minimalist' | 'floral' | 'islamic' | 'traditional' | 'dark';
  fontTitle: string; // Font untuk nama mempelai
  fontScript: string; // Font dekoratif / aksen
  fontBody: string; // Font konten
  colors: {
    primary: string;      // Warna utama (emas, rose, hijau, dll)
    primaryHover: string;
    secondary: string;    // Warna sekunder
    bg: string;           // Background utama
    bgCard: string;       // Background box/card
    textMain: string;     // Teks utama
    textMuted: string;    // Teks deskripsi
    accent: string;       // Warna ornamen / pemanis
    border: string;
  };
  ornaments: {
    topLeft?: string;
    topRight?: string;
    bottomLeft?: string;
    bottomRight?: string;
    dividerUrl?: string;
    floatingType: 'petal' | 'leaf' | 'sparkle' | 'gold-dust' | 'none';
  };
  layoutVariant: 'classic-centered' | 'modern-split' | 'luxury-card' | 'floral-asymmetric';
}

export const THEME_REGISTRY: Record<string, ThemeConfig> = {
  'elegant-luxury': {
    id: 'elegant-luxury',
    name: 'Royal Elegant Luxury',
    category: 'luxury',
    fontTitle: "'Cinzel', 'Playfair Display', serif",
    fontScript: "'Great Vibes', cursive",
    fontBody: "'Montserrat', sans-serif",
    colors: {
      primary: '#D4AF37',       // Gold
      primaryHover: '#B89420',
      secondary: '#1A1A1A',     // Deep Black/Charcoal
      bg: '#FCF8F2',            // Warm Ivory
      bgCard: '#FFFFFF',
      textMain: '#221E18',
      textMuted: '#6B5E4E',
      accent: '#D4AF37',
      border: '#E8DFD0',
    },
    ornaments: {
      topLeft: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200', // Ganti dengan asset gold filigree ornament
      topRight: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
      floatingType: 'gold-dust',
      dividerUrl: 'gold-line',
    },
    layoutVariant: 'classic-centered',
  },

  'floral-romantic': {
    id: 'floral-romantic',
    name: 'Blush Floral Romantic',
    category: 'floral',
    fontTitle: "'Playfair Display', serif",
    fontScript: "'Alex Brush', cursive",
    fontBody: "'Plus Jakarta Sans', sans-serif",
    colors: {
      primary: '#D38B80',       // Dusty Rose
      primaryHover: '#B56D62',
      secondary: '#5A3E39',     // Warm Walnut
      bg: '#FFF7F5',            // Blush White
      bgCard: '#FFFFFF',
      textMain: '#33211F',
      textMuted: '#7D625E',
      accent: '#E8C5C0',
      border: '#F2E2DF',
    },
    ornaments: {
      topLeft: 'https://raw.githubusercontent.com/shariq/assets/main/floral-corner-tl.png', // Contoh ornamen bunga
      floatingType: 'petal', // Kelopak bunga mawar
      dividerUrl: 'floral-branch',
    },
    layoutVariant: 'floral-asymmetric',
  },

  'minimalist-modern': {
    id: 'minimalist-modern',
    name: 'Contemporary Minimalist',
    category: 'minimalist',
    fontTitle: "'Cormorant Garamond', serif",
    fontScript: "'Playfair Display', italic",
    fontBody: "'Inter', sans-serif",
    colors: {
      primary: '#4A554A',       // Sage Green / Olive
      primaryHover: '#333D33',
      secondary: '#2C302E',     // Soft Charcoal
      bg: '#F5F5F3',            // Light Stone Grey
      bgCard: '#FFFFFF',
      textMain: '#1C1F1D',
      textMuted: '#5C625E',
      accent: '#8E9A8E',
      border: '#E2E4E1',
    },
    ornaments: {
      floatingType: 'leaf', // Daun eucalyptus / sage berguguran
      dividerUrl: 'minimal-line',
    },
    layoutVariant: 'modern-split',
  },

  'islamic-wedding': {
    id: 'islamic-wedding',
    name: 'An-Nur Islamic Gold & Emerald',
    category: 'islamic',
    fontTitle: "'Amiri', serif",
    fontScript: "'Meie Script', cursive",
    fontBody: "'Plus Jakarta Sans', sans-serif",
    colors: {
      primary: '#1B4D3E',       // Emerald Green
      primaryHover: '#12352B',
      secondary: '#C5A059',     // Arabic Gold
      bg: '#FAF8F4',
      bgCard: '#FFFFFF',
      textMain: '#172B24',
      textMuted: '#576B61',
      accent: '#C5A059',
      border: '#E8E2D5',
    },
    ornaments: {
      topLeft: 'arabesque',
      floatingType: 'gold-dust',
      dividerUrl: 'islamic-geometric',
    },
    layoutVariant: 'classic-centered',
  },

  'traditional-indonesian': {
    id: 'traditional-indonesian',
    name: 'Nusantara Heritage Batik',
    category: 'traditional',
    fontTitle: "'Cinzel Decorative', serif",
    fontScript: "'Great Vibes', cursive",
    fontBody: "'Montserrat', sans-serif",
    colors: {
      primary: '#8B4513',       // Sogan Brown / Golden Bronze
      primaryHover: '#6E340D',
      secondary: '#D4AF37',     // Prada Gold
      bg: '#FAF3E0',            // Cream Batik Base
      bgCard: '#FFFFFF',
      textMain: '#3E2713',
      textMuted: '#6E533C',
      accent: '#D4AF37',
      border: '#EADBC8',
    },
    ornaments: {
      topLeft: 'batik-motif',
      floatingType: 'sparkle',
      dividerUrl: 'batik-border',
    },
    layoutVariant: 'luxury-card',
  },

  'luxury-dark': {
    id: 'luxury-dark',
    name: 'Midnight Velvet Gold',
    category: 'dark',
    fontTitle: "'Bodoni Moda', serif",
    fontScript: "'Pinyon Script', cursive",
    fontBody: "'Inter', sans-serif",
    colors: {
      primary: '#D4AF37',       // Gold
      primaryHover: '#B89420',
      secondary: '#E6E6E6',     // Light Gold Text
      bg: '#0F1219',            // Midnight Deep Blue/Black
      bgCard: '#171C26',        // Dark Card
      textMain: '#F3F4F6',
      textMuted: '#9CA3AF',
      accent: '#D4AF37',
      border: '#232A38',
    },
    ornaments: {
      floatingType: 'gold-dust',
      dividerUrl: 'gold-art-deco',
    },
    layoutVariant: 'luxury-card',
  },
};
