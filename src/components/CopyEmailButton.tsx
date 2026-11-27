"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white/85 px-4 py-2.5 font-mono text-xs font-medium text-[#0F172A] transition-colors hover:bg-white cursor-pointer"
      aria-label={`Salin alamat email ${email}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-700" strokeWidth={2.2} />
          <span className="text-emerald-800">Email Tersalin!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[#475569]" strokeWidth={2} />
          <span className="truncate">{email}</span>
        </>
      )}
    </button>
  );
}
