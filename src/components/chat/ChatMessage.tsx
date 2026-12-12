import ReactMarkdown, { type Components } from "react-markdown";

type ChatMessageProps = {
  role: "user" | "assistant" | "system";
  text: string;
  /** True when the reply was cut off by the token limit. */
  shortened?: boolean;
};

/**
 * How assistant Markdown is turned into page elements. Tailwind resets
 * list and link styles, so they are styled here. Links to other sites
 * open in a new tab; in-page links (like "#projects") scroll this page.
 */
const markdownComponents: Components = {
  p: ({ children }) => <p className="leading-relaxed">{children}</p>,
  ul: ({ children }) => (
    <ul className="list-disc space-y-1 pl-5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-1 pl-5">{children}</ol>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm dark:bg-zinc-800">
      {children}
    </code>
  ),
  a: ({ href, children }) => {
    const external = !href?.startsWith("#");
    return (
      <a
        href={href}
        className="font-medium text-accent underline underline-offset-2"
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  },
};

/**
 * One chat bubble. Visitor messages are shown as plain text; assistant
 * messages are rendered as Markdown.
 *
 * Safety: raw HTML in the Markdown is never rendered (react-markdown's
 * default), and images are dropped, so a reply can't load outside content.
 */
export function ChatMessage({ role, text, shortened }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={
          isUser
            ? "max-w-[85%] rounded-2xl bg-accent px-4 py-2 text-white dark:text-zinc-950"
            : "max-w-[85%] rounded-2xl border border-zinc-200 px-4 py-2 text-zinc-800 dark:border-zinc-800 dark:text-zinc-200"
        }
      >
        {/* Tells screen readers who is speaking; invisible on screen. */}
        <span className="sr-only">{isUser ? "You said:" : "Assistant:"}</span>
        {/*
          dir="auto" lets the browser pick the text direction from the text
          itself, so Hebrew replies display right-to-left. It sits on this
          inner element, after the English label, so the label can't affect it.
        */}
        <div dir="auto" className="space-y-2">
          {isUser ? (
            <p className="whitespace-pre-wrap">{text}</p>
          ) : (
            <ReactMarkdown
              components={markdownComponents}
              disallowedElements={["img"]}
              unwrapDisallowed
            >
              {text}
            </ReactMarkdown>
          )}
        </div>
        {/* Clearly separate from the reply itself: smaller, grey, own line. */}
        {shortened && (
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            - Answer shortened.
          </p>
        )}
      </div>
    </div>
  );
}
