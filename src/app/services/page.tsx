import ServicesPage from "@/legacy-pages/Services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Explore HodorInfo services: enterprise software, AI and ML, drone technology, cybersecurity, data science, and digital transformation.",
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
