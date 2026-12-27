import Image from "next/image";
import { ArrowRight, ArrowUpRight, ScanLine } from "lucide-react";
export function Hero() {
  return (
    <section className="wrap lead">
      <div>
        <p className="kicker">Computer Vision Africa</p>
        <h1>
          Building Africa’s next generation of <em>AI talent.</em>
        </h1>
        <p className="intro">
          We connect learners, engineers and founders across Africa to build
          practical AI skills and launch startups that solve local problems.
        </p>
        <div className="actions">
          <a className="action" href="/bootcamp">
            Explore free bootcamp <ArrowRight size={18} />
          </a>
          <a
            className="action secondary"
            href="https://chat.whatsapp.com/BIOmpWqVgRyAe7JtoMmonG?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join community <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <figure className="scene">
        <Image
          fill
          priority
          sizes="(max-width: 900px) 100vw, 48vw"
          src="/mission-hackathon.jpg"
          alt="A hackathon team collaborating around laptops"
        />
        <div aria-hidden="true">
          <span>person</span>
        </div>
        <figcaption>
          <ScanLine size={18} /> Computer vision in action
        </figcaption>
      </figure>
    </section>
  );
}
