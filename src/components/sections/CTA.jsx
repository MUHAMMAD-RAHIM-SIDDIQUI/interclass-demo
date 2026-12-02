import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="container-x py-16">
      <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-royal/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
        <h2 className="relative font-display text-3xl font-extrabold text-white sm:text-4xl">
          Start Your Academic Journey with Interclass
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/60">
          Join students preparing smarter, together. Explore the demo and see how Interclass can transform your campus experience.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/onboarding" className="btn-gold text-base">
            Explore the Demo <ArrowRight size={18} />
          </Link>
          <Link to="/app/tutors" className="btn-outline border-white/20 bg-white/5 text-white hover:bg-white/10 text-base">
            Find a Tutor
          </Link>
        </div>
      </div>
    </section>
  );
}
