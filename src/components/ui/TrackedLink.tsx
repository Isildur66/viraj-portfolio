"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { track, type EventName } from "@/lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: EventName;
  params?: Record<string, string>;
  children: ReactNode;
};

/** An <a> that fires a GA event on click. External links open in a new tab. */
export function TrackedLink({ event, params = {}, children, onClick, ...rest }: Props) {
  const external = rest.href?.startsWith("http") || rest.href?.endsWith(".pdf");
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
      onClick={(e) => {
        track(event, params);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
