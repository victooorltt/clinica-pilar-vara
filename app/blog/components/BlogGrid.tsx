"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "../blog-data";
import { Clock, ArrowRight, Search, Calendar, User } from "lucide-react";

interface BlogGridProps {
  initialPosts: BlogPost[];
  categories: Array<BlogPost["category"] | "Todos">;
}

export default function BlogGrid({ initialPosts, categories }: BlogGridProps) {
  const [activeCategory, setActiveCategory] = useState<
    BlogPost["category"] | "Todos"
  >("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "Todos" || post.category === activeCategory;

      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [initialPosts, activeCategory, searchQuery]);

  return (
    <div className="space-y-12">
      {/* Category filters & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-100">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((category) => {
            const count =
              category === "Todos"
                ? initialPosts.length
                : initialPosts.filter((p) => p.category === category).length;

            const isSelected = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#0a0a0a] text-white shadow-xs"
                    : "bg-neutral-50 text-neutral-600 hover:text-[#0a0a0a] hover:bg-neutral-100 border border-gray-200/80"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-2xs px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? "bg-neutral-800 text-neutral-200"
                      : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Minimal Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por tema o síntoma..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-full border border-gray-200 bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 && (
        <div className="text-center py-16 px-4 bg-neutral-50 rounded-2xl border border-gray-100">
          <p className="text-base text-neutral-700 font-medium">
            No se encontraron artículos en esta categoría o búsqueda.
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Prueba a seleccionar &quot;Todos&quot; o buscar un término diferente.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("Todos");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex items-center px-4 py-2 text-xs font-medium rounded-full bg-[#0a0a0a] text-white hover:bg-neutral-800 transition-colors"
          >
            Ver todos los artículos
          </button>
        </div>
      )}

      {/* Articles Grid */}
      {filteredPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <article
              key={post.slug}
              className={`group flex flex-col bg-white rounded-2xl border border-gray-200/80 overflow-hidden hover:border-neutral-400 transition-all duration-200 shadow-2xs hover:shadow-sm ${
                idx === 0 && activeCategory === "Todos" && searchQuery === ""
                  ? "md:col-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              {/* Card Thumbnail */}
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-16/10 overflow-hidden bg-neutral-100 block"
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/95 text-neutral-900 backdrop-blur-xs shadow-xs">
                    {post.category}
                  </span>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-neutral-500 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{post.publishDate}</span>
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{post.readingTime}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0a0a0a] group-hover:text-neutral-700 transition-colors line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-neutral-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer of Card: Author + Action Link */}
                <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-200 shrink-0">
                      <Image
                        src={post.author.image}
                        alt={post.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-900 leading-none">
                        {post.author.name}
                      </p>
                      <p className="text-2xs text-neutral-500 mt-0.5">
                        Directora Médica
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0a0a0a] group-hover:translate-x-0.5 transition-transform"
                    aria-label={`Leer artículo completo: ${post.title}`}
                  >
                    <span>Leer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
