import type { Metadata } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hodorinfo.com';

export const siteConfig = {
  name: 'HodorInfo',
  description:
    'HodorInfo transforms industries through digital solutions in enterprise software, AI, drones, cybersecurity, and data science.',
  baseUrl,
};

export function buildMetadata({
  title,
  description,
  path = '/',
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const canonical = new URL(path, baseUrl).toString();
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
