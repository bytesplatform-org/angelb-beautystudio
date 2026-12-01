import type { Metadata } from "next";
import { LegalPage } from "../../components/legal-page";
import { privacy } from "../../legal-content";

export const metadata: Metadata = {
  title: "Privacy Notice · AngelB Beauty Studio",
  description: privacy.description,
};

export default function PrivacyPage() {
  return <LegalPage doc={privacy} other={{ label: "Terms of Service", href: "/legal/terms" }} />;
}
