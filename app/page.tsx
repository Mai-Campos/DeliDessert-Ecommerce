export default function Home() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 py-24 text-center sm:px-8 lg:px-10 lg:py-32">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cocoa/60">
        Próximamente
      </p>
      <h1 className="mt-4 max-w-xl font-display text-3xl leading-tight text-cocoa sm:text-4xl">
        El contenido de la tienda llega en la siguiente sección
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa/75">
        Por ahora puedes revisar el header y el footer con la nueva paleta de
        DeliDessert.
      </p>
    </section>
  );
}
