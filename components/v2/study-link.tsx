"use client";

import Link from "next/link";

export const RETURN_KEY = "v2:return";

export function StudyLink({
  slug,
  className,
  children,
  linkId,
  ...rest
}: {
  slug: string;
  className?: string;
  children: React.ReactNode;
  linkId?: string;
  "aria-label"?: string;
  "data-cursor"?: string;
}) {
  return (
    <Link
      href={`/work/${slug}`}
      className={className}
      data-study-link={linkId}
      onClick={() => {
        try {
          sessionStorage.setItem(RETURN_KEY, linkId ?? slug);
        } catch {}
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
