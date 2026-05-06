import IndustriesPage from "@/legacy-pages/Industries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "See how HodorInfo modernizes logistics, agriculture, healthcare, manufacturing, retail, energy, finance, and government sectors.",
  path: "/industries",
});

export default function Page() {
  return <IndustriesPage />;
}
