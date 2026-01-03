import { cn } from "@/lib/utils";
import { ArrowUpRight, Facebook, Instagram } from "lucide-react";

interface BrandCardProps {
  name: string;
  category: string;
  image: string;
  logo?: string;
  description?: string;
  status: "Operating" | "Coming 2026";
  website?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  className?: string;
}

export default function BrandCard({
  name,
  category,
  image,
  status,
  website,
  facebookUrl,
  instagramUrl,
  className
}: BrandCardProps) {
  const handleClick = () => {
    if (website) {
      window.open(website.startsWith('http') ? website : `https://${website}`, '_blank');
    }
  };

  return (
    <div 
      className={cn("group relative overflow-hidden h-[350px] w-full cursor-pointer", className)}
      role="link"
      tabIndex={0}
    >
      {/* Background Image with Zoom Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60" />
      
      {/* Content */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
        {/* Status Badge */}
        <div className="absolute top-6 md:top-8 right-6 md:right-8">
          <span className={cn(
            "px-3 py-1 text-xs font-bold tracking-widest uppercase border",
            status === "Operating" 
              ? "bg-primary text-black border-primary" 
              : "bg-transparent text-white border-white/30 backdrop-blur-sm"
          )}>
            {status}
          </span>
        </div>

        {/* Text Content */}
        <div className="transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
          <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2 opacity-0 transform -translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 delay-100">
            {category}
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
            {name}
          </h3>
          
          {/* Action Line */}
          <div className="h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full mb-4" />
          
          {/* Buttons Row */}
          <div className="flex items-center justify-between opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 delay-200 gap-3">
            {/* Social Media Buttons */}
            <div className="flex items-center gap-2">
              {facebookUrl && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(facebookUrl, '_blank');
                  }}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-primary hover:text-black flex items-center justify-center text-white transition-all duration-300 border border-white/30 hover:border-primary"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </button>
              )}
              {instagramUrl && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(instagramUrl, '_blank');
                  }}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-primary hover:text-black flex items-center justify-center text-white transition-all duration-300 border border-white/30 hover:border-primary"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </button>
              )}
            </div>

            {/* Visit Website Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
              className="px-6 py-2 bg-primary text-black font-bold text-xs tracking-widest uppercase hover:bg-white transition-all duration-300 flex items-center gap-2 border border-primary hover:border-white"
            >
              Visit Website
              <div className="w-4 h-4 flex items-center justify-center transform rotate-45 group-hover:rotate-0 transition-transform duration-500">
                <ArrowUpRight size={14} />
              </div>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
