export function SchemaMarkup() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Artisan Door Co.",
    description:
      "Premium garage door installation, repair, and service for the Greater Cincinnati area.",
    telephone: "(513) 202-4719",
    email: "team@artisandoorco.com",
    url: "https://artisandoorco.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Morrow",
      addressRegion: "OH",
      postalCode: "45152",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Mason, OH" },
      { "@type": "City", name: "Montgomery, OH" },
      { "@type": "City", name: "Indian Hill, OH" },
      { "@type": "City", name: "Hyde Park, OH" },
      { "@type": "City", name: "West Chester, OH" },
      { "@type": "City", name: "Loveland, OH" },
      { "@type": "City", name: "Lebanon, OH" },
      { "@type": "City", name: "Cincinnati, OH" },
      { "@type": "City", name: "Morrow, OH" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "19:00",
      },
    ],
    priceRange: "$$",
  };

  const services = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Garage Door Installation",
      provider: { "@type": "LocalBusiness", name: "Artisan Door Co." },
      areaServed: "Greater Cincinnati, OH",
      description: "Premium residential and commercial garage door installation.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Garage Door Repair",
      provider: { "@type": "LocalBusiness", name: "Artisan Door Co." },
      areaServed: "Greater Cincinnati, OH",
      description: "Spring, cable, and opener repair with same-day response.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      {services.map((service, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ))}
    </>
  );
}
