"use client";

import { useState, FormEvent } from "react";

interface FaqItem {
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    q: "Faut-il déjà avoir une ferme ou une formation agricole pour rejoindre FARE ?",
    a: "Non. Le programme est conçu aussi bien pour les porteurs de projets débutants que pour les producteurs qui souhaitent structurer et rentabiliser une exploitation existante. L'immersion démarre par les fondamentaux terrain.",
  },
  {
    q: "Où se déroulent les sessions pratiques et est-ce accessible depuis Cotonou ?",
    a: "Les 4 sessions d'immersion pratique se tiennent à Abomey-Calavi (site IITA), facilement accessible depuis Cotonou, Allada, Ouidah, Sèmè-Podji et Porto-Novo. Elles ont lieu entre février et mars 2027, au choix selon votre disponibilité.",
  },
  {
    q: "Quelle filière agricole est couverte pour cette cohorte ?",
    a: "La cohorte de Février 2027 est dédiée à la culture de gingembre : de la préparation du sol et des semences jusqu'aux itinéraires culturaux, à la gestion des coûts et à la rentabilité.",
  },
  {
    q: "Que reçoit-on concrètement à la fin de l'incubation ?",
    a: "Vous repartez avec des fiches techniques opérationnelles pour la culture de gingembre, des itinéraires culturaux précis, des outils de gestion financière pour sécuriser votre investissement, ainsi que l'accès au réseau Alumni et à l'écosystème Agrinnov.",
  },
  {
    q: "Quel est le tarif et comment payer ?",
    a: "Le tarif complet du programme (4 sessions au choix selon votre disponibilité entre février et mars 2027 à Abomey-Calavi, IITA) est de 11 000 FCFA, payable en 3 tranches : 3 000 F à l'inscription, puis 4 000 F et 4 000 F. Remplissez le formulaire ci-dessus pour réserver votre place.",
  },
];

export function FareFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl border transition-colors duration-200 overflow-hidden"
            style={{
              background: isOpen ? "#1E1E1E" : "#1A1A1A",
              borderColor: isOpen ? "rgba(255, 193, 7, 0.45)" : "#2E2E2E",
            }}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="font-[family-name:var(--font-jakarta)] font-semibold text-base text-white">
                {item.q}
              </span>
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-transform duration-200"
                style={{
                  background: isOpen ? "rgba(255, 193, 7, 0.16)" : "#242424",
                  color: isOpen ? "#FFC107" : "#8A8A8A",
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-[#CCCCCC] leading-relaxed border-t border-[#2E2E2E]/70 pt-4">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const PROFILES = [
  "Porteur de projet agricole",
  "Jeune agropreneur",
  "Producteur / Exploitant",
  "Investisseur / Reconversion",
];

export function FareOrderForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState(PROFILES[0]);
  const [project, setProject] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildMessage = () =>
    [
      `Bonjour Agrinnov, je souhaite réserver ma place pour la cohorte de Février 2027 du Programme FARE (Culture de gingembre · Abomey-Calavi IITA · 11 000 FCFA en 3 tranches).`,
      `• Nom : ${name}`,
      `• Téléphone / WhatsApp : ${phone}`,
      email ? `• Email : ${email}` : null,
      `• Profil : ${profile}`,
      project ? `• Projet : ${project}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/22940793731?text=${encodeURIComponent(buildMessage())}`;
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmailFallback = () => {
    const subject = `Candidature Programme FARE — ${name || "Nouveau participant"}`;
    window.location.href = `mailto:contact@agrinnov.tech?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const inputClass =
    "w-full rounded-xl bg-[#111111] border border-[#2E2E2E] px-4 py-3 text-sm text-white placeholder-[#666666] focus:outline-none focus:border-[#FFC107] transition-colors";

  return (
    <form onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#CCCCCC] mb-1.5">
            Nom complet *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex. Kouassi Mensah"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#CCCCCC] mb-1.5">
            Téléphone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+229 01 XX XX XX XX"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#CCCCCC] mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#CCCCCC] mb-1.5">
            Votre profil
          </label>
          <select
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            className={inputClass}
          >
            {PROFILES.map((p) => (
              <option key={p} value={p} className="bg-[#111111] text-white">
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#CCCCCC] mb-1.5">
          Votre projet ou surface envisagée (optionnel)
        </label>
        <textarea
          rows={3}
          value={project}
          onChange={(e) => setProject(e.target.value)}
          placeholder="Ex. Projet de culture de gingembre sur 0,5 ha, démarrage prévu après la formation..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="w-full mt-2 py-4 px-6 rounded-full text-sm font-[family-name:var(--font-jakarta)] font-bold transition-all duration-200 hover:scale-[1.02] cursor-pointer shadow-lg"
        style={{
          background: "linear-gradient(135deg, #FFC107, #FFD54F)",
          color: "#111111",
          boxShadow: "0 8px 30px rgba(255, 193, 7, 0.25)",
        }}
      >
        Réserver ma place via WhatsApp →
      </button>

      <button
        type="button"
        onClick={handleEmailFallback}
        className="w-full py-3 px-6 rounded-full text-xs font-[family-name:var(--font-jakarta)] font-semibold text-[#CCCCCC] bg-[#242424] hover:bg-[#2E2E2E] border border-[#2E2E2E] transition-colors cursor-pointer"
      >
        Ou envoyer ma demande par Email (contact@agrinnov.tech)
      </button>

      {submitted && (
        <p className="text-xs text-[#27C55B] text-center mt-1">
          ✓ Votre message est prêt dans WhatsApp. Si la fenêtre ne s&apos;est pas ouverte, utilisez le bouton Email ci-dessus.
        </p>
      )}
    </form>
  );
}
