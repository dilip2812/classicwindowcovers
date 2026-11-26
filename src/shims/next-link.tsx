import React from "react";
import { Link as RouterLink, LinkProps as RouterLinkProps } from "react-router-dom";

export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string | { pathname?: string; query?: Record<string, string | number> };
  children?: React.ReactNode;
  scroll?: boolean;
}

export default function Link({ href, children, ...props }: LinkProps) {
  let targetUrl = "";
  if (typeof href === "string") {
    targetUrl = href;
  } else if (href && href.pathname) {
    targetUrl = href.pathname;
    if (href.query) {
      const search = new URLSearchParams(
        Object.entries(href.query).map(([k, v]) => [k, String(v)])
      ).toString();
      if (search) targetUrl += `?${search}`;
    }
  }

  // If external link, anchor link, tel:, mailto:, or downloadable file, use standard <a>
  const isExternal =
    targetUrl.startsWith("http://") ||
    targetUrl.startsWith("https://") ||
    targetUrl.startsWith("#") ||
    targetUrl.startsWith("tel:") ||
    targetUrl.startsWith("mailto:") ||
    targetUrl.endsWith(".pdf");

  if (isExternal) {
    return (
      <a href={targetUrl} {...props}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink to={targetUrl} {...(props as Omit<RouterLinkProps, "to">)}>
      {children}
    </RouterLink>
  );
}
