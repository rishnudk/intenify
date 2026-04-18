import { ArrowRight } from 'lucide-react';
import heroImg1 from '../assets/heroimg1.png';
import heroImg2 from '../assets/heroimg2.png';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-10 px-6">
      <div className="max-w-7xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm text-sm font-medium text-gray-500 mb-8 animate-fade-in shadow-xl shadow-black/5">
          <span>Aligned with <span className="text-primary font-bold">FYUGP</span> norms.</span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6 drop-shadow-sm">
          BUILD YOUR <br />
          SKILL <span className="text-primary underline-dashed decoration-primary">PORTFOLIO</span>
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Gain practical experience with real-world projects. <br className="hidden md:block" />
          Elevate your career with industry-relevant skills.
        </p>

        {/* CTA Button */}
        <div className="mb-20">
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-dark shadow-xl shadow-primary/25 transition-all hover:translate-y-[-2px] active:scale-95 cursor-pointer group">
            Start Internship
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>

        {/* Center Div with Fitted Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl animate-slide-up">
          <div className="group relative rounded-[2.5rem] overflow-hidden border border-gray-200 shadow-2xl shadow-black/10 transition-all hover:scale-[1.01] hover:border-primary/20">
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent z-10 opacity-30" />
            <img 
              src={heroImg1} 
              alt="Task Management Preview" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="group relative rounded-[2.5rem] overflow-hidden border border-gray-200 shadow-2xl shadow-black/10 transition-all hover:scale-[1.01] hover:border-primary/20 [animation-delay:200ms]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent z-10 opacity-30" />
            <img 
              src={heroImg2} 
              alt="Work Environment" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
