"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  SparkleIcon,
  UserIcon,
} from "./icons";

const navigation = [
  { label: "Tienda", href: "#tienda" },
  { label: "Café", href: "#cafe" },
  { label: "Postres", href: "#postres" },
  { label: "Temporada", href: "#temporada" },
  { label: "Nosotros", href: "#nosotros" },
];

const iconButton =
  "size-10 items-center justify-center rounded-full text-cocoa transition-colors hover:bg-cocoa/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia";

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    searchInput.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen && !menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setSearchOpen(false);
      setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, menuOpen]);

  return (
    <>
      {/* Barra de anuncios */}
      <div className="bg-cocoa text-cream">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-2.5 px-5 text-[11px] sm:h-10 sm:gap-3 sm:px-8 sm:text-xs lg:px-10">
          <SparkleIcon className="size-3 shrink-0 text-petal" />
          <p className="font-medium uppercase tracking-[0.18em]">
            Envío gratis desde $50
          </p>
          <span
            aria-hidden
            className="hidden size-1 rounded-full bg-cream/40 sm:block"
          />
          <p className="hidden uppercase tracking-[0.18em] text-cream/80 sm:block">
            Horneado fresco cada mañana
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-sand/60 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-5 sm:h-20 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="DeliDessert — ir al inicio"
            className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia"
          >
            <Image
              src="/logo-deli-dessert.png"
              alt="DeliDessert"
              width={997}
              height={240}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden flex-1 items-center justify-center gap-7 lg:flex xl:gap-9"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-sm py-2 text-[12px] font-medium uppercase tracking-[0.16em] text-cocoa/80 transition-colors hover:text-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia"
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-cocoa transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((open) => !open);
              }}
              aria-expanded={searchOpen}
              aria-controls="buscador"
              aria-label={searchOpen ? "Cerrar buscador" : "Buscar productos"}
              className={`inline-flex ${iconButton}`}
            >
              {searchOpen ? (
                <CloseIcon className="size-5" />
              ) : (
                <SearchIcon className="size-5" />
              )}
            </button>

            <Link
              href="#cuenta"
              aria-label="Mi cuenta"
              className={`${iconButton} hidden sm:inline-flex`}
            >
              <UserIcon className="size-5" />
            </Link>

            <Link
              href="#carrito"
              aria-label="Carrito, 2 artículos"
              className={`inline-flex relative ${iconButton}`}
            >
              <BagIcon className="size-5" />
              <span
                aria-hidden
                className="absolute right-1 top-1 flex size-[18px] items-center justify-center rounded-full bg-fuchsia text-[10px] font-bold leading-none text-white ring-2 ring-cream"
              >
                2
              </span>
            </Link>

            <Link
              href="#pedir"
              className="ml-2 hidden h-10 items-center rounded-full border border-cocoa/60 px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-cocoa transition-colors hover:border-cocoa hover:bg-cocoa hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia lg:inline-flex"
            >
              Pedir ahora
            </Link>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((open) => !open);
              }}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className={`inline-flex lg:hidden ${iconButton}`}
            >
              {menuOpen ? (
                <CloseIcon className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* Buscador desplegable */}
        {searchOpen && (
          <div id="buscador" className="border-t border-sand/60 bg-cream">
            <form
              role="search"
              onSubmit={(event) => event.preventDefault()}
              className="mx-auto flex w-full max-w-2xl items-center gap-2 px-5 py-3 sm:px-8 lg:px-10"
            >
              <div className="relative flex-1">
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-sand" />
                <label htmlFor="buscador-input" className="sr-only">
                  Buscar en la tienda
                </label>
                <input
                  ref={searchInput}
                  id="buscador-input"
                  name="q"
                  type="search"
                  placeholder="Busca pasteles, café, galletas…"
                  className="h-11 w-full rounded-full border border-sand bg-white pl-11 pr-4 text-sm text-cocoa placeholder:text-cocoa/50 focus:border-fuchsia focus:outline-none focus:ring-2 focus:ring-fuchsia/25"
                />
              </div>
              <button
                type="submit"
                aria-label="Buscar"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cocoa text-cream transition-colors hover:bg-cocoa/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia"
              >
                <ArrowRightIcon className="size-4" />
              </button>
            </form>
          </div>
        )}

        {/* Menú móvil */}
        {menuOpen && (
          <div
            id="menu-movil"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-sand/60 bg-cream motion-safe:animate-[menu-in_180ms_ease-out] lg:hidden"
          >
            <div className="px-5 pb-8 pt-5 sm:px-8">
              <form
                role="search"
                onSubmit={(event) => event.preventDefault()}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-sand" />
                  <label htmlFor="menu-buscador" className="sr-only">
                    Buscar en la tienda
                  </label>
                  <input
                    id="menu-buscador"
                    name="q"
                    type="search"
                    placeholder="¿Qué se te antoja hoy?"
                    className="h-11 w-full rounded-full border border-sand bg-white pl-11 pr-4 text-sm text-cocoa placeholder:text-cocoa/50 focus:border-fuchsia focus:outline-none focus:ring-2 focus:ring-fuchsia/25"
                  />
                </div>
                <button
                  type="submit"
                  aria-label="Buscar"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cocoa text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia"
                >
                  <ArrowRightIcon className="size-4" />
                </button>
              </form>

              <nav
                aria-label="Navegación móvil"
                className="mt-6 divide-y divide-sand/50 border-y border-sand/50"
              >
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-xl text-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia"
                  >
                    {item.label}
                    <ArrowRightIcon className="size-4 text-sand" />
                  </Link>
                ))}
              </nav>

              <Link
                href="#pedir"
                onClick={() => setMenuOpen(false)}
                className="mt-6 flex h-12 w-full items-center justify-center rounded-full border border-cocoa text-sm font-semibold uppercase tracking-[0.14em] text-cocoa transition-colors hover:bg-cocoa hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia"
              >
                Pedir ahora
              </Link>

              <p className="mt-5 flex items-center justify-center gap-2 text-xs text-cocoa/70">
                <span className="size-1.5 rounded-full bg-petal" aria-hidden />
                Abierto hoy de 9:00 a 20:00
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
