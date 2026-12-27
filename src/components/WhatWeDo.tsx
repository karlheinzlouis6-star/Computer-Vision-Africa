import Image from "next/image";

const topics = [
  {
    number: "01",
    title: "AI, Neural Networks & Deep Learning Mathematics",
  },
  {
    number: "02",
    title: "Computer Vision, CNNs & Their Mathematics",
  },
  {
    number: "03",
    title: "Computer Vision & AI with Python",
  },
  {
    number: "04",
    title: "Large Language Models (LLMs)",
  },
  {
    number: "05",
    title: "AI Agents & Agentic Systems",
  },
  {
    number: "06",
    title: "Building APIs for AI Applications",
  },
  {
    number: "07",
    title: "Deploying AI Models on Google Cloud & AWS",
  },
  {
    number: "08",
    title: "Setting Up & Running Your Own AI Servers",
  },
  {
    number: "09",
    title: "Hands-On AI Implementations",
  },
  {
    number: "10",
    title: "Turning AI Ideas into Startups",
  },
  {
    number: "11",
    title: "Real-World AI Applications in Health, Agriculture, Security & More",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="tint">
      <div className="wrap split">
        <div>
          <p className="kicker">What we do</p>
          <h2>What we discuss, build and explore</h2>
          <Image
            className="mt-8 rounded-2xl"
            src="/what-we-do-bg.webp"
            width={768}
            height={512}
            alt="Computer vision identifying traffic and pedestrians"
          />
        </div>
        <ol>
          {topics.map((t) => (
            <li
              key={t.number}
              className="flex gap-5 border-b border-[#bdd5ca] py-4 font-medium"
            >
              <span className="font-mono text-[#147A55]">{t.number}</span>
              {t.title}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
