import { site, team, getMapsUrl } from "@/lib/site-data";

/**
 * ProfessionalService structured data for homepage and contact.
 * Helps search engines understand the local cadastru office.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.brand,
    alternateName: site.legalName,
    description: site.description,
    url: "https://cadastru-popescu.ro",
    telephone: team.map((person) => person.phoneTel),
    email: site.email,
    image: "/images/hero-field.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.county,
      postalCode: site.address.postalCode,
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.address.lat,
      longitude: site.address.lng,
    },
    /* Weekend hours are flexible, so only the fixed weekday interval is published */
    openingHoursSpecification: site.hours.flatMap((slot) =>
      "opens" in slot
        ? [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: slot.daysOfWeek,
              opens: slot.opens,
              closes: slot.closes,
            },
          ]
        : [],
    ),
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Județul Teleorman",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
      bestRating: 5,
    },
    sameAs: [site.facebookUrl, getMapsUrl()],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
