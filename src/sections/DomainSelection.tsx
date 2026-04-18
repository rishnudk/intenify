import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getDomains, type Domain } from '../services/api';
import SkeletonCard from '../components/SkeletonCard';

function Card({ domain, index }: { domain: Domain; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      style={{ transitionDelay: `${index * 50}ms` }}
      className={`group relative bg-white border border-gray-100 p-10 transition-all duration-500 cursor-pointer overflow-hidden hover:bg-primary hover:border-primary ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="flex flex-col h-full relative z-10">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-white transition-colors duration-300">
          {domain.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-8 group-hover:text-white/90 transition-colors duration-300">
          {domain.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-10">
          {domain.tags.map(tag => (
            <span key={tag} className="px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white transition-all duration-300">
              {tag}
            </span>
          ))}
        </div>

        <button className="mt-auto w-full inline-flex items-center justify-center gap-2 px-6 py-4 border border-gray-100 rounded-2xl text-primary font-bold text-sm transition-all bg-white group-hover:border-transparent group-hover:shadow-lg group/btn">
          <span className="group-hover:text-primary transition-colors">Continue</span>
          <ArrowRight className="transition-transform group-hover/btn:translate-x-1 group-hover:text-primary" size={18} />
        </button>
      </div>
    </div>
  );
}

export default function DomainSelection() {
  const { data: domains, isLoading, error } = useQuery({
    queryKey: ['domains'],
    queryFn: getDomains,
  });

  return (
    <section className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Select Your <span className="text-primary italic">Domain!</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed font-medium">
            We'll curate the internship list based on your study field to find the perfect match.
          </p>
        </div>

        {/* Unified 3x3 Grid Container */}
        <div className="border border-gray-100 rounded-[3rem] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white shadow-2xl shadow-black/5 min-h-[600px]">
          {isLoading ? (
            // Show 9 skeletons during loading
            [...Array(9)].map((_, i) => (
              <SkeletonCard key={i} />
            ))
          ) : error ? (
            <div className="col-span-full py-20 text-center">
              <p className="text-red-500 font-bold">Failed to load domains. Please try again later.</p>
            </div>
          ) : (
            domains?.map((domain, index) => (
              <Card key={domain.id} domain={domain} index={index} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
