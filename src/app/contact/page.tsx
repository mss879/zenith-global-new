import type { Metadata } from "next";
import { Suspense } from "react";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Authorized Requisition Corridor | Zenith Global",
  description: "Connect with our biomedical service desks, public regulatory officers, or logistic representatives to secure preventative SLA maintenance contracts in Sri Lanka.",
  keywords: "contact Zenith Global, medical equipment maintenance, NMRA licensing, biomedical engineer Sri Lanka, hospital service contracts",
};

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-obsidian-canvas text-slate-400 font-mono text-xs uppercase tracking-widest gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping shrink-0" />
        Establishing secure link corridor...
      </div>
    }>
      <ContactClient />
    </Suspense>
  );
}
