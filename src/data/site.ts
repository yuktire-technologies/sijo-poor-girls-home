export const siteConfig = {
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://sijopoorgirlshome.org"
  ).replace(/\/$/, ""),
  name: "Sijo Poor Girls Development Association",
  shortName: "Sijo Development Assoc.",
  subtitle: "Residential Home for Underprivileged Girls",
  association: "SIJO Poor Girls Association for Development",
  registrationNumber: "462 of 2003",
  tagline: "Educating Girls – Empowering Lives – Transforming Futures",
  establishedYear: 2003,
  establishedDate: "29 April 2003",
  establishedDateISO: "2003-04-29",
  studentsCount: 30,
  address: {
    doorNo: "2-9",
    village: "Polasanipalli",
    mandal: "Bhimadole Mandal",
    district: "Eluru District",
    state: "Andhra Pradesh",
    country: "India",
    formatted:
      "Sijo Poor Girls Development Association, Door No. 2-9, Polasanipalli, Bhimadole Mandal, Eluru District, Andhra Pradesh, India",
    shortFormatted: "Door No. 2-9, Polasanipalli, Bhimadole Mandal, Eluru District",
    mapQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Polasanipalli,+Bhimadole+Mandal,+Eluru+District,+Andhra+Pradesh",
  },
  contact: {
    phone: "8332932371",
    phoneDisplay: "+91 83329 32371",
    phoneHref: "tel:+918332932371",
    email: "sijopoorgirls@gmail.com",
    emailHref: "mailto:sijopoorgirls@gmail.com",
  },
  about: {
    summary:
      "Sijo Poor Girls Development Association is a charitable residential home established to provide education, accommodation and basic necessities to poor and orphaned girls.",
    description:
      "Sijo Poor Girls Development Association is a charitable residential home established to provide education, accommodation and basic necessities to poor and orphaned girls. It is a visible expression of our charism of educating poor children and our commitment to girls from disadvantaged circumstances. The home provides a loving and secure environment where children can grow in confidence, discipline and mutual respect.",
    vision:
      "To ensure that every underprivileged girl has access to education, a safe and loving home, equal opportunities and the confidence to lead a dignified and independent life.",
    missionParagraph:
      "To provide education, accommodation and basic necessities to poor and orphaned girls; to create a homely atmosphere; to develop self-confidence, discipline and solidarity; to promote holistic development and extracurricular participation; and to cultivate a secular attitude and mutual respect among children.",
    missionPoints: [
      "Provide education, accommodation and basic necessities to poor and orphaned girls.",
      "Create a warm, safe and homely atmosphere where every child feels valued.",
      "Develop self-confidence, discipline and solidarity through daily guidance.",
      "Promote holistic development and active extracurricular participation.",
      "Cultivate a secular attitude and mutual respect among all children.",
    ],
    history:
      "Sijo Poor Girls Development Association was established on 29 April 2003 under the registered association SIJO Poor Girls Association for Development (Registration No. 462 of 2003). Most of the children are from poor backgrounds, and some are orphans or from single-parent families. Several students come from villages that do not have school facilities. It began with a few students and gradually grew year after year. Today, the home supports 30 students with residential facilities and basic necessities. Many former students have completed their studies and are now well settled.",
    educationNote:
      "The home supports school education in government and private schools, with children studying in both English and Telugu medium. Sijo Poor Girls Development Association itself is a charitable residential home.",
  },
  facilities: [
    {
      id: "hostel",
      title: "Residential Home",
      shortDescription:
        "Safe, caring residential home currently supporting 30 underprivileged girls.",
      description:
        "Our residential home offers secure, clean and homely accommodation for 30 students. Every girl receives a dedicated living space, attentive supervision and a family-like atmosphere that supports emotional wellbeing and focused study.",
      highlight: "30 Students",
    },
    {
      id: "transport",
      title: "Transport Service",
      shortDescription:
        "Dedicated vehicle service ensuring safe daily travel for students to school.",
      description:
        "A dedicated vehicle service is arranged for students so they can commute safely and punctually between the home and their respective government and private schools without worry.",
      highlight: "Safe Commute",
    },
    {
      id: "sports",
      title: "Sports & Extracurricular Activities",
      shortDescription:
        "Encouraging active participation in cultural programs, sports and creative learning.",
      description:
        "Children are warmly encouraged to participate in sports, cultural celebrations and extracurricular activities. These experiences build teamwork, creativity, physical fitness and lasting self-confidence.",
      highlight: "Holistic Growth",
    },
    {
      id: "care",
      title: "Daily Care & Basic Necessities",
      shortDescription:
        "Nutritious food, personal care, educational support and a loving homely atmosphere.",
      description:
        "Beyond shelter, the home provides regular nutritious meals, daily basic necessities, attentive personal care and ongoing educational guidance so children can thrive with dignity.",
      highlight: "Complete Care",
    },
  ],
  achievements: {
    summary:
      "Many former students have completed their studies and are now well settled.",
    recordsNote:
      "Specific academic results, pass percentages and verified alumni records will be published here once provided by the institution.",
    pillars: [
      {
        title: "Self-Confidence",
        description:
          "Helping girls believe in their abilities and pursue their goals with courage.",
      },
      {
        title: "Discipline & Values",
        description:
          "Fostering daily responsibility, kindness and strong moral character.",
      },
      {
        title: "Solidarity & Friendship",
        description:
          "Building a supportive sisterhood where every girl encourages her peers.",
      },
      {
        title: "Secular Attitude & Mutual Respect",
        description:
          "Nurturing harmony, openness and respect for every person regardless of background.",
      },
    ],
  },
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/facilities", label: "Facilities" },
    { href: "/gallery", label: "Gallery" },
    { href: "/audit-report", label: "Audit Report" },
    { href: "/achievements", label: "Achievements" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type NavLink = (typeof siteConfig.navLinks)[number];
