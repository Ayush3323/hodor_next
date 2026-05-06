import HomePage from "@/legacy-pages/Home";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Digital Transformation & Enterprise Software Solutions",
  description:
    "Transform any industry with HodorInfo services in enterprise software, AI, drone technology, cybersecurity, and data science.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
