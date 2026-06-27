import { MenuItem, Salon, StoryMilestone, Testimonial, FAQItem, SpecialOffer } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Entrées
  {
    id: 'e1',
    name: "Huitres Perle Blanche",
    description: "White pearl oysters, fresh cucumber water, finger lime pearls, and hand-pressed dill oil.",
    price: 38,
    category: 'entrée',
    ingredients: ['White Pearl Oysters', 'Cucumber Essence', 'Finger Lime', 'Dill Oil'],
    isChefRecommendation: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp-QKOXhhJf_fJmxY0nh_9RFusBC1iF73mw1DPi-c414Stbq8kikIMmrgyLdnY6Ht5uYAwGmkrpB5vCSEWM_DDQH7FfUL9AmFGmbyoN2h4O9sENt11V8Wh70W5HEqNolAInne6D7rkmJjrKtdnf2h7f4FHv7IrquCEaix9QlaiRC13kERHXmrCCWS2K3DYNphwmWu2PLiD9myIDBskjc6-msA_YOXsZxaBGAGju4PfQyhuTQsCov59b1RRI0539jV4X1Rt3E6RPuc"
  },
  {
    id: 'e2',
    name: "Foie Gras de Canard",
    description: "Pan-seared Hudson Valley duck foie gras, spiced organic hibiscus reduction, toasted brioche, and fleur de sel.",
    price: 42,
    category: 'entrée',
    ingredients: ['Grade A Foie Gras', 'Mission Figs', 'Aged Balsamic (12yr)', 'Maldon Flaked Salt'],
    isSignature: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRn-QK-QQqCSNrTLPw6bT-lJzyon-L_Onfripm36EgVLTwIH1Y4FK70DVLvnj27KxBgEOECQwB02PN7Ccn_Bks34LWEyt83cGxNG6IMDxQ6nMSCtbso9iq_va2IgMlNdyCMicJLx5QMSJ2C08kh50tutpwTxa8t_p19uEZ-eBcIYriUwP-zGqrqE5r6oSYMyxSaHHKSiV8-t_oUasroeHOkBL2GLQeuB2RqPogQeFqL-o3S9xXZR4CPmCKzyTTdKYCG2JsxohHNU0"
  },
  {
    id: 'e3',
    name: "Carpaccio de Sériole au Yuzu",
    description: "Yellowtail kingfish sashimi-grade, yuzu kosho vinaigrette, charred Haas avocado, and radish petals.",
    price: 36,
    category: 'entrée',
    ingredients: ['Yellowtail Kingfish', 'Amalfi Lemons', 'Yuzu Kosho', 'Pickled Radish'],
    isVegetarian: false,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAE6BhdAhMm23WXPFiOhClycZ4MS3rAa7RezxZJEd5L5NjKkxR3rhUgi2zg3g6D003WhitKorFYoTVAbvap3U5PMxD53FA37wfs4lwLnUm5g8sq88pVUNomDe-jacPxDotUAJyl-a02mFHoUDzTZB7zz_EMA_iBg0sAmjuo9z65DtBDo_F_9nhDzha0wWBD1qA7JdiyFAcL-sLtbVvB_N2QjB589BviYzWsqS5kaAnEUeIHGYSO0FcnPsU01xWxfq5QOb_9RctiEZE"
  },
  {
    id: 'e4',
    name: "Tartare de Bœuf Royale",
    description: "Hand-cut Wagyu beef tartare, cured egg yolk spheres, translucent radish slices, and black truffle shaving.",
    price: 45,
    category: 'entrée',
    ingredients: ['A5 Wagyu Beef', 'Cured Egg Yolk', 'Périgord Truffle', 'Radish'],
    isSignature: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPq2KxTwL7Ysm64e-0kME_h9-0TSptv11TM5fnOKtTxfgTjWJ1G7t6hSwwoW4z76qyK9VnSJCngqZ3eI8fRwng3V9G-J8zaESoS_F62F3qTdMdw3W0cZPs9StYO2U2aamq0vOZ1OPwt9B2asmlQY92O1JKeYKNzKYTrmM-iyC-J0G3mE62Y6bYLVofREhNK50KNl9sqjw3ZtPOSJuTfC3svyhAW-krDDyL_gjWpkQi7nw7UaYOhciOQsa3N6214CJaaE4QfCNsrOc"
  },

  // Plats
  {
    id: 'p1',
    name: "Homard Bleu de Bretagne",
    description: "Butter-poached blue lobster tail, rich coral emulsion, organic saffron risotto, and braised baby leeks.",
    price: 85,
    category: 'plat',
    ingredients: ['Brittany Blue Lobster', 'Saffron Risotto', 'Coral Butter', 'Braised Leeks'],
    isSignature: true,
    isGlutenFree: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvodKMtmRSV_hdlDSLfsb5W2HnZVfhrfWrTibS9VxSX_pAU-1LINZ-PkEfF4_ZanzpIDo0USg3PrFVj6vBmWFoDQfNXMaqH7XJ0h6Si6XnoMxUJCYtNXh_voAvE_XfBW0UeObXYo-M55XkCBYny9Jrtq_b-Fqd-Y7LszjbzIFJNiHqQCT9QF-y_yH7uKD-8w0jqTv8izz8xpaUcDsO_qb4uc-t3GbHnVwZl_mZJ1Skjvxk5scARkYIrpAGfx7tzr0sNQ4XUGQYZXg"
  },
  {
    id: 'p2',
    name: "Filet de Bœuf Wagyu A5",
    description: "Miyazaki Wagyu beef tenderloin, velvet truffle pomme purée, bone marrow crust, and rich Périgord sauce.",
    price: 92,
    category: 'plat',
    ingredients: ['A5 Miyazaki Wagyu', 'Truffle Pomme Purée', 'Bone Marrow Crust', 'Périgord Reduction'],
    isChefRecommendation: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBg_G1-vQlYCL2i9epZdnPeHTKA4q3ka_81_kqqpEfkkQ61kkYKuPmzoUBF64eyQR0CJ1rhm4vscT7-ckYgppe9Y7ageJ8bdaqm5KOK0ZgfNeJC2zKveEGhBB1XAxvmTlZ2CKb3Or0YCHOsGKktuHGsj5QPBakuCWY_rBtdIKWpaAyT3QsG-iMrrh3PAIjdPv8x4-BM6kNgVE8adf6k5GoKvo6kcrnAFlp0kBIld8CYksZw8pKzmgq4vFKTy9HCl7luCsYZ8hbL288"
  },
  {
    id: 'p3',
    name: "Turbot Sauvage de Ligne",
    description: "Line-caught wild turbot, light Champagne emulsion, glistening Oscietra caviar, and sea asparagus.",
    price: 78,
    category: 'plat',
    ingredients: ['Line-Caught Turbot', 'Champagne Emulsion', 'Oscietra Caviar', 'Sea Asparagus'],
    isGlutenFree: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoE9u1dVQRDFN9bZFKEyOL9Ys7YnMPa4WLDKCJUR1nNkENYBofUtui7IN9juWfJUC_skywcgSxl33VlVKJRAaOp9vT1Aj06KIROhyYfj6gAtC_amy_eaHZddPb-JDhEP2hl6IG5QLFPNrbRJgRYj4cUSVOzR99GOK_-8fG9HAPa5VgwKNCbhjWEy6YU_5I0E11iPQQvjQevxskwC23NcQvFOVN9Q4wv96Vm-vzpCGEJz89tJztB6-cv98EmHZPbEhCLRVDBGSyz5s"
  },
  {
    id: 'p4',
    name: "Agneau de Lait de Lozère",
    description: "Milk-fed Lozère lamb, fragrant pistachio crust, wood-smoked eggplant caviar, and natural lamb jus with wild thyme.",
    price: 74,
    category: 'plat',
    ingredients: ['Lozère Lamb', 'Pistachio Crust', 'Smoked Eggplant', 'Wild Thyme Jus'],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDypLzdFKnqJPwW8cjPpVdaSkaf5MlFBbSf2VarTSIQaoZbzs7T7IWizaciFvK1Zl6-8xcLsXaUOKoEGJBJAIgmX1g-trwYQME5y3Qka_OfZjL9CadsjaFEcBl2oRUffN6B3mAOSgN12idzZPiyXZlfWDBvrhFucv2nu0O19Tza8Ui1H2vOqVicLYL1TIKSdWdbC5vitoBr1c9XsvrxoM-PrDiLeihIuccE4TAbVPW0wJ2kxo_PTeFCQgn7UxaPjVq5UKIo7S425sU"
  },

  // Desserts
  {
    id: 'd1',
    name: "La Sphère de Lumière d'Or",
    description: "Dark chocolate lace dome, hot Bourbon Madagascar caramel, organic honey-roasted pecans, and tahitian vanilla bean gelato.",
    price: 28,
    category: 'dessert',
    ingredients: ['72% Valrhona Lacework', 'Madagascar Caramel', 'Roasted Pecans', 'Vanilla Bean Gelato'],
    isSignature: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7oE2BH9NPy4e6sEFBFQkdLwMeKAcyijJ4E7Kt22bRSMPB_Q70zXem1LI_B_A5T9OGWREGztOyq3GOemPMRT7Ead_9EwNe7s8nF61QSIArI35SaUIFPOIUy5UahhWief0WfACDB5MzFtCKrmSDDV8T5nDvxnokR8RgcjPqE5sGiYP5hoLh6EntlIXpjcig8wLV5Ogw25zBQRjkiCTHTOtTU0--mKpjXr6ojtFAZwLwop-qXxZmnAt5Eu4d08WJhW0kxd-gpKPMIEs"
  },
  {
    id: 'd2',
    name: "Soufflé au Grand Marnier",
    description: "Fluffy traditional soufflé perfumed with orange zest, accompanied by a delicate white chocolate crème anglaise.",
    price: 26,
    category: 'dessert',
    ingredients: ['Grand Marnier', 'Organic Orange Zest', 'Valrhona White Chocolate', 'Farm Eggs'],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBn4QIea326DQjJU9YbkTl9RMqFuW-TDUx1Wku1hZQ_rrxnaZ4EGmX_10omBny2RDsWc5vP6HMbONXMEN6KY0pWQnABYfclj8Z1jkjOI6-Ofq8SKwHEwM8enG10wicMAZxrOwJen-n3pp0zW4JrqTDSi4vm_JtDFj0XPJhKqHAMyM2QAkBzhcYw4IwY_xywSPZlKLzBKLNnSKj1Ve6wFuPtdKsbEum9oGhoV6ohBCglHRmgYSnbxGSTDEgxfX_4MfIIqDpIyidT7E"
  },
  {
    id: 'd3',
    name: "Sélection de Fromages Artisans",
    description: "A meticulously curated board of aged French raw-milk cheeses, served with wild pine honey, figs, and walnut bread.",
    price: 32,
    category: 'dessert',
    ingredients: ['Comté 36M', 'Roquefort Carles', 'Aged Brillat-Savarin', 'Wildflower Honey'],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc23aPFz7RVOR-U07jHJshWZ1XIKA4bHKpJmVa3wOlCeho6AQk1L-hpdrZhI6JvJtXMzQyRjQ0xoLcLoKEoJGqawfV-wE6dAYAducwjdMt-vwI72eSM4xSCBimjKXlPaJPyI8H29qtiVo3Z3TuI1PczbCpZ8-xW7J5KNoDwvzVByBiSAbsJazd-ytlBruHzAm8qhdCIDScBq0G5AecbkjAvoiHJGYsjHZFFTNCQaG8gc8Tf9JQgixr3jR9KympZNMTfXQzSU0Z3ew"
  },

  // Sommelier Wines
  {
    id: 'w1',
    name: "Château Margaux 2012",
    description: "Grand Vin Premier Cru Classé. Notes of blackberries, cassis, delicate violets, and sweet cedar.",
    price: 420,
    category: 'wine',
    ingredients: ['Cabernet Sauvignon', 'Merlot', 'Petit Verdot', 'Bordeaux'],
    isSignature: true
  },
  {
    id: 'w2',
    name: "Domaine de la Romanée-Conti 2015",
    description: "Grand Cru Burgundy. Highly sought-after, featuring extraordinary floral spice, black tea, and velvet-smooth minerals.",
    price: 1250,
    category: 'wine',
    ingredients: ['Pinot Noir', 'Vosne-Romanée', 'Organic Grand Cru'],
    isChefRecommendation: true
  },
  {
    id: 'w3',
    name: "Krug Clos d'Ambonnay 2002",
    description: "Extremely rare single-walled vineyard Champagne. Rich golden bubbles, notes of brioche, honey, and almond butter.",
    price: 3800,
    category: 'wine',
    ingredients: ['Pinot Noir', 'Ambonnay', 'Blanc de Noirs']
  }
];

export const SALONS: Salon[] = [
  {
    id: 's1',
    name: "Le Salon d'Or",
    tagline: "Grandeur & Prestige",
    capacity: "Up to 24 Guests",
    description: "Our signature private suite, gilded in hand-applied 24-karat gold leaf with panoramic views of our vintage wine vaults. Perfect for monumental celebrations or VIP corporate events.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeJ-O81t9ndf4bVkxhvaTEork_K53akfzRwCtxQMXQhoYUGcsRjschrCQle4v-AjDNz0yRf2KxO2-mNUsrD9B5UPUnJJc0dZn5K3L7LQ_3szO8oAxXbWbnXSzIdz6tHkWUvIhTtBD9leN62j4-_ePKa7aLDHJvjMNeoAz9EyM0NAj7Aga7QR8mcbr3s6RQRQwsk_ocbUJNkAKbO22Azjlp7CwJOvIUuElceQZ9WUYBpdvFW8RsQeK-g9be2qVVWnIpjvv_nS30ZhI",
    highlight: "Symphony of Senses"
  },
  {
    id: 's2',
    name: "L'Atelier",
    tagline: "Intimate Culinary Theater",
    capacity: "Up to 8 Guests",
    description: "A sleek, minimalist salon showcasing the chef's culinary theater. Designed with a dark basalt chef counter, focused lighting, and sliding glass partitions that offer a direct view of active plating.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1q84KBcw703xe2YhVzPF4n221aiFOHopEH5IcTBdn-iTRnUjNTvL0W9i0oDrZ0-iw879wZfCLOV5WurGS3S9xMzLx-a6jK_T18V8W-keTtg4brRjv0ovFYpKbR2ACY-2GUT3cM7eL417aQ5S7DLRDbgFYppOPRNbZQJqt5oXKEcrgN47dBlwtWZnS2VAjlq-nJUEklpcGx9OPwd4TVsoKpl6xUCHdbr3y-c5rm26GuKmKcU45H3NA8XsD_R2WOrCoX_jpgner40M",
    highlight: "Chef's Private Counter"
  },
  {
    id: 's3',
    name: "La Réserve",
    tagline: "Subterranean Sanctuary",
    capacity: "Up to 12 Guests",
    description: "Carved from limestone beneath the historic square, this room features walls lined with pristine vintage bottles. Lit only by low candles, it provides an intimate hideaway for vertical wine tastings.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCD1PkA7KwZjIoKhs4EqRj-bs_wOsNzSB33di-R13S3VZbmF5FBchPcvstfutt2lmuoSd0iXQYQ628Q23amjZYSn3F9yAo8zeqw0bokvTcZITt9WWmQqyS7QH3zuT7-9ydwOhDJh2mU7gitOWqdQ_SVGs0qK3UjiCc2k8eLCt5bDjRnc2xgDWSDVP-2oO_dFevjFGk1tXowIiWmd6X9UGDaZmQG72qxKK8ttm7LqQ-qLmJrzNv3AteBL0CqzzjSghol1poOHtaCxl4",
    highlight: "Vintage Curations"
  }
];

export const TIMELINE: StoryMilestone[] = [
  {
    year: "2023",
    title: "Three Michelin Stars Recipient",
    organization: "Michelin Guide France",
    category: "Culinary Distinction"
  },
  {
    year: "2022",
    title: "World's 50 Best Restaurants - Rank #04",
    organization: "San Pellegrino Academy",
    category: "Global Elite"
  },
  {
    year: "2021",
    title: "Grand Award of Excellence",
    organization: "Wine Spectator",
    category: "Sommelier Artistry"
  },
  {
    year: "2019",
    title: "Best Young Chef of the Year",
    organization: "Gault & Millau",
    category: "Chef's Vision"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: "Alistair Sterling",
    role: "The London Times Luxury",
    rating: 5,
    quote: "An ethereal journey through light, shadow, and taste that redefines the modern fine dining paradigm. Every dish is a beautifully curated canvas.",
    date: "May 2024"
  },
  {
    id: 't2',
    name: "Hélène de Rothschild",
    role: "Le Figaro Épicurien",
    rating: 5,
    quote: "The combination of dramatic, warm lighting with the texture of the seared Saint-Jacques makes you feel like you are eating a celestial star.",
    date: "June 2024"
  },
  {
    id: 't3',
    name: "Chef Marcus Thorne",
    role: "Gastronomic Critic",
    rating: 5,
    quote: "To observe Vasseur shave Périgord truffles in the golden hour is to watch a master sculptor at the peak of their creative power.",
    date: "April 2024"
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'o1',
    title: "The Golden Hour Shokuhin Experience",
    description: "An ultra-exclusive 9-course signature degustation starting exactly 45 minutes before sunset, pairing food textures directly with shifting outdoor natural lights.",
    badge: "Solstice Special",
    price: "€280 / Guest",
    bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHo968ydWFq90ZYdf2-4twXnBD3mRLWHcpWlUU1ue4tUn55GA-avJlTVCxHD7CUQBcJMhE3fMNRxDT8ewTUktuw1NOTarXeE87qdWLcKyMRbBRHzRvfdUWl2jyly68F-7EfyU9XDEUE4u2rdv0pZ3zzAl3BOq5EhntQ9l_wUGql4nS8EZrlspGBOo3_579vJQk9rC_-oWIXvgksiP6YpMqLCpAxRNS3GXjopme3QtSTVJ_OAvAnINLPaToXkn3c2AZueVBpByEyMs"
  },
  {
    id: 'o2',
    title: "Masterclass with Julian Vasseur",
    description: "Spend a private afternoon in our test kitchen with Executive Chef Julian. Learn original emulsion formulations and advanced plating structures.",
    badge: "Limited Mastery",
    price: "€850 / Guest",
    bgImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvPGHgccq_wPrTIFamIPsiz_NHxUs-ggDnhSGShILdL_RC79aL_N6RRhSPIzQXpuNa59m1W33T9cu31OT_3Xs1whg_Vo6iRNkdUuXXClYbW4d5ofcbRKs03uDcum5deZiip4U8Z5WUJJ5Wp_5_GPrMir5MHJZJBHv3YeEcFFEtyIzEvt4_z6CdiHegY4FQcA5GZLrpz7POXyGoV9wIohuSbMv-mBlNWBEd9ZMnLn1JaTPwvM09ZUFNAm7Ua_zfDYWkKEDrpgcR3g8"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you have a dress code specification?",
    answer: "Yes, we request smart elegant attire. Jackets are recommended for gentlemen. We kindly discourage activewear, shorts, or sandals in our primary dining room."
  },
  {
    question: "Can you accommodate serious dietary restrictions?",
    answer: "Absolutely. Our culinary team can fully tailor our degustation menus for vegan, gluten-free, nut-free, or specific allergies if notified at least 48 hours prior."
  },
  {
    question: "What is your cancellation policy for table reservations?",
    answer: "Reservations can be canceled or rescheduled up to 48 hours before your booking time without any fee. Late cancellations will be subject to a €150 charge per guest."
  },
  {
    question: "Is there private parking or valet service available?",
    answer: "Lumière d'Or offers complimentary white-glove valet parking directly at 12 Place Vendôme. Safe underground secure parking is also available nearby."
  }
];
