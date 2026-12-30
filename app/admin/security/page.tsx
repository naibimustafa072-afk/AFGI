"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function SecurityPage() {
  const [factorId, setFactorId] = useState("");
  const [qr, setQr] = useState("");
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("در حال بررسی...");

  useEffect(() => {
    (async () => {
      const { auth } = createSupabaseBrowserClient();
      const { data, error } = await auth.mfa.listFactors();
      if (error) return setMsg("اول وارد حساب شوید.");
      const verified = data.totp.find((f) => f.status === "verified");
      if (verified) {
        setFactorId(verified.id);
        setMsg("تأیید دو مرحله‌ای فعال است. برای تأیید این ورود، کد را بنویسید.");
      } else setMsg("هنوز فعال نیست.");
    })();
  }, []);

  async function enroll() {
    const { auth } = createSupabaseBrowserClient();
    const { data: list } = await auth.mfa.listFactors();
    for (const f of list?.all ?? []) if (f.status !== "verified") await auth.mfa.unenroll({ factorId: f.id });
    const { data, error } = await auth.mfa.enroll({ factorType: "totp" });
    if (error) return setMsg(error.message);
    setFactorId(data.id);
    setQr(data.totp.qr_code);
    setSecret(data.totp.secret);
    setMsg("کلید را در Authenticator اضافه کنید، سپس کد ۶ رقمی را بنویسید.");
  }

  async function verify() {
    const { auth } = createSupabaseBrowserClient();
    const { error } = await auth.mfa.challengeAndVerify({ factorId, code: code.trim() });
    if (error) return setMsg(error.message);
    setQr("");
    setSecret("");
    setCode("");
    setMsg("✅ کد درست است.");
  }

  const box = { background: "#fff", color: "#10233a", border: 0, borderRadius: 8, padding: "10px 16px", margin: "8px 0" };

  return (
    <main dir="rtl" style={{ maxWidth: 480, margin: "0 auto", padding: 24, color: "#e8eef6" }}>
      <h1>امنیت حساب</h1>
      <p>{msg}</p>
      {!factorId && msg === "هنوز فعال نیست." && <button style={box} onClick={enroll}>فعال‌سازی</button>}
      {secret && (
        <>
          <p>روی همین گوشی، این کلید را کاپی کنید:</p>
          <p dir="ltr" style={{ ...box, wordBreak: "break-all", userSelect: "all" }}>{secret}</p>
          <img src={qr} alt="QR" width={200} height={200} style={{ background: "#fff" }} />
        </>
      )}
      {factorId && (
        <p>
          <input style={box} inputMode="numeric" maxLength={6} placeholder="123456" value={code} onChange={(e) => setCode(e.target.value)} />{" "}
          <button style={box} onClick={verify}>تأیید</button>
        </p>
      )}
    </main>
  );
}
