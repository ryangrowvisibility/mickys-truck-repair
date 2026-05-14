export default function Schema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: "Micky's Truck Repair",
    "@id": "https://mickystruckrepair.com/#org",
    url: "https://mickystruckrepair.com/",
    telephone: "+1-916-228-4296",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "6496 Florin Perkins Rd",
      addressLocality: "Sacramento",
      addressRegion: "CA",
      postalCode: "95828",
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: 38.515, longitude: -121.396 },
    areaServed: "Sacramento, Florin Perkins corridor, I-5/I-80 trucking corridor",
    foundingDate: "2017",
    founder: { "@type": "Person", name: "Minh Tien" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "50",
    },
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
