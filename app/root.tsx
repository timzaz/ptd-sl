import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { LinksFunction } from "react-router";

import appStylesHref from "./app.css?url";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: appStylesHref },
];

export default function App() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Perfect Touch Decor",
    "description": "Premier furniture and interior design provider in Sierra Leone",
    "image": "https://perfecttouchdecor.sl/logo.png",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Freetown",
      "addressCountry": "SL"
    },
    "telephone": "+232-XX-XXX-XXXX",
    "email": "info@perfecttouchdecor.sl",
    "priceRange": "$$",
    "openingHours": "Mo-Sa 08:00-18:00"
  };

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
