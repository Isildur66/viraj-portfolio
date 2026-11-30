"use client";

import { useEffect, useState } from "react";

/** Cross-fades through role words. Static (first word) under reduced motion. */
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % roles.length), 2600);
    return () => window.clearInterval(id);
  }, [roles.length]);
  return (
    <span className="relative inline-block">
      <span className="sr-only">{roles.join(", ")}</span>
      <span key={i} aria-hidden="true" className="role-in inline-block">
        {roles[i]}
      </span>
    </span>
  );
}
