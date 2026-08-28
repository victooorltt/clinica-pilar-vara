import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface HeroCta {
  label: string;
  href: string;
}

export interface HeroProps {
  title: string | React.ReactNode;
  description: string;
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
  imageSrc: string;
  imageAlt: string;
  priority?: boolean;
}

export default function Hero({
  title,
  description,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
  priority = true,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-gray-100">
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
        {/* Visual Right / Background Image Container */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-7/12 pointer-events-none">
          <div className="relative w-full h-full">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />

            {/* Desktop horizontal fade gradient mask: text on left, image reveals on right */}
            <div className="absolute inset-0 bg-gradient-to-r from-white from-0% via-white/60 via-35% to-transparent to-75% hidden lg:block" />

            {/* Desktop vertical edge gradient mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-white/20 hidden lg:block" />

            {/* Mobile vertical gradient mask for high-contrast typography readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/60 to-transparent lg:hidden" />
          </div>
        </div>

        {/* Content Left: Crisp Apple-style typography & CTAs */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 w-full">
          <div className="max-w-xl lg:max-w-2xl">

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#0a0a0a] leading-[1.12] text-balance">
              {title}
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal max-w-xl">
              {description}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href={primaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-[#0a0a0a] text-white hover:bg-neutral-800 transition-all duration-150 shadow-xs active:scale-[0.99]"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-white text-[#0a0a0a] hover:bg-neutral-50 border border-gray-200 transition-all duration-150 active:scale-[0.99]"
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
