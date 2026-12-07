import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { FareFaqAccordion, FareOrderForm } from "@/components/FareSalesInteractive";

const PAGE_URL = "https://agrinnov.tech/fare/inscription/";

export const metadata: Metadata = {
  title: "Formation Culture de Gingembre à Abomey-Calavi (Bénin) | FARE",
  description:
    "Formation pratique en culture de gingembre au Sud-Bénin (Abomey-Calavi, IITA). 4 sessions au choix en fév.-mars 2027, fiches techniques incluses. 11 000 FCFA.",
  keywords: [
    "culture du gingembre au bénin",
    "formation culture de gingembre bénin",
    "formation agricole abomey calavi",
    "formation agricole cotonou",
    "formation pratique agriculture sud bénin",
    "IITA abomey calavi formation agricole",
    "devenir agropreneur au bénin",
    "itinéraire technique gingembre",
    "incubateur agricole bénin",
    "agrobusiness bénin",
    "Programme FARE Agrinnov",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "fr-BJ": PAGE_URL,
      "fr": PAGE_URL,
    },
  },
  openGraph: {
    title: "Formation Culture de Gingembre à Abomey-Calavi (Bénin) — Programme FARE",
    description:
      "Maîtrisez la culture de gingembre sur le terrain à Abomey-Calavi (IITA). 4 sessions au choix (fév.-mars 2027), fiches techniques incluses. 11 000 FCFA en 3 tranches.",
    url: PAGE_URL,
    type: "website",
    locale: "fr_BJ",
    images: [
      {
        url: "/images/logo_principal.png",
        width: 1200,
        height: 630,
        alt: "Formation Culture de Gingembre — Programme FARE Agrinnov Bénin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Formation Culture de Gingembre à Abomey-Calavi | Programme FARE",
    description:
      "4 sessions pratiques au choix (fév.-mars 2027) à Abomey-Calavi (IITA). 11 000 FCFA payable en 3 tranches.",
    images: ["/images/logo_principal.png"],
  },
};

const jsonLdCourse = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Formation Pratique Culture de Gingembre — Programme FARE",
  description:
    "Formation pratique et incubation agricole au Sud-Bénin (Abomey-Calavi, IITA) dédiée à la culture de gingembre : 4 sessions au choix entre février et mars 2027, fiches techniques, itinéraires culturaux et réseau Alumni.",
  url: PAGE_URL,
  inLanguage: "fr",
  provider: {
    "@type": "Organization",
    name: "Agrinnov",
    url: "https://agrinnov.tech/",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Godomey, Tankpè",
      addressLocality: "Abomey-Calavi",
      addressCountry: "BJ",
    },
  },
  offers: {
    "@type": "Offer",
    price: "11000",
    priceCurrency: "XOF",
    availability: "https://schema.org/InStock",
    url: PAGE_URL,
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "onsite",
    startDate: "2027-02",
    endDate: "2027-03",
    location: {
      "@type": "Place",
      name: "Site IITA — Abomey-Calavi",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Abomey-Calavi",
        addressRegion: "Atlantique",
        addressCountry: "BJ",
      },
    },
  },
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://agrinnov.tech/" },
    { "@type": "ListItem", position: 2, name: "Programme FARE", item: "https://agrinnov.tech/fare/" },
    { "@type": "ListItem", position: 3, name: "Formation Culture de Gingembre", item: PAGE_URL },
  ],
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Faut-il déjà avoir une ferme ou une formation agricole pour rejoindre FARE ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Non. Le programme est conçu aussi bien pour les porteurs de projets débutants que pour les producteurs qui souhaitent structurer et rentabiliser une exploitation existante.",
      },
    },
    {
      "@type": "Question",
      name: "Où se déroulent les sessions pratiques et est-ce accessible depuis Cotonou ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Les 4 sessions d'immersion pratique se tiennent à Abomey-Calavi (site IITA), facilement accessible depuis Cotonou, Allada, Ouidah, Sèmè-Podji et Porto-Novo, entre février et mars 2027, au choix selon votre disponibilité.",
      },
    },
    {
      "@type": "Question",
      name: "Quelle filière agricole est couverte pour cette cohorte ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La cohorte de Février 2027 est dédiée à la culture de gingembre : préparation du sol, choix des semences, itinéraires culturaux, gestion des coûts et rentabilité.",
      },
    },
    {
      "@type": "Question",
      name: "Quel est le tarif et comment payer ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le tarif complet du programme est de 11 000 FCFA, payable en 3 tranches : 3 000 F à l'inscription, puis 4 000 F et 4 000 F.",
      },
    },
  ],
};

const threeLayers = [
  {
    num: "01",
    badge: "SAVOIR-FAIRE TERRAIN",
    title: "Immersion Pratique à Abomey-Calavi (IITA)",
    desc: "Vous ne restez pas derrière un bureau. Parmi 4 sessions pratiques au choix selon votre disponibilité (février – mars 2027), vous pratiquez directement à Abomey-Calavi (IITA) sur la culture de gingembre.",
    color: "#1FA34A",
    points: [
      "Gestes techniques réels supervisés par des praticiens",
      "Préparation du sol, choix des rhizomes et conduite culturale",
      "Maîtrise des erreurs coûteuses avant d'investir",
    ],
  },
  {
    num: "02",
    badge: "MÉTHODE & OUTILS",
    title: "Transfert de Fiches & Itinéraires Techniques",
    desc: "Vous repartez avec la boîte à outils opérationnelle complète pour répliquer les bonnes pratiques sur votre parcelle de gingembre.",
    color: "#FFC107",
    points: [
      "Fiches techniques opérationnelles prêtes à l'emploi",
      "Itinéraires culturaux précis et calendriers d'action",
      "Suivi des coûts de production et seuils de rentabilité",
    ],
  },
  {
    num: "03",
    badge: "ÉCOSYSTÈME & DURABILITÉ",
    title: "Entrepreneuriat & Réseau Alumni Solidaire",
    desc: "L'isolement tue les jeunes fermes. Vous intégrez un réseau actif d'anciens, d'experts et de partenaires.",
    color: "#FF6A00",
    points: [
      "Mise en relation directe avec l'écosystème Agrinnov",
      "Entraide continue post-formation entre agropreneurs",
      "Passerelles vers DiARIS (sols) et Advisory (gestion)",
    ],
  },
];

const flowSteps = [
  {
    num: "01",
    title: "Pré-inscription (1ère tranche 3 000 F)",
    desc: "Vous réservez votre place en 2 minutes et échangez avec notre équipe sur votre projet agricole.",
  },
  {
    num: "02",
    title: "Sessions Terrain au choix (Fév. – Mars 2027)",
    desc: "4 sessions pratiques sont proposées à Abomey-Calavi (IITA) sur la culture de gingembre : vous choisissez selon votre disponibilité.",
  },
  {
    num: "03",
    title: "Remise des Livrables",
    desc: "Vous recevez vos fiches techniques, itinéraires culturaux et outils de pilotage pour structurer votre ferme.",
  },
  {
    num: "04",
    title: "Lancement & Réseau Alumni",
    desc: "Vous déployez votre exploitation sans être seul, soutenu par la communauté FARE et les experts Agrinnov.",
  },
];

const targetProfiles = [
  {
    icon: "🌱",
    title: "Jeunes Agropreneurs",
    desc: "Vous voulez lancer votre première exploitation avec des bases solides plutôt que de tout apprendre à vos dépens.",
  },
  {
    icon: "🧭",
    title: "Porteurs de Projets en Reconversion",
    desc: "Vous avez un capital ou un terrain et cherchez une méthode éprouvée pour sécuriser votre investissement agricole.",
  },
  {
    icon: "🚜",
    title: "Producteurs en Activité",
    desc: "Vous produisez déjà mais souhaitez professionnaliser vos itinéraires techniques et améliorer vos marges.",
  },
  {
    icon: "🤝",
    title: "Investisseurs & Promoteurs",
    desc: "Vous financez un projet agricole et voulez comprendre les standards opérationnels et de rentabilité terrain.",
  },
];

const includedItems = [
  {
    category: "FORMATION (4 SESSIONS AU CHOIX)",
    title: "Immersion pratique à Abomey-Calavi (IITA) — Février à Mars 2027",
    detail: "4 sessions pratiques au choix selon votre disponibilité, dédiées à la culture de gingembre",
  },
  {
    category: "OUTILS",
    title: "Pack de fiches techniques & itinéraires culturaux du gingembre",
    detail: "Documents opérationnels clairs et applicables immédiatement sur le terrain",
  },
  {
    category: "GESTION",
    title: "Initiation au pilotage entrepreneurial agricole",
    detail: "Maîtrise des intrants, planification et sécurisation des investissements",
  },
  {
    category: "COMMUNAUTÉ",
    title: "Accès à vie au Réseau Alumni FARE",
    detail: "Échanges entre pairs, retours d'expérience et contacts fournisseurs/experts",
  },
];

const alumniProof = [
  { name: "Arsène A.", role: "Alumni FARE", tag: "Cohorte précédente" },
  { name: "Michel H.", role: "Alumni FARE", tag: "Cohorte précédente" },
  { name: "Yonath D.", role: "Alumni FARE", tag: "Cohorte précédente" },
  { name: "Lacatus D.", role: "Alumni FARE", tag: "Cohorte précédente" },
];

const bonuses = [
  {
    tag: "BONUS 01",
    title: "Session d'orientation stratégique avec l'écosystème Agrinnov",
    desc: "Un point dédié pour identifier comment combiner votre projet avec l'analyse de sol DiARIS ou l'accompagnement Advisory.",
    value: "Inclus",
  },
  {
    tag: "BONUS 02",
    title: "Check-list de démarrage & sécurisation du foncier / des intrants",
    desc: "Les points critiques à vérifier avant d'engager vos premières dépenses sur votre parcelle.",
    value: "Inclus",
  },
  {
    tag: "BONUS 03",
    title: "Mise en relation avec les partenaires techniques du réseau",
    desc: "Accès facilité aux acteurs de terrain et entreprises agricoles partenaires d'Agrinnov au Bénin.",
    value: "Inclus",
  },
];

export default function FareInscriptionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCourse) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      {/* Minimal distraction-free funnel header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-[#2E2E2E]"
        style={{
          background: "rgba(17, 17, 17, 0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 h-[70px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-[44px] w-[125px]">
              <Image
                src="/images/logo_principal.png"
                alt="Agrinnov"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-[#FFC107]/30 text-[#FFC107] bg-[#FFC107]/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC107]" />
              Cohorte Février 2027 · Places limitées
            </span>
            <a
              href="#inscription"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-[family-name:var(--font-jakarta)] font-bold transition-transform duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #FFC107, #FFD54F)",
                color: "#111111",
              }}
            >
              Rejoindre FARE →
            </a>
          </div>
        </div>
      </header>

      <main className="bg-[#111111] text-white pt-[70px]">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden py-20 md:py-28 border-b border-[#2E2E2E]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(255, 193, 7, 0.12), transparent 45%), radial-gradient(circle at 80% 30%, rgba(31, 163, 74, 0.12), transparent 45%)",
            }}
          />
          <div className="relative max-w-[1200px] mx-auto px-6 md:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <nav aria-label="Fil d'Ariane" className="mb-4">
                  <ol className="flex flex-wrap items-center gap-2 text-xs text-[#8A8A8A] font-[family-name:var(--font-jakarta)]">
                    <li>
                      <Link href="/" className="hover:text-white transition-colors">
                        Accueil
                      </Link>
                    </li>
                    <li>/</li>
                    <li>
                      <Link href="/fare/" className="hover:text-white transition-colors">
                        Programme FARE
                      </Link>
                    </li>
                    <li>/</li>
                    <li className="text-[#FFC107] font-medium" aria-current="page">
                      Culture de Gingembre · Sud-Bénin
                    </li>
                  </ol>
                </nav>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FFC107]/40 bg-[#FFC107]/10 text-[#FFC107] text-xs font-[family-name:var(--font-jakarta)] font-semibold tracking-wider uppercase mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#FFC107]" />
                  Incubateur Pratique · Programme FARE by Agrinnov
                </div>

                <h1
                  className="font-[family-name:var(--font-jakarta)] font-extrabold text-white leading-[1.08] tracking-tight mb-6"
                  style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
                >
                  Passez du projet agricole à une{" "}
                  <span className="text-[#FFC107]">exploitation rentable</span> — sans improviser.
                </h1>

                <p className="text-lg text-[#CCCCCC] leading-relaxed mb-8 max-w-2xl">
                  Cohorte de <strong className="text-white">Février – Mars 2027 (4 sessions au choix selon votre disponibilité)</strong> à <strong className="text-white">Abomey-Calavi (IITA)</strong> dédiée à la <strong className="text-[#FFC107]">culture de gingembre</strong>. Maîtrisez la pratique terrain, repartez avec vos fiches techniques et sécurisez votre capital dès le premier cycle.
                </p>

                <ul className="flex flex-col gap-3 mb-9 text-sm md:text-base text-[#CCCCCC]">
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#1FA34A]/20 text-[#27C55B] flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    4 sessions pratiques au choix (selon votre disponibilité) à Abomey-Calavi (IITA)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#1FA34A]/20 text-[#27C55B] flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    Filière ciblée : culture de gingembre (fiches &amp; itinéraires inclus)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#1FA34A]/20 text-[#27C55B] flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    Tarif accessible : 11 000 FCFA payable en 3 tranches (3 000 / 4 000 / 4 000 F)
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#inscription"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm md:text-base font-[family-name:var(--font-jakarta)] font-bold transition-all duration-200 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #FFC107, #FFD54F)",
                      color: "#111111",
                      boxShadow: "0 10px 30px rgba(255, 193, 7, 0.25)",
                    }}
                  >
                    Réserver ma place maintenant →
                  </a>
                  <a
                    href="#programme"
                    className="inline-flex items-center justify-center px-7 py-4 rounded-full text-sm font-[family-name:var(--font-jakarta)] font-semibold text-white bg-[#1A1A1A] border border-[#2E2E2E] hover:border-[#FFC107]/60 transition-colors"
                  >
                    Voir tout ce qui est inclus
                  </a>
                </div>
              </div>

              {/* Right Offer Summary Snapshot Card */}
              <div className="lg:col-span-5">
                <div
                  className="rounded-3xl border border-[#2E2E2E] p-7 md:p-8 shadow-2xl"
                  style={{
                    background: "linear-gradient(160deg, #1A1A1A 0%, #141414 100%)",
                  }}
                >
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#2E2E2E]">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#FFC107]">
                      Aperçu du programme
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1FA34A]/15 text-[#27C55B]">
                      Cohorte Bénin
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="rounded-2xl bg-[#111111] border border-[#2E2E2E] p-4">
                      <p className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl text-[#FFC107]">
                        100%
                      </p>
                      <p className="text-xs text-[#8A8A8A] mt-1">
                        Pratique immersive sur site
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#111111] border border-[#2E2E2E] p-4">
                      <p className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl text-[#27C55B]">
                        10+
                      </p>
                      <p className="text-xs text-[#8A8A8A] mt-1">
                        Agropreneurs déjà formés
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 mb-6">
                    <div className="flex items-center justify-between text-sm py-2 border-b border-[#2E2E2E]/60">
                      <span className="text-[#8A8A8A]">Calendrier</span>
                      <span className="font-semibold text-[#FFC107]">Fév. – Mars 2027 (4 sessions au choix)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-2 border-b border-[#2E2E2E]/60">
                      <span className="text-[#8A8A8A]">Filière</span>
                      <span className="font-semibold text-white">Culture de gingembre</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-2 border-b border-[#2E2E2E]/60">
                      <span className="text-[#8A8A8A]">Lieu</span>
                      <span className="font-semibold text-white">Abomey-Calavi (IITA)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-2">
                      <span className="text-[#8A8A8A]">Tarif (3 tranches)</span>
                      <span className="font-semibold text-[#27C55B]">11 000 FCFA</span>
                    </div>
                  </div>

                  <a
                    href="#inscription"
                    className="block w-full text-center py-3.5 rounded-full text-sm font-[family-name:var(--font-jakarta)] font-bold transition-transform hover:scale-[1.02]"
                    style={{
                      background: "linear-gradient(135deg, #1FA34A, #27C55B)",
                      color: "#FFFFFF",
                    }}
                  >
                    Réserver dès 3 000 FCFA
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROBLEM / CONTRAST SECTION */}
        <section className="py-20 bg-[#0F0F0F] border-b border-[#2E2E2E]">
          <div className="max-w-[1100px] mx-auto px-6 md:px-16">
            <ScrollReveal className="text-center mb-14">
              <p className="text-xs font-semibold text-[#FF6A00] tracking-[3px] uppercase mb-3">
                Le constat sur le terrain
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-white mb-4">
                Pourquoi la majorité des projets agricoles perdent du capital dès la 1ère année
              </h2>
              <p className="text-[#8A8A8A] max-w-2xl mx-auto">
                La théorie ne suffit pas quand les aléas climatiques, les ravageurs et les coûts d&apos;intrants arrivent.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollReveal>
                <div className="h-full rounded-3xl border border-[#2E2E2E] bg-[#1A1A1A] p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00] mb-4">
                    ✕ Se lancer seul à l&apos;aveugle
                  </p>
                  <ul className="flex flex-col gap-3.5 text-sm text-[#AAAAAA]">
                    <li>• Recettes trouvées sur internet inadaptées aux sols du Bénin</li>
                    <li>• Surcoûts sur les engrais, semences et main-d&apos;œuvre mal calibrée</li>
                    <li>• Aucun itinéraire technique précis en cas de problème sur la parcelle</li>
                    <li>• Isolement total au moment de trouver des débouchés fiables</li>
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120}>
                <div
                  className="h-full rounded-3xl border p-8"
                  style={{
                    background: "linear-gradient(145deg, #1A1A1A, rgba(31, 163, 74, 0.08))",
                    borderColor: "rgba(31, 163, 74, 0.45)",
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-[#27C55B] mb-4">
                    ✓ La méthode FARE (Terrain + Outils + Réseau)
                  </p>
                  <ul className="flex flex-col gap-3.5 text-sm text-[#E5E5E5]">
                    <li>• Pratique réelle sur des exploitations de référence qui tournent déjà</li>
                    <li>• Fiches techniques opérationnelles et budgets maîtrisés avant de planter</li>
                    <li>• Vision entrepreneuriale pour transformer la parcelle en entreprise</li>
                    <li>• Réseau Alumni &amp; experts Agrinnov mobilisables après la formation</li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 3. THREE COMPLEMENTARY LAYERS */}
        <section className="py-20">
          <div className="max-w-[1200px] mx-auto px-6 md:px-16">
            <ScrollReveal className="text-center mb-14">
              <p className="text-xs font-semibold text-[#FFC107] tracking-[3px] uppercase mb-3">
                Architecture du programme
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-white mb-4">
                3 Piliers Complémentaires : chaque étape fait ce que l&apos;autre ne peut pas faire
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {threeLayers.map((layer, idx) => (
                <ScrollReveal key={layer.num} delay={idx * 100}>
                  <div className="h-full rounded-3xl border border-[#2E2E2E] bg-[#1A1A1A] p-8 flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: `${layer.color}20`, color: layer.color }}
                      >
                        {layer.num} · {layer.badge}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-xl text-white mb-3">
                      {layer.title}
                    </h3>
                    <p className="text-sm text-[#8A8A8A] leading-relaxed mb-6">
                      {layer.desc}
                    </p>
                    <ul className="flex flex-col gap-2.5 mt-auto pt-4 border-t border-[#2E2E2E]">
                      {layer.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs text-[#CCCCCC]">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                            style={{ background: layer.color }}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 4-STEP FLOW */}
        <section className="py-20 bg-[#0F0F0F] border-y border-[#2E2E2E]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-16">
            <ScrollReveal className="text-center mb-14">
              <p className="text-xs font-semibold text-[#1FA34A] tracking-[3px] uppercase mb-3">
                Votre parcours
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-white">
                Comment vous passez de l&apos;inscription au lancement
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {flowSteps.map((step, i) => (
                <ScrollReveal key={step.num} delay={i * 90}>
                  <div className="rounded-2xl border border-[#2E2E2E] bg-[#1A1A1A] p-6 h-full">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-4 border font-[family-name:var(--font-jakarta)] font-bold text-[#FFC107]"
                      style={{
                        background: "rgba(255, 193, 7, 0.12)",
                        borderColor: "rgba(255, 193, 7, 0.35)",
                      }}
                    >
                      {step.num}
                    </div>
                    <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#8A8A8A] leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TARGET PROFILES */}
        <section className="py-20">
          <div className="max-w-[1200px] mx-auto px-6 md:px-16">
            <ScrollReveal className="text-center mb-14">
              <p className="text-xs font-semibold text-[#FFC107] tracking-[3px] uppercase mb-3">
                Pour qui ?
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-white mb-4">
                À qui s&apos;adresse cette formation agricole au Sud-Bénin ?
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {targetProfiles.map((profile, idx) => (
                <ScrollReveal key={profile.title} delay={idx * 80}>
                  <div className="rounded-2xl border border-[#2E2E2E] bg-[#1A1A1A] p-7 flex gap-5 items-start">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: "rgba(255, 193, 7, 0.12)" }}
                    >
                      {profile.icon}
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-white mb-1.5">
                        {profile.title}
                      </h3>
                      <p className="text-sm text-[#8A8A8A] leading-relaxed">{profile.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. VALUE STACK + BONUSES */}
        <section id="programme" className="py-20 bg-[#0F0F0F] border-y border-[#2E2E2E]">
          <div className="max-w-[1000px] mx-auto px-6 md:px-16">
            <ScrollReveal className="text-center mb-12">
              <p className="text-xs font-semibold text-[#27C55B] tracking-[3px] uppercase mb-3">
                Contenu &amp; Livrables
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-white mb-4">
                Tout ce que vous obtenez avec votre place FARE
              </h2>
            </ScrollReveal>

            <div className="flex flex-col gap-4 mb-12">
              {includedItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#2E2E2E] bg-[#1A1A1A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#FFC107]">
                      {item.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-lg text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#8A8A8A] mt-1">{item.detail}</p>
                  </div>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1FA34A]/15 text-[#27C55B] shrink-0 self-start sm:self-center">
                    ✓ Inclus
                  </span>
                </div>
              ))}
            </div>

            <ScrollReveal className="text-center mb-8">
              <p className="text-xs font-semibold text-[#FFC107] tracking-[3px] uppercase mb-2">
                Bonus exclusifs cohorte
              </p>
              <h3 className="font-[family-name:var(--font-jakarta)] font-bold text-2xl text-white">
                Accélérateurs offerts aux participants inscrits
              </h3>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {bonuses.map((b) => (
                <div
                  key={b.tag}
                  className="rounded-2xl border border-[#FFC107]/30 bg-[#1A1A1A] p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#FFC107]">{b.tag}</span>
                    <span className="text-xs font-semibold text-[#27C55B]">{b.value}</span>
                  </div>
                  <h4 className="font-[family-name:var(--font-jakarta)] font-bold text-base text-white mb-2">
                    {b.title}
                  </h4>
                  <p className="text-xs text-[#8A8A8A] leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. ALUMNI / SOCIAL PROOF */}
        <section className="py-20">
          <div className="max-w-[1000px] mx-auto px-6 md:px-16">
            <ScrollReveal className="text-center mb-10">
              <p className="text-xs font-semibold text-[#FFC107] tracking-[3px] uppercase mb-3">
                Ils ont suivi le programme
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl text-white mb-3">
                Rejoignez les Alumni du Programme FARE
              </h2>
              <p className="text-sm text-[#8A8A8A] max-w-xl mx-auto">
                Des agropreneurs formés sur le terrain qui avancent au sein d&apos;une communauté solidaire.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              {alumniProof.map((alumnus) => (
                <div
                  key={alumnus.name}
                  className="rounded-2xl border border-[#2E2E2E] bg-[#1A1A1A] p-5 text-center"
                >
                  <div
                    className="w-11 h-11 rounded-full mx-auto mb-3 flex items-center justify-center font-[family-name:var(--font-jakarta)] font-bold text-sm"
                    style={{ background: "rgba(255, 193, 7, 0.15)", color: "#FFC107" }}
                  >
                    {alumnus.name.charAt(0)}
                  </div>
                  <p className="font-[family-name:var(--font-jakarta)] font-bold text-white text-sm">
                    {alumnus.name}
                  </p>
                  <p className="text-xs text-[#27C55B] font-semibold mt-0.5">{alumnus.role}</p>
                  <p className="text-[11px] text-[#8A8A8A] mt-1">{alumnus.tag}</p>
                </div>
              ))}
            </div>

            {/* WHO BUILT THIS */}
            <ScrollReveal>
              <div className="rounded-3xl border border-[#2E2E2E] bg-[#1A1A1A] p-8 md:p-12">
                <p className="text-xs font-semibold text-[#1FA34A] tracking-[3px] uppercase mb-3">
                  Qui est derrière FARE ?
                </p>
                <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-2xl md:text-3xl text-white mb-4">
                  Un programme conçu par AGRINNOV, hub d&apos;agriculture intelligente au Bénin
                </h2>
                <p className="text-[#CCCCCC] leading-relaxed mb-6">
                  Basé à Godomey Tankpè (Abomey-Calavi, Bénin · RCCM RB/ABC/21 A 32227), AGRINNOV réunit la technologie agronomique (DiARIS), l&apos;incubation pratique (FARE) et le conseil en agro-management (Advisory). Vous ne rejoignez pas une simple formation théorique, mais un écosystème complet dédié à la réussite des exploitations agricoles en Afrique de l&apos;Ouest.
                </p>
                <div className="flex flex-wrap gap-3 text-xs">
                  <Link
                    href="/diaris/"
                    className="px-4 py-2 rounded-full border border-[#1FA34A]/40 bg-[#1FA34A]/10 text-[#27C55B] font-semibold hover:bg-[#1FA34A]/20 transition-colors"
                  >
                    Découvrir DiARIS →
                  </Link>
                  <Link
                    href="/advisory/"
                    className="px-4 py-2 rounded-full border border-[#FF6A00]/40 bg-[#FF6A00]/10 text-[#FF8534] font-semibold hover:bg-[#FF6A00]/20 transition-colors"
                  >
                    Découvrir Advisory →
                  </Link>
                  <Link
                    href="/fare/"
                    className="px-4 py-2 rounded-full border border-[#2E2E2E] bg-[#242424] text-[#CCCCCC] font-semibold hover:text-white transition-colors"
                  >
                    Présentation institutionnelle FARE
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 8. OFFER BOX & REGISTRATION FORM */}
        <section id="inscription" className="py-20 bg-[#0F0F0F] border-t border-[#2E2E2E]">
          <div className="max-w-[820px] mx-auto px-6 md:px-12">
            <ScrollReveal>
              <div
                className="rounded-[32px] border p-8 md:p-12 text-center shadow-2xl"
                style={{
                  background: "linear-gradient(155deg, #1A1A1A 0%, rgba(255, 193, 7, 0.06) 100%)",
                  borderColor: "rgba(255, 193, 7, 0.45)",
                }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFC107]/15 text-[#FFC107] mb-4">
                  Pré-inscription · Cohorte Février 2027
                </span>
                <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-white mb-3">
                  Réservez votre place pour la cohorte Gingembre
                </h2>
                <p className="text-sm md:text-base text-[#8A8A8A] max-w-xl mx-auto mb-6">
                  4 sessions pratiques au choix selon votre disponibilité à Abomey-Calavi (IITA) entre février et mars 2027.
                </p>

                <div className="rounded-2xl border border-[#FFC107]/30 bg-[#111111] p-5 mb-8 max-w-lg mx-auto">
                  <p className="text-xs uppercase tracking-widest text-[#8A8A8A] mb-1">
                    Tarif complet du programme
                  </p>
                  <p className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl md:text-4xl text-[#FFC107]">
                    11 000 FCFA
                  </p>
                  <p className="text-xs md:text-sm text-[#CCCCCC] mt-2">
                    Payable en <strong className="text-white">3 tranches</strong> :{" "}
                    <span className="text-[#27C55B] font-semibold">3 000 F</span> /{" "}
                    <span className="text-[#27C55B] font-semibold">4 000 F</span> /{" "}
                    <span className="text-[#27C55B] font-semibold">4 000 F</span>
                  </p>
                </div>

                <FareOrderForm />

                <p className="text-xs text-[#666666] mt-6">
                  Réponse directe sous 24 h ouvrées · Aucun engagement avant confirmation de la cohorte.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="py-20">
          <div className="max-w-[860px] mx-auto px-6 md:px-12">
            <ScrollReveal className="text-center mb-12">
              <p className="text-xs font-semibold text-[#FFC107] tracking-[3px] uppercase mb-3">
                Questions fréquentes
              </p>
              <h2 className="font-[family-name:var(--font-jakarta)] font-extrabold text-3xl text-white">
                Tout savoir sur la formation gingembre à Abomey-Calavi (IITA)
              </h2>
            </ScrollReveal>

            <FareFaqAccordion />
          </div>
        </section>
      </main>

      {/* Minimal compliant footer */}
      <footer className="border-t border-[#2E2E2E] bg-[#0A0A0A] py-8 px-6 md:px-16">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8A8A]">
          <p>© {new Date().getFullYear()} Agrinnov. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <Link href="/fare/" className="hover:text-white transition-colors">
              Page FARE
            </Link>
            <Link href="/mentions-legales/" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-de-confidentialite/" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
