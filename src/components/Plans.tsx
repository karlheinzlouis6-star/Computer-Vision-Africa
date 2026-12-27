const plans = [
  {
    tag: "Plan 1",
    title: "Host BootCamps",
    description: "Host bootcamps and train people.",
    active: true,
  },
  {
    tag: "Plan 2",
    title: "Raise People",
    description: "Train people to equip them with AI skills.",
    active: true,
  },
  {
    tag: "Plan 3",
    title: "Build Real Solution",
    description:
      "Everyone trained will get to build real solutions to solve African problems.",
    active: true,
  },
  {
    tag: "Plan 4",
    title: "Get Investors",
    description:
      "Talk to investors or incubators who would help us fund our startup ideas built during the bootcamp.",
    active: false,
  },
  {
    tag: "Plan 5",
    title: "Launch",
    description: "Launch startups.",
    active: false,
  },
  {
    tag: "Forward",
    title: "Raise More People",
    description:
      "Get the funds generated from the startups to raise more people and extend to having more bootcamps, both physical and online.",
    active: false,
  },
];

export function Plans() {
  return (
    <section id="plans" className="wrap blockspace">
      <p className="kicker">Our plans</p>
      <h2>Roadmap</h2>
      <ol className="tiles">
        {plans.map((plan) => (
          <li key={plan.tag}>
            <span className={plan.active ? "current" : ""}>{plan.tag}</span>
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
