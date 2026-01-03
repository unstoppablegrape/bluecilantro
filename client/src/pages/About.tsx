import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { ChefHat, Users, Globe, Leaf } from "lucide-react";

export default function About() {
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
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/images/bg-texture.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="container relative z-10 text-center">
          <AnimatedSection animation="fade-up">
            <p className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-6">
              Our Story
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">
              ABOUT BLUE CILANTRO
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Building Brands That Last.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <AnimatedSection animation="slide-in-left">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-8">
                OUR MISSION
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Creating extraordinary dining experiences across diverse culinary traditions while maintaining the highest standards.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At Blue Cilantro, we believe that food is more than just sustenance—it's an experience that brings people together. Our mission is to curate a portfolio of brands that not only serve exceptional food but also create lasting memories for our guests.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="slide-in-right" delay={200}>
              <div className="bg-card p-10 border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500" />
                <h3 className="font-display text-2xl font-bold text-white mb-6">LEADERSHIP</h3>
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-2xl font-display font-bold text-primary">
                    SS
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">Sailessh Suryawanshi</h4>
                    <p className="text-primary text-sm uppercase tracking-widest">Founder & CEO</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  With a vision for excellence and a passion for diverse culinary traditions, Sailessh leads Blue Cilantro with a commitment to quality, innovation, and community building.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-secondary/30 border-y border-white/5">
        <div className="container">
          <AnimatedSection animation="fade-up" className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">OUR VALUES</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} animation="fade-up" delay={index * 100}>
                <div className="flex gap-6 p-6 hover:bg-white/5 transition-colors duration-300 rounded-lg">
                  <div className="shrink-0 mt-1">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24">
        <div className="container text-center">
          <AnimatedSection animation="zoom-in">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-8">
              ROOTED IN GRANDE PRAIRIE
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed mb-12">
              We are proud to call Grande Prairie, Alberta our home. Our commitment to this community drives everything we do, from the brands we introduce to the local partnerships we cultivate.
            </p>
            <div className="inline-block border border-primary px-8 py-4 text-primary uppercase tracking-widest text-sm font-bold">
              Alberta, Canada
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
