const partners = [
  { name: "AWS", primary: true },
  { name: "Microsoft Azure", primary: false },
  { name: "Google Cloud", primary: false },
];

export function Partners() {
  return (
    <section className="pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground">
          Construimos sobre infraestructura cloud de clase mundial
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {partners.map((partner) => (
            <li
              key={partner.name}
              className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-foreground"
            >
              {partner.name}
              {partner.primary && (
                <span className="rounded-full border border-primary/40 bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">
                  Partner principal
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
