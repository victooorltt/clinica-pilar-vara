"use client";

import { useEffect, useState } from "react";

interface SpecialtyItem {
  id: string;
  name: string;
  shortName: string;
}

const specialties: SpecialtyItem[] = [
  { id: "implantes", name: "Implantes Dentales", shortName: "Implantes" },
  { id: "ortodoncia", name: "Ortodoncia Invisible", shortName: "Ortodoncia" },
  { id: "estetica", name: "Estética & DSD", shortName: "Estética" },
  { id: "conservadora", name: "Endodoncia & Conservadora", shortName: "Conservadora" },
  { id: "rehabilitacion", name: "Rehabilitación & ATM", shortName: "Rehabilitación" },
  { id: "periodoncia", name: "Periodoncia Dental", shortName: "Periodoncia" },
];

export default function SpecialtyNav() {
  const [activeId, setActiveId] = useState<string>("implantes");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = specialties.length - 1; i >= 0; i--) {
        const el = document.getElementById(specialties[i].id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveId(specialties[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const yOffset = -120; // Offset for sticky navbar & anchor bar
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <div className="sticky top-20 z-40 w-full bg-white/90 backdrop-blur-md border-y border-[#e5e7eb] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3 flex items-center justify-between gap-4">
          <span className="hidden lg:inline-block text-xs font-semibold uppercase tracking-wider text-neutral-400 whitespace-nowrap">
            Explorar Especialidad:
          </span>

          <nav
            aria-label="Navegación de especialidades clínicas"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 w-full lg:w-auto"
          >
            {specialties.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#0a0a0a] text-white shadow-sm ring-1 ring-[#0a0a0a]"
                      : "bg-white text-neutral-600 hover:text-[#0a0a0a] hover:bg-neutral-100/70 border border-[#e5e7eb]"
                  }`}
                >
                  <span className="md:hidden">{item.shortName}</span>
                  <span className="hidden md:inline">{item.name}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
