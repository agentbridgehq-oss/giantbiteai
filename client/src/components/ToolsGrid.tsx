import { Link } from "react-router-dom";

const TOOLS = [
  {
    to: "/cook",
    image: "/blog/salmon-plating.jpg",
    title: "Recipe Generator",
    desc: "Turn a fridge photo or a short list of leftovers into a recipe with clear steps.",
    tag: "Photo + text",
    cta: "Make a recipe",
  },
  {
    to: "/plan",
    image: "/blog/charred-corn.jpg",
    title: "Meal Planner",
    desc: "Plan a week of dinners around shared ingredients and get one shopping list.",
    tag: "Shopping list included",
    cta: "Plan my week",
  },
  {
    to: "/coach",
    image: "/blog/rustic-bread.jpg",
    title: "Cooking Coach",
    desc: "Ask about timing, temperatures or ingredient swaps while you cook.",
    tag: "Help while you cook",
    cta: "Ask the coach",
  },
];

export default function ToolsGrid() {
  return (
    <section id="tools" className="px-4 py-20" aria-labelledby="tools-heading">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-ember-400">What you get</p>
          <h2 id="tools-heading" className="gba-section-title mt-3 font-display text-3xl sm:text-4xl md:text-5xl">
            From pantry to plate
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Start with tonight’s ingredients, plan the week or ask a question at the stove.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="group flex flex-col rounded-3xl border border-char-700 bg-char-900 p-7 transition hover:-translate-y-1 hover:border-ember-500/50 hover:shadow-glow"
            >
              <img src={tool.image} alt="" loading="lazy" className="aspect-[2/1] w-full object-cover rounded-xl" />
              <h3 className="mt-5 font-display text-2xl font-medium text-white">{tool.title}</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-gray-300">{tool.desc}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-char-800 px-3 py-1.5 text-sm font-semibold text-gray-300">
                  {tool.tag}
                </span>
                <span className="text-base font-bold text-ember-400 transition group-hover:translate-x-1">
                  {tool.cta} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
