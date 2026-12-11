"use client";
import type { ReactNode } from "react";

/** Any button on the site that should open the chat: it only fires the event the widget listens for. */
export default function OpenChatButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("paertner:open-chat"))}>
      {children}
    </button>
  );
}

export { OpenChatButton };
