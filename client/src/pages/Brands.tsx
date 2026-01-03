import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import BrandCard from "@/components/BrandCard";

export default function Brands() {
  const brands = [
    {
      name: "Wendel Clark's Classic Grill and Bar",
      category: "Canadian Grill / Sports Bar",
      image: "/images/wendel-clarks-interior.jpg",
      status: "Operating" as const,
      website: "wendelclarks.com",
      description: "A classic Canadian grill and sports bar offering a great atmosphere for sports fans and families alike. Located inside Four Points by Sheraton.",
      details: [
        "Address: 6702 106 Street, Grande Prairie, AB T8W 0K8",
        "Breakfast: 5:30am to 10am",
        "Hours: 11am - 11pm (Sun-Thu), 11am - 12am (Fri-Sat)"
      ]
    },
    {
      name: "Via Cibo Italian Street Food",
      category: "Italian / Fast Casual",
      image: "/images/via-cibo-food.jpg",
      status: "Operating" as const,
      website: "viacibo.com",
      description: "Authentic Italian street food in a fast-casual setting. Experience the true taste of Italy with our chef-inspired menu.",
      details: [
        "Address: 10302 67th Avenue, Suite 108, Grande Prairie, AB T8W 0L6",
        "Phone: (780) 533-4786"
      ]
    },
    {
      name: "Cora Breakfast and Lunch",
      category: "Breakfast and Brunch",
      image: "/images/cora-pancakes.jpg",
      status: "Operating" as const,
      website: "chezcora.com",
      description: "Canada's favorite breakfast and lunch destination, serving fresh fruit, eggs, pancakes, and more in a colorful, family-friendly environment.",
      details: [
        "Location: Grande Prairie, Alberta",
        "Specialty: Fresh fruit breakfasts"
      ]
    },
    {
      name: "Bâton Rouge Grillhouse and Bar",
      category: "Steakhouse and Grill",
      image: "/images/baton-rouge-ribs.jpg",
      status: "Coming 2026" as const,
      website: "batonrouge.ca",
      description: "A premium steakhouse experience known for its legendary ribs, sterling silver steaks, and warm atmosphere.",
      details: [
        "Status: Coming 2026",
        "Location: Grande Prairie"
      ]
    },
    {
      name: "Bahubali Indian Cuisine",
      category: "Indian Cuisine",
      image: "/images/bahubali-feast.jpg",
      status: "Coming 2026" as const,
      website: "bahubali.ca",
      description: "Authentic Indian cuisine bringing rich flavors and traditional spices to Grande Prairie.",
      details: [
        "Status: Coming 2026",
        "Location: Grande Prairie"
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/images/hero-main.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="container relative z-10 text-center">
          <AnimatedSection animation="fade-up">
            <p className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-6">
              Our Portfolio
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">
              DIVERSE BRANDS
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Brands List */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="space-y-32">
            {brands.map((brand, index) => (
              <AnimatedSection key={brand.name} animation="fade-up" delay={index * 100}>
                <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                  {/* Image Card */}
                  <div className="w-full lg:w-1/2">
                    <BrandCard 
                      {...brand} 
                      className="h-[400px] md:h-[500px] shadow-2xl"
                    />
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-1/2 space-y-6">
                    <div className="flex items-center gap-4">
                      <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">
                        {brand.category}
                      </span>
                      <span className={`px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase border ${
                        brand.status === "Operating" 
                          ? "bg-primary/10 text-primary border-primary/20" 
                          : "bg-white/10 text-white border-white/20"
                      }`}>
                        {brand.status}
                      </span>
                    </div>
                    
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                      {brand.name}
                    </h2>
                    
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {brand.description}
                    </p>

                    <ul className="space-y-2 pt-4 border-t border-white/10">
                      {brand.details.map((detail, i) => (
                        <li key={i} className="text-sm text-white/70 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {detail}
                        </li>
                      ))}
                    </ul>

                    {brand.website && (
                      <div className="pt-6">
                        <a 
                          href={brand.website.startsWith('http') ? brand.website : `https://${brand.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors duration-300 border-b border-white/30 hover:border-primary pb-1 uppercase text-xs font-bold tracking-widest"
                        >
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
