import type { ReactNode } from "react";

const css = `
.site-header,.nav-links.is-open{background:#081427!important;border-color:#1f3d66!important}
.site-header .brand strong,.site-header .nav-links a{color:#fff!important}
.site-header .brand small{color:#a9bfdc!important}
.site-header .brand-mark{color:#f0c566!important;border-color:#f0c566!important}
.site-header .menu-button{background:#132a4a!important}
.site-header .menu-button span{background:#fff!important}
.global-language summary{background:#132a4a!important;color:#fff!important}
.global-language-menu{background:#0d1d36!important}
.global-language-menu button{color:#fff!important}
`;

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{css}</style>
      {children}
    </>
  );
}
