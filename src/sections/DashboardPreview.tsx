import heroImg1 from '../assets/heroimg1.png';
import heroImg2 from '../assets/heroimg2.png';

export default function DashboardPreview() {
  return (
    <section className="px-6 pb-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Preview - Task Management */}
        <div className="group relative rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10 transition-all hover:shadow-black/15 animate-slide-up">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-10" />
          <img 
            src={heroImg1} 
            alt="Task Management Preview" 
            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />
        </div>

        {/* Right Preview - Lifestyle/Work */}
        <div className="group relative rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10 transition-all hover:shadow-black/15 animate-slide-up [animation-delay:200ms]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-10" />
          <img 
            src={heroImg2} 
            alt="Work Environment" 
            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
}
