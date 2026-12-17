import Image from "next/image";
import Link from "next/link";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
} from "./icons";
const shopLinks = [
  { label: "Pasteles", href: "#pasteles" },
  { label: "Cupcakes", href: "#cupcakes" },
  { label: "Galletas", href: "#galletas" },
  { label: "Panadería", href: "#panaderia" },
  { label: "Café", href: "#cafe" },
];

const helpLinks = [
  { label: "Preguntas frecuentes", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

const socials = [
  { label: "Instagram", href: "#instagram", Icon: InstagramIcon },
  { label: "Facebook", href: "#facebook", Icon: FacebookIcon },
  { label: "TikTok", href: "#tiktok", Icon: TikTokIcon },
];

const contact = [
  {
    Icon: MapPinIcon,
    title: "Visítanos",
    detail: "Calle 45 #12-30, Local 2",
  },
  {
    Icon: ClockIcon,
    title: "Horario",
    detail: "Lun a Sáb · 9:00 a 20:00",
  },
  {
    Icon: PhoneIcon,
    title: "Llámanos",
    detail: "300 123 4567",
  },
  {
    Icon: MailIcon,
    title: "Escríbenos",
    detail: "hola@delidessert.com",
  },
];

const footerLink =
  "text-sm text-cream/80 transition-colors hover:text-cream focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream";

export function Footer() {
  return (
    <footer className="bg-cocoa text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Marca */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="DeliDessert — ir al inicio"
              className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              <Image
                src="/logo-deli-dessert-light.png"
                alt="DeliDessert"
                width={997}
                height={240}
                className="h-11 w-auto sm:h-12"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/80">
              Repostería artesanal y café de especialidad, horneado cada mañana
              en nuestro obrador.
            </p>

            <ul className="mt-7 flex items-center gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-cream/25 text-cream/90 transition-colors hover:border-cream hover:bg-cream hover:text-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                  >
                    <Icon className="size-[18px]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Enlaces */}
          <nav
            aria-label="Enlaces de la tienda"
            className="grid grid-cols-2 gap-8 sm:gap-10 lg:col-span-5 lg:col-start-8"
          >
            <div>
              <h2 className="font-display text-lg text-cream">Tienda</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {shopLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-lg text-cream">Ayuda</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {helpLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Datos de contacto */}
        <div className="grid gap-6 border-t border-cream/15 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {contact.map(({ Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-cream/20 text-sand">
                <Icon className="size-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/60">
                  {title}
                </p>
                <p className="mt-1 text-sm text-cream">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/15 py-6 text-xs text-cream/70 sm:flex-row">
          <p>© 2026 DeliDessert. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces legales" className="flex items-center gap-5">
            <Link
              href="#privacidad"
              className="transition-colors hover:text-cream focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              Privacidad
            </Link>
            <Link
              href="#terminos"
              className="transition-colors hover:text-cream focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              Términos
            </Link>
            <Link
              href="#cookies"
              className="transition-colors hover:text-cream focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              Cookies
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
