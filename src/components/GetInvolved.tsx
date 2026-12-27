import { ArrowRight } from "lucide-react";

const fundingTracks = [
  {
    number: "01",
    title: "Government Sponsorships",
    description:
      "Partnering with public agencies to sponsor physical and online AI bootcamps across Africa.",
    active: true,
  },
  {
    number: "02",
    title: "Grants",
    description:
      "Research, education, and innovation grants to keep training 100% free for builders.",
    active: true,
  },
  {
    number: "03",
    title: "Donations",
    description:
      "Direct contributions supporting venues, equipment, and compute for cohorts.",
    active: false,
  },
  {
    number: "04",
    title: "Startup Reinvestment",
    description:
      "Reinvesting returns from CVA-launched startups to raise the next wave of founders.",
    active: false,
  },
];

export function GetInvolved() {
  return (
    <section className="fund" id="get-involved">
      <div className="wrap split">
        <div>
          <p className="kicker">Get involved</p>
          <h2>Help fund the mission</h2>
          <a className="action mt-8 w-fit" href="#contact">
            Get in touch <ArrowRight size={18} />
          </a>
        </div>
        <ul>
          {fundingTracks.map((track) => (
            <li className="border-b border-white/25 py-5" key={track.number}>
              <h3 className="font-semibold text-xl">
                <span className="mr-4 text-[#a7f3d0] font-mono text-sm">
                  {track.number}
                </span>
                {track.title}
              </h3>
              <p className="mt-2 text-white/85">{track.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
