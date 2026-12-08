type TagProps = {
  /** The label text, e.g. "React". */
  children: string;
};

/** Small rounded label for a technology or skill, e.g. "FastAPI". */
export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-300 px-3 py-1 text-sm font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
      {children}
    </span>
  );
}
