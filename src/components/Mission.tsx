import Image from "next/image";
import { ArrowRight } from "lucide-react";
export function Mission() {
  return (
    <section id="mission" className="wrap split">
      <div>
        <p className="kicker">Our mission</p>
        <h2>From learning to launching startups</h2>
        <p className="intro">
          We share AI and computer vision knowledge and help African founders
          build solutions for healthcare, agriculture, security and
          infrastructure.
        </p>
        <p className="intro">
          Over the past three years, we’ve connected, mentored and trained more
          than 3,000 builders, learners and mentors across Africa and the
          diaspora.
        </p>
        <a
          href="#plans"
          className="inline-flex items-center gap-3 font-semibold text-[#147A55]"
        >
          Explore our roadmap <ArrowRight size={18} />
        </a>
      </div>
      <figure>
        <Image
          src="/world-map-transparent.png"
          alt="CVA members and applicants across 104 countries"
          width={960}
          height={540}
        />
        <figcaption className="text-center text-sm">
          Countries represented by members and applicants
        </figcaption>
      </figure>
    </section>
  );
}
