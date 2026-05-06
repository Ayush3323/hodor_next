import ContactPage from "@/legacy-pages/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact HodorInfo to discuss digital transformation, enterprise software, AI, cybersecurity, drone technology, and data science solutions.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
