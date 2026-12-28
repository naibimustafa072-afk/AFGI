import type { ReactNode } from "react";

const css = `
.admin-stat{background:#12243a!important;border-color:#2c4a6b!important}
.admin-stat strong{color:#f0c566!important}
.admin-stat span{color:#c7d5e6!important}
.admin-header .app-button.secondary{background:#2f7de1!important;color:#fff!important}
.admin-header p,.admin-panel p,.admin-table th{color:#b8c8dc!important}
`;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{css}</style>
      {children}
    </>
  );
}
