import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import BrandCard from "@/components/BrandCard";
import { Button } from "@/components/ui/button";
import { ArrowDown, ChefHat, Users, Globe, Leaf } from "lucide-react";

export default function Home() {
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

  const values = [
    {
      title: "Excellence",
      description: "Commitment to quality in every dish and every experience.",
      icon: <ChefHat className="w-8 h-8 text-primary" />
    },
    {
      title: "Community",
      description: "Building lasting relationships with guests and partners.",
      icon: <Users className="w-8 h-8 text-primary" />
    },
    {
      title: "Diversity",
      description: "Celebrating culinary traditions from around the world.",
      icon: <Globe className="w-8 h-8 text-primary" />
    },
    {
      title: "Sustainability",
      description: "Responsible practices aligned with environmental commitment.",
      icon: <Leaf className="w-8 h-8 text-primary" />
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/images/hero-main.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Content */}
        <div className="container relative z-10 text-center">
          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-primary text-sm md:text-base font-bold tracking-[0.3em] uppercase mb-6">
              Est. Grande Prairie, Alberta
            </p>
          </AnimatedSection>
          
          <AnimatedSection animation="zoom-in" delay={400}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
              BUILDING BRANDS<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">THAT LAST</span>
            </h1>
          </AnimatedSection>
          
          <AnimatedSection animation="fade-up" delay={600}>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Creating extraordinary dining experiences across diverse culinary traditions while maintaining the highest standards.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={800}>
            <Button 
              className="bg-primary text-black hover:bg-white hover:text-black transition-all duration-300 rounded-none px-12 py-8 text-sm font-bold tracking-widest uppercase"
              onClick={() => {
                const element = document.getElementById('portfolio');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Portfolio
            </Button>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={1000}>
            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
              <ArrowDown className="w-6 h-6 text-white/50 animate-bounce" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection animation="slide-in-left">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">
                A LEGACY OF<br />
                <span className="text-primary">CULINARY EXCELLENCE</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Blue Cilantro is a multi-brand hospitality holding company operating a portfolio of restaurant brands across diverse culinary traditions. Based in Grande Prairie, Alberta, we are dedicated to bringing world-class dining experiences to our community.
              </p>
              <div className="flex items-center gap-4 pt-8 border-t border-white/10">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">SS</span>
                </div>
                <div>
                  <p className="font-bold text-white uppercase tracking-wider">Sailessh Suryawanshi</p>
                  <p className="text-primary text-sm uppercase tracking-widest">Founder & CEO</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right" delay={200}>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-4xl md:text-5xl font-bold text-primary">5+</p>
                  <p className="text-white/60 uppercase text-xs tracking-widest font-bold">Restaurant Brands</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl md:text-5xl font-bold text-primary">2</p>
                  <p className="text-white/60 uppercase text-xs tracking-widest font-bold">New Openings 2026</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl md:text-5xl font-bold text-primary">100%</p>
                  <p className="text-white/60 uppercase text-xs tracking-widest font-bold">Commitment to Quality</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 relative overflow-hidden" style={{ backgroundImage: "url('/images/gold-swirl-bg.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="container relative z-10">
          <AnimatedSection animation="fade-up" className="text-center mb-16">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Core Values</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">THE PILLARS OF OUR SUCCESS</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} animation="fade-up" delay={index * 100}>
                <div className="bg-card p-8 border border-white/10 hover:border-primary/50 transition-all duration-300 group">
                  <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-4 uppercase">{value.title}</h3>
                  <p className="text-white/70 leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 md:py-32 relative overflow-hidden" style={{ backgroundImage: "url('/images/gold-swirl-bg.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="absolute inset-0 bg-black/75 z-0" />
        <div className="container relative z-10">
          <AnimatedSection animation="fade-up" className="mb-24 flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase block mb-4">Our Portfolio</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white">DISCOVER OUR BRANDS</h2>
            </div>
            <p className="text-muted-foreground max-w-md text-right md:text-left">
              From casual dining to premium steakhouses, exploring diverse culinary traditions.
            </p>
          </AnimatedSection>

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

      {/* CTA / Contact Section */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundImage: "url('/images/gold-swirl-bg.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="container relative z-20 text-center">
          <AnimatedSection animation="zoom-in">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8">
              READY TO EXPERIENCE<br />
              <span className="text-primary">EXCELLENCE?</span>
            </h2>
            <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto">
              Whether you're looking for your next dining destination or interested in partnership opportunities, we'd love to hear from you.
            </p>
            <Button 
              className="bg-white text-black hover:bg-primary hover:text-black transition-all duration-300 rounded-none px-12 py-8 text-sm font-bold tracking-widest uppercase"
              onClick={() => window.location.href = 'mailto:hello@bluecilantro.com'}
            >
              Contact Us Today
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
