import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Diretriz Confrontramento Relatório-XML" },
      { name: "description", content: "Plataforma de confrontamento da Diretriz Contabilidade dos relatórios em Excel com o XML" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Diretriz Confrontramento Relatório-XML" },
      { property: "og:description", content: "Plataforma de confrontamento da Diretriz Contabilidade dos relatórios em Excel com o XML" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Diretriz Confrontramento Relatório-XML" },
      { name: "twitter:description", content: "Plataforma de confrontamento da Diretriz Contabilidade dos relatórios em Excel com o XML" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b2657d51-ba2d-4aa0-b130-024f52661e86/id-preview-541ba79c--0d785596-a698-4937-8696-9fa97b33b55c.lovable.app-1776456276555.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b2657d51-ba2d-4aa0-b130-024f52661e86/id-preview-541ba79c--0d785596-a698-4937-8696-9fa97b33b55c.lovable.app-1776456276555.png" },
    ],
    scripts: [
      {
        children: '(function(){try{if(localStorage.getItem("diretriz-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})();',
      },
      {
        children: '(function(k,u){var v=localStorage.getItem("_hv")||Math.random().toString(36).slice(2);localStorage.setItem("_hv",v);var s=sessionStorage.getItem("_hs")||Math.random().toString(36).slice(2);sessionStorage.setItem("_hs",s);function t(){var d=JSON.stringify({k:k,p:location.pathname,r:document.referrer,v:v,s:s});navigator.sendBeacon?navigator.sendBeacon(u,new Blob([d],{type:"text/plain"})):fetch(u,{method:"POST",body:d,keepalive:true});}var o=history.pushState;history.pushState=function(){o.apply(this,arguments);t();};addEventListener("popstate",t);t();})("4646f3271afa9065ec49d5ff24e7f9b3","https://2759ecc8-6d14-4e25-8697-56ad976a5aa9.lovableproject.com/api/public/track");',
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600;700&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" translate="no" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  );
}
