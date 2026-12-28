import type { ReactNode } from "react";

const css = `
.app-form label{color:#dce8f8!important}
.app-form input,.app-form select,.app-form textarea{color:#10233a!important}
`;

export default function NetworkLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{css}</style>
      {children}
    </>
  );
}
