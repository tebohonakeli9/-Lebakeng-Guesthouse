export const CONFIG = {
  brandName: 'Lebakeng Guesthouse',
  brandSubtitle: 'Lebakeng Rooms / Guesthouse',
  tagline: 'Where You Feel At Home',
  whatsapp: '27695787547',
  whatsappDisplay: '0695787547',
  phone: '0707808654',
  tiktok: 'https://www.tiktok.com/@lebakengguesthouse222',
  tiktokHandle: '@lebakengguesthouse222',
  facebook: 'https://www.facebook.com/profile.php?id=61596930373484',
  plusCode: 'GRCW+H9 Phuthaditjhaba',
  address: 'Bluegumbosch Phase 1, 1718, Phuthaditjhaba, 9869',
  credit: 'Website by T.WebDev',
} as const;

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export type StayKey = 'picnic' | 'chilling' | 'overnight';

export interface PriceTier {
  label: string;
  amount: string;
}

export interface StayOption {
  key: StayKey;
  title: string;
  selectorLabel: string;
  description: string;
  prices: PriceTier[];
  priceLine: string;
}

export const LOGO_MEDIA: GalleryPhoto = {
  src: '/assets/aistudio/file_00000000ed448211abba3b451e4e21e5_a396d9e9.png',
  alt: 'Lebakeng Guesthouse logo',
};

export const HERO_MEDIA: GalleryPhoto = {
  src: '/assets/aistudio/file_00000000491c8211a10e53fa8f6879f3_68e31cfa.png',
  alt: 'Lebakeng Guesthouse entrance wall sign in Phuthaditjhaba',
};

export const ABOUT_MEDIA: GalleryPhoto = {
  src: '/assets/aistudio/file_000000007878821194867f581869c616_87f0a99d.png',
  alt: 'Lebakeng Guesthouse roadside billboard in Bluegumbosch, Phuthaditjhaba',
};

export const PICNIC_GALLERY: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/file_00000000d338821195e3485a90416450_a135282c.png',
    alt: 'Indoor picnic setup with snack platter, sparkling juice, glasses, candles, and red petals',
  },
  {
    src: '/assets/aistudio/file_00000000159c820897f7989970e79aee_7b253641.png',
    alt: 'Celebration picnic and birthday room setup with foil balloons, cake, and heart petals',
  },
  {
    src: '/assets/aistudio/file_0000000021408208980fc0360ef0848e_0bae7e55.png',
    alt: 'Romantic indoor floor picnic with sparkling bottle, flutes, serving tray, and rose petals',
  },
  {
    src: '/assets/aistudio/file_0000000068748211bd9c315830e6ca28_377d84aa.png',
    alt: 'White suite picnic setup with wine glasses, serving plate, rose petals, and ceiling balloons',
  },
];

export const CHILLING_GALLERY: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/file_00000000424082119133b0a3c117e73b_227046d7.png',
    alt: 'Crisp white bed with celebration balloons, warm bedside lamps, and teddy bear',
  },
  {
    src: '/assets/aistudio/file_000000000ea88211969834051817eb2d_3601ff66.png',
    alt: 'Pink and floral chilling room bed styled with balloons and warm lighting',
  },
  {
    src: '/assets/aistudio/file_00000000d6108211b5f54b6c05707eb5_51f98a72.png',
    alt: 'Purple quilted bed decorated with red rose petals in a heart shape',
  },
  {
    src: '/assets/aistudio/file_0000000068748211bd9c315830e6ca28_377d84aa.png',
    alt: 'White suite decorated with rose petals, teddy bear, ceiling balloons, and wine glasses',
  },
  {
    src: '/assets/aistudio/file_000000004c1082118dcc2ff5c6f59188_4721a027.png',
    alt: 'Burgundy and white floral bed decorated with pink and black balloons',
  },
  {
    src: '/assets/aistudio/file_00000000f7f48211a36254153ecc870d_4adf3585.png',
    alt: 'Cozy chilling room with white quilted bed, red petals, and ceiling balloons',
  },
];

export const OVERNIGHT_GALLERY: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/file_00000000400082118fcdc42c50865f93_0640aa40.png',
    alt: 'Emerald green floral bed with red cushion and fresh bedside flowers',
  },
  {
    src: '/assets/aistudio/file_00000000ab208211b15655105a27921d_849ff61c.png',
    alt: 'Overnight room with pink quilted bedding, red pillows, and en-suite bathroom',
  },
  {
    src: '/assets/aistudio/file_00000000c2cc8207b83acaf2d5273bdd_410b6ddb.png',
    alt: 'Guest room with pink quilted bed, red velvet cushions, and framed wall art',
  },
  {
    src: '/assets/aistudio/file_00000000c4cc8211a262aec3ae9c4c37_9f1a6aa9.png',
    alt: 'Crimson and white floral bed with black tufted headboard and folded towels',
  },
  {
    src: '/assets/aistudio/file_000000005e5c8211bc10a371ce814171_e8c001ad.png',
    alt: 'White quilted bed with warm bedside lamps, line-art pillows, and fresh towel',
  },
  {
    src: '/assets/aistudio/file_0000000072e88211b56d3cbd9a3f1da4_6837a2a1.png',
    alt: 'Spacious guest room showing kettle, dresser, mirror, and en-suite washbasin',
  },
  {
    src: '/assets/aistudio/file_00000000803c8211b3ab3531010c4d21_6a1abc1b.png',
    alt: 'Overnight room with patterned blue and red bedding and neatly folded towels',
  },
  {
    src: '/assets/aistudio/file_0000000053808211a4e318d74bccd7d2_54dbcd09.png',
    alt: 'Pink damask overnight bed styled with plush pillows and soft folded throw',
  },
  {
    src: '/assets/aistudio/file_0000000092608211b2971d8231d0d6ec_4c0bf8aa.png',
    alt: 'Wide view of crimson suite with dresser, mirror, candle, and private bathroom',
  },
  {
    src: '/assets/aistudio/file_000000004450821188c355726da3c4df_efb15e00.png',
    alt: 'Blush pink protea floral bed with black tufted headboard and rolled towel',
  },
  {
    src: '/assets/aistudio/file_000000007944821186d0f7154ea83071_b50f3643.png',
    alt: 'Guest bedroom with pink bedding, red plush cushions, reed diffuser, and plants',
  },
  {
    src: '/assets/aistudio/file_0000000091c882118d26e215f1b140ac_8ec003ef.png',
    alt: 'Paris themed floral bedding with red cushions and grey plush throw',
  },
  {
    src: '/assets/aistudio/file_00000000358c8211bf58a27dc66b8b30_53d5eaa9.png',
    alt: 'Overnight room with blue and white bedding, red cushions, and white orchids',
  },
];

// Keep Happy Guests images in one array so more can be added with one line each.
export const HAPPY_GUESTS: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/file_00000000ddac8211997a8063b61c56f2_427263df.png',
    alt: 'Happy guest celebrating a birthday with pink balloons and rose petals at Lebakeng Guesthouse',
  },
  {
    src: '/assets/aistudio/file_000000004700821198ad559edbfbfdbe_a031389a.png',
    alt: 'Happy guest in a pink celebration setup with balloons and petals at Lebakeng Guesthouse',
  },
  {
    src: '/assets/aistudio/file_0000000014c882079ec0b8dbedbdb680_31f6a560.png',
    alt: 'Happy guest holding a birthday cake inside a decorated suite at Lebakeng Guesthouse',
  },
  {
    src: '/assets/aistudio/file_000000006098820785f7d0432d0aeb83_452cf1bf.png',
    alt: 'Happy guest seated in a birthday balloon suite at Lebakeng Guesthouse',
  },
];

export const GALLERY_BY_GROUP: Record<StayKey, GalleryPhoto[]> = {
  picnic: PICNIC_GALLERY,
  chilling: CHILLING_GALLERY,
  overnight: OVERNIGHT_GALLERY,
};

export const STAY_OPTIONS: StayOption[] = [
  {
    key: 'picnic',
    title: 'Picnic sessions',
    selectorLabel: 'Picnic',
    description: 'A picnic setup for a limited time, from 1 hour to 3 hours.',
    prices: [
      { label: '1 hour', amount: 'R100' },
      { label: '3 hours', amount: 'R150' },
    ],
    priceLine: '1 hour R100 | 3 hours R150',
  },
  {
    key: 'chilling',
    title: 'Chilling sessions',
    selectorLabel: 'Chilling',
    description: 'A relaxing bed setup decorated with flowers, for 1 to 3 hours.',
    prices: [
      { label: '1 hour', amount: 'R100' },
      { label: '3 hours', amount: 'R150' },
    ],
    priceLine: '1 hour R100 | 3 hours R150',
  },
  {
    key: 'overnight',
    title: 'Overnight stay',
    selectorLabel: 'Overnight',
    description: 'Stay all night.',
    prices: [{ label: 'All night', amount: 'R300' }],
    priceLine: 'All night R300',
  },
];
