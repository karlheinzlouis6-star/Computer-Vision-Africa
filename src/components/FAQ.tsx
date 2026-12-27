export const faqItems = [
  {
    question: "What is Computer Vision Africa (CVA)?",
    answer:
      "Computer Vision Africa (CVA) is an AI and computer vision community founded to raise African AI talent and startups that build advanced solutions for the continent across healthcare, agriculture, security, and infrastructure.",
  },
  {
    question: "What does Computer Vision Africa teach and build?",
    answer:
      "CVA covers AI, neural networks, deep learning and CNN mathematics, computer vision with Python, Large Language Models (LLMs), AI agents and agentic systems, building AI APIs, deploying models on Google Cloud and AWS, running self-hosted AI servers, hands-on implementations, and turning AI ideas into startups.",
  },
  {
    question: "Who can join Computer Vision Africa, and is it free?",
    answer:
      "Builders, learners, engineers, and mentors across Africa and the global diaspora can join Computer Vision Africa through our WhatsApp community. Our training bootcamps and community sessions are kept free for builders through grants, sponsorships, and donations.",
  },
  {
    question: "How big is the Computer Vision Africa community?",
    answer:
      "Computer Vision Africa has grown to 3,000+ members and applicants across 104 countries worldwide, with 30+ bootcamps and technical community sessions hosted over the past 3 years.",
  },
  {
    question: "Who founded Computer Vision Africa and how did it start?",
    answer:
      "Computer Vision Africa was founded by AI engineer Daniel Etukudo. It began in July 2023 in Lagos, Nigeria as a small WhatsApp group hosting free AI and computer vision sessions with speakers from the US, Europe, India, and Nigeria. After growing to 400 members in four months, it formally expanded and became Computer Vision Africa in March 2024.",
  },
  {
    question:
      "Where does Computer Vision Africa operate and what is its startup goal?",
    answer:
      "CVA connects 3,000+ members across 104 countries worldwide and is expanding physical bootcamps and meetups across Nigeria, Ghana, Kenya, Rwanda, and beyond. Our goal is to launch 100 AI startups solving real African problems in healthcare, agriculture, security, and infrastructure.",
  },
  {
    question: "How can organizations, sponsors, or investors partner with CVA?",
    answer:
      "Sponsors, grant partners, physical venue hosts, incubators, investors, and volunteer speakers can reach out through the Get in Touch section on this page, email computervisionafrica@gmail.com, or message +254 748 703 778 on WhatsApp.",
  },
] as const;

export function FAQ() {
  return (
    <section className="wrap blockspace" id="faq">
      <div className="mx-auto max-w-4xl">
        <p className="kicker">Quick answers</p>
        <h2>Frequently asked questions</h2>
        <div className="mt-10">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="border-t border-[#cbddd3] py-6"
            >
              <summary className="cursor-pointer font-semibold text-lg">
                {item.question}
              </summary>
              <p className="mt-4 leading-7 text-[#465e56]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
