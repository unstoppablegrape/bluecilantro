import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/images/bg-texture.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="container relative z-10 text-center">
          <AnimatedSection animation="fade-up">
            <p className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-6">
              Get in Touch
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">
              CONTACT US
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <AnimatedSection animation="slide-in-left">
              <h2 className="font-display text-3xl font-bold text-white mb-8">
                CONNECT WITH BLUE CILANTRO
              </h2>
              <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
                Whether you're interested in partnership opportunities, have questions about our brands, or just want to say hello, we're here to help.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300">
                    <Mail className="text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold uppercase tracking-wider mb-1">Email</h3>
                    <a href="mailto:hello@bluecilantro.com" className="text-muted-foreground hover:text-primary transition-colors">
                      hello@bluecilantro.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300">
                    <Phone className="text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold uppercase tracking-wider mb-1">Phone</h3>
                    <a href="tel:+17808828882" className="text-muted-foreground hover:text-primary transition-colors">
                      +1 (780) 882-8882
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all duration-300">
                    <MapPin className="text-white group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold uppercase tracking-wider mb-1">Location</h3>
                    <p className="text-muted-foreground">
                      Grande Prairie, Alberta<br />Canada
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection animation="slide-in-right" delay={200}>
              <div className="bg-card p-8 md:p-12 border border-white/5">
                <h3 className="font-display text-2xl font-bold text-white mb-8">SEND A MESSAGE</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                      <Input 
                        placeholder="Your Name" 
                        className="bg-black/20 border-white/10 focus:border-primary h-12 rounded-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                      <Input 
                        type="email" 
                        placeholder="Your Email" 
                        className="bg-black/20 border-white/10 focus:border-primary h-12 rounded-none"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">Subject</label>
                    <Input 
                      placeholder="Inquiry Subject" 
                      className="bg-black/20 border-white/10 focus:border-primary h-12 rounded-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                    <Textarea 
                      placeholder="How can we help you?" 
                      className="bg-black/20 border-white/10 focus:border-primary min-h-[150px] rounded-none resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-primary text-black hover:bg-white hover:text-black transition-all duration-300 rounded-none py-6 text-sm font-bold tracking-widest uppercase"
                  >
                    Send Message
                  </Button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
}
