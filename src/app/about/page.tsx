import AboutPage from "@/legacy-pages/About";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Learn about HodorInfo's mission, values, and approach to building next-generation digital solutions for enterprise transformation.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
