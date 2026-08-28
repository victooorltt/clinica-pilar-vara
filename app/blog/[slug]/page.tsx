import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ShareButtons from "./components/ShareButtons";
import {
  BLOG_POSTS,
  getPostBySlug,
  getRelatedPosts,
} from "../blog-data";
import {
  ChevronRight,
  Clock,
  Calendar,
  Sparkles,
  AlertTriangle,
  BookmarkCheck,
  ArrowRight,
  Award,
  CheckCircle2,
  Phone,
} from "lucide-react";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artículo no encontrado | Clínica Pilar Vara",
      description: "El artículo solicitado no existe o ha sido trasladado.",
    };
  }

  return {
    title: `${post.title} | Dra. Pilar Vara`,
    description: post.metaDescription,
    alternates: {
      canonical: `https://pilarvara.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.isoDate,
      authors: [post.author.name],
      url: `https://pilarvara.com/blog/${post.slug}`,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 675,
          alt: post.coverAlt,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 2);

  return (
    <div className="w-full">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-gray-100 bg-neutral-50/50 py-3 text-xs text-neutral-500"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center gap-1.5 flex-wrap">
            <li>
              <Link
                href="/"
                className="text-neutral-500 hover:text-[#0a0a0a] transition-colors"
              >
                Inicio
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
            </li>
            <li>
              <Link
                href="/blog"
                className="text-neutral-500 hover:text-[#0a0a0a] transition-colors"
              >
                Blog
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3 h-3 text-neutral-400" />
            </li>
            <li className="text-neutral-900 font-medium truncate max-w-xs sm:max-w-md">
              {post.title}
            </li>
          </ol>
        </div>
      </nav>

      {/* Article Header */}
      <header className="pt-12 sm:pt-16 pb-8 sm:pb-12 border-b border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pill */}
          <div className="mb-4">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide bg-neutral-100 text-neutral-900 border border-gray-200/80">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a] leading-[1.18] text-balance">
            {post.title}
          </h1>

          {/* Subtitle / Excerpt */}
          <p className="mt-5 text-base sm:text-xl text-neutral-600 leading-relaxed font-normal">
            {post.subtitle}
          </p>

          {/* Meta row: Date, Reading Time & Author */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Author Info */}
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gray-200 shrink-0 shadow-2xs">
                <Image
                  src={post.author.image}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0a0a0a]">
                  {post.author.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {post.author.credentials}
                </p>
              </div>
            </div>

            {/* Publication Date & Reading time */}
            <div className="flex items-center gap-3 text-xs text-neutral-500 sm:self-center">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                <span>{post.publishDate}</span>
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-neutral-400" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Cover Image */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-8">
        <div className="relative aspect-16/9 rounded-2xl overflow-hidden border border-gray-200/80 shadow-xs bg-neutral-100">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-center"
          />
        </div>
        <p className="mt-2 text-center text-xs text-neutral-400 italic">
          {post.coverAlt}
        </p>
      </section>

      {/* Article Body with Editorial Typography */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-12 text-neutral-800">
          {post.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0a0a] pt-4">
                {section.heading}
              </h2>

              {section.subheading && (
                <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider">
                  {section.subheading}
                </p>
              )}

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="my-6 space-y-3.5 pl-1">
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] mt-1 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.callout && (
                <div
                  className={`my-8 p-6 sm:p-7 rounded-2xl border transition-all ${
                    section.callout.type === "warning"
                      ? "bg-amber-50/70 border-amber-200/90 text-amber-950"
                      : section.callout.type === "clinical"
                      ? "bg-neutral-50 border-neutral-200/90 text-neutral-900"
                      : "bg-white border-neutral-900 shadow-2xs text-neutral-900"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    {section.callout.type === "warning" ? (
                      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                    ) : section.callout.type === "clinical" ? (
                      <Sparkles className="w-5 h-5 text-[#0a0a0a] shrink-0" />
                    ) : (
                      <BookmarkCheck className="w-5 h-5 text-[#0a0a0a] shrink-0" />
                    )}
                    <h3 className="text-sm sm:text-base font-semibold tracking-tight">
                      {section.callout.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed opacity-90">
                    {section.callout.text}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Tags Cloud */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider mr-1">
              Temas:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-100 text-neutral-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Share Buttons */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <ShareButtons title={post.title} slug={post.slug} />
        </div>

        {/* Author Box */}
        <div className="mt-12 p-6 sm:p-8 bg-neutral-50 rounded-2xl border border-gray-200/80">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white shadow-xs shrink-0">
              <Image
                src={post.author.image}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <h4 className="text-base sm:text-lg font-semibold text-[#0a0a0a]">
                  {post.author.name}
                </h4>
                <span className="inline-flex items-center gap-1 text-2xs px-2 py-0.5 rounded-full bg-neutral-200 text-neutral-800 font-medium">
                  <Award className="w-3 h-3" />
                  <span>Colegiada</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-neutral-700">
                {post.author.role}
              </p>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {post.author.credentials}. {post.author.colegiado}. Ejercicio profesional continuado en Oviedo con enfoque en odontología conservadora, implantes y bioética médica.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-neutral-50/70 border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0a0a0a]">
                  Artículos relacionados
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Continúa explorando la divulgación clínica de la Dra. Pilar Vara
                </p>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a0a0a] hover:underline"
              >
                <span>Ver todos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="group bg-white rounded-2xl border border-gray-200/80 overflow-hidden hover:border-neutral-400 transition-all shadow-2xs hover:shadow-sm flex flex-col"
                >
                  <div className="relative aspect-16/10 bg-neutral-100 overflow-hidden">
                    <Image
                      src={rPost.coverImage}
                      alt={rPost.coverAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-2xs font-medium bg-white/95 text-neutral-900 backdrop-blur-xs">
                      {rPost.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-2xs text-neutral-500 mb-2">
                        <span>{rPost.publishDate}</span>
                        <span>·</span>
                        <span>{rPost.readingTime}</span>
                      </div>
                      <h4 className="text-base font-semibold text-[#0a0a0a] group-hover:text-neutral-700 transition-colors line-clamp-2 leading-snug">
                        {rPost.title}
                      </h4>
                      <p className="mt-2 text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                        {rPost.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#0a0a0a]">
                      <span>Leer artículo</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA: ¿Tienes dudas sobre tu caso? Solicita cita en Oviedo */}
      <section className="bg-white py-16 sm:py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-100 text-[#0a0a0a] flex items-center justify-center mx-auto mb-5">
            <Phone className="w-6 h-6 stroke-[1.75]" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0a0a]">
            ¿Tienes dudas sobre tu caso? Solicita cita en Oviedo
          </h3>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-xl mx-auto leading-relaxed">
            Consúltanos cualquier inquietud clínica sin compromiso. Estamos en Avenida de Colón 16, 3º, en el centro de Oviedo.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-[#0a0a0a] text-white hover:bg-neutral-800 transition-all shadow-xs"
            >
              <span>Pedir Cita Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:985272813"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 border border-gray-200 transition-colors"
            >
              <Phone className="w-4 h-4 text-neutral-600" />
              <span>Llamar: 985 27 28 13</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
