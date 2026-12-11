type ProtectedPageHeaderProps = {
  title: string;
  description: string;
};

export function ProtectedPageHeader({
  title,
  description,
}: ProtectedPageHeaderProps) {
  return (
    <header className="border-b border-industrial-200 pb-8 dark:border-white/10">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-viruta-600">
        TXIRBIL Planta 4.0
      </p>
      <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl leading-7 text-industrial-700 dark:text-industrial-200">
        {description}
      </p>
    </header>
  );
}
