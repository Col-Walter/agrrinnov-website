import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#111111] text-white pt-28 pb-20 flex items-center justify-center px-6">
        <div className="max-w-lg text-center">
          <p className="text-xs font-[family-name:var(--font-jakarta)] font-semibold text-[#1FA34A] tracking-[4px] uppercase mb-4">
            Erreur 404
          </p>
          <h1 className="font-[family-name:var(--font-jakarta)] font-extrabold text-4xl sm:text-5xl text-white mb-4">
            Page introuvable
          </h1>
          <p className="text-[#8A8A8A] text-base leading-relaxed mb-8">
            La page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex px-7 py-3.5 rounded-full text-sm font-[family-name:var(--font-jakarta)] font-semibold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #1FA34A, #27C55B)" }}
            >
              Retour à l&apos;accueil
            </Link>
            <Link
              href="/diaris/"
              className="inline-flex px-6 py-3.5 rounded-full text-sm font-[family-name:var(--font-jakarta)] font-semibold text-[#CCCCCC] bg-[#1A1A1A] border border-[#2E2E2E] hover:border-[#1FA34A] transition-colors"
            >
              Découvrir DiARIS
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
