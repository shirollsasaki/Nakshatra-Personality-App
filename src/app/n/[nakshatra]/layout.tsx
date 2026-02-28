import { Metadata } from "next";
import { nakshatras } from "@/content/nakshatras";

function findNakshatraBySlug(slug: string) {
  const normalized = slug.toLowerCase().replace(/-/g, " ");
  return nakshatras.find(
    (n) =>
      n.name.toLowerCase() === normalized ||
      n.name.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase()
  );
}

export async function generateMetadata({
  params,
}: {
  params: { nakshatra: string };
}): Promise<Metadata> {
  const nakshatra = findNakshatraBySlug(params.nakshatra);

  if (!nakshatra) {
    return {
      title: "Nakshatra Not Found",
      description: "The requested nakshatra could not be found.",
    };
  }

  const title = `${nakshatra.name} Nakshatra ${nakshatra.emoji} - Your Cosmic Personality`;
  const description = `${nakshatra.tagline}. ${nakshatra.oneLiner} Find out what your birth star says about you.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: `/api/og/${params.nakshatra}`,
          width: 1200,
          height: 630,
          alt: `${nakshatra.name} Nakshatra`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/api/og/${params.nakshatra}`],
    },
  };
}

export async function generateStaticParams() {
  return nakshatras.map((n) => ({
    nakshatra: n.name.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export default function NakshatraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
