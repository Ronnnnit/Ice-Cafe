import { DrinkItem, CommunityReview } from './types';

export const MENU_DRINKS: DrinkItem[] = [
  {
    id: 'caramel-frappe',
    name: 'Caramel Frappe',
    price: 7.50,
    category: 'iced',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqXkePfdh7EpWN7tXLnznBsdnaRTLRC_YcYp7A1k5IkQ2CWoFca9ZWfqFj9dSXpcgnRvLDhC1RvoXea3nsZQDbmf_JZzUXHxHBCa7TpSdTLnsd7gwpqr_KCNsWQLxR1p5YL7st61fvzbMVbOgotaOqYRyiWfzQWbJm1X1Gt3L-tkyNzgvEnDVbdyMRPSCPVk748gKw1_j3dS4CDIFb7XM5PvrI5Igf68FS_OcXvRykHWtO9B050vXtHYSJUtDTtxH36aqQM9RcE-Q',
    description: 'Cold-brew espresso base blended with buttery organic caramel, sub-zero ice crystals, and cloud-like whipped cream with a final golden splash of salted glaze.',
    tag: 'Bestseller',
    ingredients: ['24h Cold Brew', 'Organic Caramel Swirl', 'Sub-zero Blended Ice', 'Vanilla Bean Cream', 'Hokkaido Milk'],
    nutritional: { calories: 340, caffeine: 120, sugar: 32 },
    customizable: true
  },
  {
    id: 'choco-cold-brew',
    name: 'Choco Cold Brew',
    price: 8.25,
    category: 'iced',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEA4q8g3m6_dtFXNoWkUBVyMb87BvhJDoVEPGKQocceKVU0P8jm5WYARJ_O2-T-kDUBNE-RTCdVS2Wmfmik_1zWQU2iuCWdJrPxBL362Kz7su3nlx65qszgFEOPll0cnh_S8ZJWNgnMPLc87UpfT-SKibhNyUjN8_hoeyuwlDHJGRcmoexQcOPuekVRPGArE0MdoOX8nLJizgLpcx2GIISFNF-naoAYa2C7hmvulyet8cxt3YS3SbHvHZngxB3b1tw1u0gs0xsaTc',
    description: 'Artisanal 70% dark Belgian chocolate infusion gently poured over slow-dripped single origin coffee blocks and frothy glacial nitrogen sweet foam floor.',
    tag: 'Extra Cold',
    ingredients: ['70% Belgian Cocoa', 'Slow-Drip Single Origin', 'Glacial Cold Cubes', 'Nitrogen Sea Salt Foam'],
    nutritional: { calories: 210, caffeine: 180, sugar: 18 },
    customizable: true
  },
  {
    id: 'glacial-mint-espresso',
    name: 'Glacial Mint Espresso',
    price: 8.00,
    category: 'iced',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9SfrH00kskujZRUPhT7aL9ThL5gNHnQQT56RYTcWs6ZgnOHnVSiP1179iD6PKKPBpT79koZhUquY7MXwBJBrLbEWmGG7XYJNevVc-6tEHwPdM1Pq2iZg1i-FopiKT4UcR2aIxRRGBz6Fl90dGq_g8J7cYPzUdCyRAYcKifUSK0mZ-FkuLAwpb_egNMWAQLs6jAUlQIBqpPT1k-LJvMLErDW9BPq5oNKugh5kmON6EHLPUt97gLG46Zyqylgaq2Us-Xp3wqngGy7o',
    description: 'Refreshing organic peppermint extract paired directly with our hand-stretched double ristretto flight, layered over diamond-cut pure clear ice cubes.',
    tag: 'Refreshing',
    ingredients: ['Double Ristretto Shot', 'Peppermint Extract', 'Diamond Ice Blocks', 'Organic Pure Agave', 'Mint Leaf Crowns'],
    nutritional: { calories: 150, caffeine: 150, sugar: 12 },
    customizable: true
  },
  {
    id: 'velvet-vanilla-snow',
    name: 'Velvet Vanilla Snow',
    price: 8.50,
    category: 'milkshakes',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3R-FfwC3bqMsd4au1cnmRzAGbj1asLtxVaUfwvfy9orZdwzpAC8snWFMqBQj2Koqv6BfjvlSmkEWE-MhSI38o-Hwo6yeKu5xqDgh5qeZu07aFpOnyCFF_sbmaEzi7prBrbujpXdW4YLWIJUaJuv0KlvwFKdZsL-425IBsMfCfORbdk_CXIc-SlZYfOlMYbGzsnSw2yk7JX1fRbzOaLasejGalgvmNhN35U1cEe5sKaiBfMxSF_DfmkSvC1rB54DvgqUeKxnDlxrU',
    description: 'Gourmet Madagascar vanilla caviar blended with sub-zero soft premium milk gelato, generating a decadent silky texture topped with frozen white chocolate curls.',
    tag: 'Rich Accent',
    ingredients: ['Madagascar Vanilla Caviar', 'Milk Gelato', 'Chilled White Chocolate Curls', 'Chantilly Whipped Crown'],
    nutritional: { calories: 480, caffeine: 0, sugar: 44 },
    customizable: true
  },
  {
    id: 'pistachio-icecap',
    name: 'Pistachio Icecap',
    price: 9.00,
    category: 'milkshakes',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaqg5IThJiFp5fVk-kXL4BkNz6XPuqGIeNXPya2V-iIqViBZbiIGVFPQIO36O5ljnVEYmOsADGuiypb4UfHhCMq4Cg-frgxkkJdldYFddQQnYARfWRF761xqVZJuezsPZWmMGUCL33OBJbX-G8-idZWKQLE3rcp8Rx1EXB1M8Wwj-qCnqHRNGe15qrLkui9re7HslZpj_sZ4ZyHiKskYNgR4zSc56ZU2i9ssy5mL9fjpFysRSu2C8uvolGGLLUx7oDj9gHRaNtTNs',
    description: 'Premium Sicilian pistachio paste whipped with cool white almond milk, crushed mountain hazelnuts, and high-fat sweet cream backdrops for true nutty royalty.',
    tag: 'Artisanal',
    ingredients: ['Sicilian Pistachio Paste', 'Sweet Almond Milk', 'Almond Frost Foam', 'Crushed Hazelnuts'],
    nutritional: { calories: 410, caffeine: 0, sugar: 35 },
    customizable: true
  },
  {
    id: 'midnight-cocoa-blizzard',
    name: 'Midnight Cocoa Blizzard',
    price: 8.75,
    category: 'milkshakes',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjrSr6VNE8dXVNR6roCVNZHJOxDcsWfbL9t_02kND11A03ML8T9GGWRaQL7t4knZtou6DC_yOAJnQtk9cS9jIoLiT6HzA1N_6H95FU18WzkjWBvn2g5B87ckbkIv6sjc_DDYj7QxPs3PuRPvdakRM3Hvrc433ke8pJsCsjDpcHBBKG9K3xBR4lQelhxWwauNkxY2IlsTCNtp2MNGn8xfFNzdTAlmY1EJI128sBo9E0au-Mi9to8V7EpYxDkJ-V4EZQo30eYtNz1tM',
    description: 'Deep black Dutch cocoa powder folded elegantly with cookies-and-cream sub-zero shake core, extra chocolate lava drizzle, and deep-frozen organic sea salt flakes.',
    tag: 'Indulgent',
    ingredients: ['Dutch Dark Cocoa', 'Silky Shake Batter', 'Premium Chocolate Drizzle', 'Oreo Crystal Shavings', 'Sea Salt Flakes'],
    nutritional: { calories: 520, caffeine: 15, sugar: 49 },
    customizable: true
  },
  {
    id: 'blue-lagoon',
    name: 'Blue Lagoon',
    price: 9.00,
    category: 'mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoQpaXUPdZsNZazluOV40sQY3G5wx1LUm4d3dst26M707S68fv5sNFCuQc6Lm_CQJ84leM4-fEj47KbaJ-LDfPS60YkI0PE6pd-a-CKUiL-UiT4IgxmfaxQ2dt_e7qCTjJH2kWY4Jq4eap2SDjdU9McjP4STuQsGiWNQNnV1OZ5rkQImaYWrF8Jh1oFhvY5mE2xOjFi5IfoN93nILAmV4Z9XRznfPDoPTLaNPNdH515aX5bgqWH_dm4Z95ji590GqPE9QoMDjQ4Vo',
    description: 'A glowing glacial retreat, fusing blue curacao extract, cold-shelled lime citrus zest, pure cane sugar syrup, and fizzy mineral water sourced from underground carbon blocks.',
    tag: 'Glacial',
    ingredients: ['Blue Curacao Extract', 'Cold Pressed Lime Zest', 'Carbon-Filtered Sparkling Water', 'Fresh Mint Crowns'],
    nutritional: { calories: 120, caffeine: 0, sugar: 22 },
    customizable: true
  },
  {
    id: 'crimson-crystal-tonic',
    name: 'Crimson Crystal Tonic',
    price: 9.50,
    category: 'mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq1m-ldEO0Lt8_7ZYDqq8ol8dmfh_tmO0Qg0UwmUxCIV_ggOw0xCY1H-pbxyluagothxBKw_vxl6O2SJJOFAjAqkcN5C082dweVtemniToTnhrHN8PpO8zcK3lfkL3_9nscY7BFjd12PkuA0mWVHbFeztGPwN1hM9nnzhbybhdgU_aB01WMsO9dQEUQbb6Pp4o4LOtiQPXSdTByTCfUGGH-zH2JWl6LBNL0mDqmZ9PUvnzkCXHXtIpNPTErqVH6L9iz8DvmFYDnPs',
    description: 'Vibrant blood orange reductions carbonated gently over custom crystal ice cubes, crowned with red sage elements and frosted wild gardenia sugar rims.',
    tag: 'Sparkling',
    ingredients: ['Blood Orange Reduction', 'Red Sage Sprigs', 'Gardenia Sugar', 'Glacial Mineral Siphon'],
    nutritional: { calories: 140, caffeine: 0, sugar: 26 },
    customizable: true
  },
  {
    id: 'arctic-sage-mojito',
    name: 'Arctic Sage Mojito',
    price: 8.75,
    category: 'mocktails',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAM_sUJcI1wkpF2FfwDZOdbJrsesbPgcRzVt9AmstHOZ9XKgN7tPxUPAY8ZcE6aTSIs8eUR4bGPWfvg4ql81IaPGNq1rIlU-LdMhGjju2nCAt_EkKJ9ju36DVz_gtIU3lo95kBkwMDuxVHJ45Wlahw8SfLg_il-1fOzHrg92dAbTgYlizA0mbc-D5vHKwIIKaaBdJlPCxo3hKzS5UyzNcjFLkNf4bu_w6wErDSDqBOvEU3X2nK8J76PFYPZftsjKSHNu64DemcrVLE',
    description: 'Sub-zero botanical splash using crushed freeze-dried field sage leaves, organic white grape nectar, lime juice squeeze, and fresh garden mint muddled in glacial dew.',
    tag: 'Botanical',
    ingredients: ['Freeze-dried Sage', 'Pure White Grape Nectar', 'Fresh Muddled Mint', 'Lime Squeeze', 'Fizzy Seltzer Base'],
    nutritional: { calories: 110, caffeine: 0, sugar: 19 },
    customizable: true
  }
];

export const VIBE_IMAGES = [
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaqg5IThJiFp5fVk-kXL4BkNz6XPuqGIeNXPya2V-iIqViBZbiIGVFPQIO36O5ljnVEYmOsADGuiypb4UfHhCMq4Cg-frgxkkJdldYFddQQnYARfWRF761xqVZJuezsPZWmMGUCL33OBJbX-G8-idZWKQLE3rcp8Rx1EXB1M8Wwj-qCnqHRNGe15qrLkui9re7HslZpj_sZ4ZyHiKskYNgR4zSc56ZU2i9ssy5mL9fjpFysRSu2C8uvolGGLLUx7oDj9gHRaNtTNs',
    caption: 'Modern minimalism meets cozy frost aesthetics with Scandinavian styling.',
    tag: 'INTERIOR'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9SfrH00kskujZRUPhT7aL9ThL5gNHnQQT56RYTcWs6ZgnOHnVSiP1179iD6PKKPBpT79koZhUquY7MXwBJBrLbEWmGG7XYJNevVc-6tEHwPdM1Pq2iZg1i-FopiKT4UcR2aIxRRGBz6Fl90dGq_g8J7cYPzUdCyRAYcKifUSK0mZ-FkuLAwpb_egNMWAQLs6jAUlQIBqpPT1k-LJvMLErDW9BPq5oNKugh5kmON6EHLPUt97gLG46Zyqylgaq2Us-Xp3wqngGy7o',
    caption: 'Artistic overhead flat-lay capturing chilled condensation and clean geometric shapes.',
    tag: 'SYMMETRY'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjrSr6VNE8dXVNR6roCVNZHJOxDcsWfbL9t_02kND11A03ML8T9GGWRaQL7t4knZtou6DC_yOAJnQtk9cS9jIoLiT6HzA1N_6H95FU18WzkjWBvn2g5B87ckbkIv6sjc_DDYj7QxPs3PuRPvdakRM3Hvrc433ke8pJsCsjDpcHBBKG9K3xBR4lQelhxWwauNkxY2IlsTCNtp2MNGn8xfFNzdTAlmY1EJI128sBo9E0au-Mi9to8V7EpYxDkJ-V4EZQo30eYtNz1tM',
    caption: 'An editorial snapshot focusing on our double ristretto pour and steam artistry.',
    tag: 'BARISTA'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq1m-ldEO0Lt8_7ZYDqq8ol8dmfh_tmO0Qg0UwmUxCIV_ggOw0xCY1H-pbxyluagothxBKw_vxl6O2SJJOFAjAqkcN5C082dweVtemniToTnhrHN8PpO8zcK3lfkL3_9nscY7BFjd12PkuA0mWVHbFeztGPwN1hM9nnzhbybhdgU_aB01WMsO9dQEUQbb6Pp4o4LOtiQPXSdTByTCfUGGH-zH2JWl6LBNL0mDqmZ9PUvnzkCXHXtIpNPTErqVH6L9iz8DvmFYDnPs',
    caption: 'Vibrant neon reflections mirroring luxurious cyan tones of our night signature layout.',
    tag: 'NEON'
  }
];

export const COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: 'rev-1',
    name: 'Sarah Jenkins',
    role: 'Lifestyle Blogger & Curator',
    stars: 5,
    text: 'The Blue Lagoon isn\'t just a refreshing botanical mocktail; it is a full luxury experience. The atmosphere here is a beautiful frost-inspired sanctuary. A flawless weekend retreat!',
    avatarColor: 'bg-primary-light/20 text-primary-light'
  },
  {
    id: 'rev-2',
    name: 'Mark Thompson',
    role: 'Distinguished Tech Lead',
    stars: 5,
    text: 'Easily the most sophisticated nitrogen-brewed cold coffee in the state. Smooth, exceptionally low acidity, and the frosted glasswork is a work of pure geometric art. A daily ritual.',
    avatarColor: 'bg-cyan-glow/20 text-cyan-glow'
  },
  {
    id: 'rev-3',
    name: 'Elena Rostova',
    role: 'Aesthetic Architect',
    stars: 5,
    text: 'Flawless glassmorphic interiors and deliberate shadows that create physical, floating layers of depth. The sub-zero philosophy really shows in their ice quality and service.',
    avatarColor: 'bg-frost-slate/20 text-frost-slate'
  }
];
