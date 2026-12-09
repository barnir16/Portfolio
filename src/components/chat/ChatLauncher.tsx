"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { chatAssistantName } from "@/content/chat";

/**
 * Floating "Ask about Bar" button that opens the chat.
 *
 * The panel is only created on the first open (so visitors who never chat
 * load nothing extra), then kept while closed, so the conversation
 * survives closing and reopening. Full-screen on phones, a panel on desktop.
 *
 * On desktop the panel is 32rem tall, but never taller than the window
 * minus 8rem (room for the button below and a margin above). Without that
 * cap, zooming in or a short window pushed the header off-screen.
 */
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const openChat = useCallback(() => {
    setStarted(true);
    setOpen(true);
  }, []);

  // Closing returns keyboard focus to the button, so keyboard users
  // don't lose their place on the page.
  const closeChat = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  // Escape closes the chat.
  useEffect(() => {
    if (!open) {
      return;
    }
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        closeChat();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, closeChat]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={open ? closeChat : openChat}
        aria-expanded={open}
        aria-controls="chat-window"
        className="fixed right-6 bottom-6 z-20 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-zinc-950"
      >
        Ask about Bar
      </button>

      {started && (
        <div
          id="chat-window"
          role="dialog"
          aria-label={chatAssistantName}
          hidden={!open}
          className="fixed inset-0 z-30 overflow-hidden bg-background sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(32rem,calc(100dvh-8rem))] sm:w-96 sm:rounded-2xl sm:border sm:border-zinc-200 sm:shadow-xl dark:sm:border-zinc-800"
        >
          <ChatPanel onClose={closeChat} isOpen={open} />
        </div>
      )}
    </>
  );
}
