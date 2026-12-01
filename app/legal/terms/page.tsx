import type { Metadata } from "next";
import { LegalPage } from "../../components/legal-page";
import { terms } from "../../legal-content";

export const metadata: Metadata = {
  title: "Terms of Service · AngelB Beauty Studio",
  description: terms.description,
};

export default function TermsPage() {
  return <LegalPage doc={terms} other={{ label: "Privacy Notice", href: "/legal/privacy" }} />;
}
