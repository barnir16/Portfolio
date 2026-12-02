/**
 * Home page - temporary "coming soon" landing.
 *
 * Kept on purpose to a single centered greeting until the real
 * portfolio sections (about, projects, contact) are ready.
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center font-sans">
      <h1 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        Hi! It&apos;s Bar Muller Nir, and my portfolio is still hatching. Stay
        tuned!
      </h1>
    </main>
  );
}
