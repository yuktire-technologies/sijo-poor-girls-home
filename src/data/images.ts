// DEMO IMAGES — Replace these URLs with your original Cloudinary image links:
// Example: "https://res.cloudinary.com/<your-cloud-name>/image/upload/v1234567890/sijo/home-front.jpg"
// Or provide a bare Cloudinary public ID (e.g. "sijo/home-front") and set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME.

export type GalleryCategory = "home" | "cultural";

export interface GalleryImageItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  caption: string;
  isDemo: true;
}

export const galleryImages: GalleryImageItem[] = [
  // Sijo Poor Girls Development Association (Demo images — replace with original Cloudinary links)
  {
    id: "home-campus",
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798611274/sijo_home_30_girls_xdture.jpg",
    alt: "Bright and welcoming residential learning space at Sijo Poor Girls Development Association",
    width: 1400,
    height: 933,
    category: "home",
    categoryLabel: "Sijo Poor Girls Development Association",
    title: "A Safe & Welcoming Home",
    caption:
      "Sijo Poor Girls Development Association building and grounds.",
    isDemo: true,
  },
  {
    id: "home-study",
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    alt: "Books and study materials prepared for daily homework and educational support",
    width: 1200,
    height: 800,
    category: "home",
    categoryLabel: "Sijo Poor Girls Development Association",
    title: "Educational Support & Study Time",
    caption:
      "Supporting students attending nearby government and private schools in English and Telugu medium.",
    isDemo: true,
  },
  {
    id: "home-living",
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798612331/sijo_friendly_atmosphere_ryaqvl.jpg",
    alt: "Young students smiling together in a warm, supportive community",
    width: 1200,
    height: 800,
    category: "home",
    categoryLabel: "Sijo Poor Girls Development Association",
    title: "Homely Atmosphere & Friendship",
    caption:
      "30 girls living, learning and growing together with warmth, discipline and mutual respect.",
    isDemo: true,
  },
  {
    id: "home-care",
    src: "https://i.pinimg.com/originals/b7/77/8c/b7778c811983ba5741fe9c7a2d985516.png",
    alt: "Joyful children receiving care, guidance and basic necessities",
    width: 1200,
    height: 800,
    category: "home",
    categoryLabel: "Sijo Poor Girls Development Association",
    title: "Care, Nutrition & Dignity",
    caption:
      "Daily food, personal care and essential support for poor, orphaned and single-parent girls.",
    isDemo: true,
  },

  // Cultural Activities (Demo images — replace with original Cloudinary links)
  {
    id: "cultural-dance",
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/v1798611275/sijo_cultural_activities_christmas1_knhiv7.jpg",
    alt: "Stage celebration encouraging creative expression",
    width: 1200,
    height: 800,
    category: "cultural",
    categoryLabel: "Cultural Activities",
    title: "Cultural Celebrations",
    caption:
      "Cultural programs and stage performances.",
    isDemo: true,
  },
  {
    id: "cultural-performance",
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/v1798611274/sijo_cultural_activities_christmas2_dwihbs.jpg",
    alt: "Group celebration lights representing festive cultural gatherings",
    width: 1200,
    height: 800,
    category: "cultural",
    categoryLabel: "Cultural Activities",
    title: "Festive Events & Community Spirit",
    caption:
      "Celebrating festivals and special occasions together with joy, unity and secular respect.",
    isDemo: true,
  },
  {
    id: "cultural-arts",
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    alt: "Colourful paints and art supplies for creative arts and crafts activities",
    width: 1200,
    height: 800,
    category: "cultural",
    categoryLabel: "Cultural Activities",
    title: "Arts, Crafts & Creativity",
    caption:
      "Encouraging imagination and holistic development through drawing, painting and creative workshops.",
    isDemo: true,
  },
  {
    id: "cultural-sports",
    src: "https://www.pinclipart.com/picdir/big/538-5380056_kids-playing-sports-clipart-png-download.png",
    alt: "Outdoor sports and team activities promoting health and confidence",
    width: 1200,
    height: 800,
    category: "cultural",
    categoryLabel: "Cultural Activities",
    title: "Sports & Team Activities",
    caption:
      "Outdoor play and extracurricular participation that nurture confidence, teamwork and health.",
    isDemo: true,
  },
  {
    id: "cultural-childrens-day",
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798627274/sijo_bday_1_tvzjxg.jpg",
    alt: "Girls gathered with a Sister around a cake in a balloon-decorated room for Children's Day celebrations",
    width: 1600,
    height: 900,
    category: "cultural",
    categoryLabel: "Cultural Activities",
    title: "Children's Day Celebration",
    caption:
      "Girls celebrating Children's Day together with cake cutting, balloons and warm fellowship with the Sisters.",
    isDemo: true,
  },
  {
    id: "cultural-birthday-celebration",
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798627273/sijo_bday_2_n5utby.jpg",
    alt: "Girls, Sisters and Father gathered on the home veranda around a decorated birthday cake with a lit candle",
    width: 1600,
    height: 900,
    category: "cultural",
    categoryLabel: "Cultural Activities",
    title: "Birthday Celebration at the Home",
    caption:
      "Celebrating a special birthday together on the home veranda with a festive cake, blessings from Father and the Sisters, and joyful smiles.",
    isDemo: true,
  },
];

export const heroImage = galleryImages[0];
export const homePreviewImages = [
  galleryImages[1],
  galleryImages[2],
  galleryImages[4],
  galleryImages[6],
];
export const facilityImages = {
  hostel: galleryImages[2],
  transport: galleryImages[0],
  sports: galleryImages[7],
  care: galleryImages[3],
  study: galleryImages[1],
  cultural: galleryImages[4],
};

export interface AuditReportPage {
  page: number;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const auditReportImages: AuditReportPage[] = [
  {
    page: 1,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626648/auditReport26_1_iqijgg.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 1 (Cover Page: Audited Financial Statements 2025–26)",
    width: 1453,
    height: 2000,
  },
  {
    page: 2,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626644/auditReport26_2_kbubmt.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 2",
    width: 1453,
    height: 2000,
  },
  {
    page: 3,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626643/auditReport26_3_rxxxpm.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 3",
    width: 1453,
    height: 2000,
  },
  {
    page: 4,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626646/auditReport26_4_yetusu.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 4",
    width: 1453,
    height: 2000,
  },
  {
    page: 5,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626637/auditReport26_5_gw8qwm.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 5",
    width: 1453,
    height: 2000,
  },
  {
    page: 6,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626635/auditReport26_6_rcubj2.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 6",
    width: 1453,
    height: 2000,
  },
  {
    page: 7,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626645/auditReport26_7_dyqtff.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 7",
    width: 1453,
    height: 2000,
  },
  {
    page: 8,
    src: "https://res.cloudinary.com/skk7rgtb/image/upload/q_auto,f_auto/v1798626640/auditReport26_8_lsdk3a.jpg",
    alt: "Sijo Poor Girls Development Association Audit Report 2025–2026 – Page 8",
    width: 1453,
    height: 2000,
  },
];
