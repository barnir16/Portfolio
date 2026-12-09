type FooterProps = {
  name: string;
  /** Passed in rather than read here, so tests don't depend on today's date. */
  year: number;
};

/** Page footer with a copyright line. */
export function Footer({ name, year }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <p className="mx-auto max-w-3xl px-6 py-8 text-sm text-zinc-500 dark:text-zinc-400">
        © {year} {name}
      </p>
    </footer>
  );
}
