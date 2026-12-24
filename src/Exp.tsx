import SectionTitle from "./components/SectionTitle.tsx";
import Tags from "./components/Tags.tsx";

const tasks = [
  "Refonte graphique de 2 écrans",
  "Migration du front-end",
  "Correction de bugs",
  "Ajout de nouvelles fonctionnalités",
];

const stack = [
  {
    label: "LANGAGES",
    items: ["JavaScript", "TypeScript", "PHP", "Python", "Java", "C++", "SQL"],
  },
  {
    label: "FRONTEND & UI",
    items: ["HTML/CSS", "React", "Vue.js", "Nuxt.js", "Tailwind CSS"],
  },
  {
    label: "BACKEND & DATA",
    items: [
      "Symfony",
      "Neo4j",
      "KVLite",
      "PostgreSQL",
      "SQLite",
      "MongoDB",
      "Cassandra",
      "Docker",
    ],
  },
  { label: "CLOUD & AUTRE", items: ["Scaleway", "Terraform"] },
];

function Exp() {
  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-9 lg:gap-3">
      <section className="space-y-3 lg:col-span-4">
        <SectionTitle>Expérience</SectionTitle>
        <article className="card space-y-4 px-5 py-3">
          <div className="flex flex-col">
            <div className="flex justify-between gap-3">
              <h3 className="font-semibold">
                Stage développeur full-stack • Athome Solution
              </h3>
              <p className="font-display text-body self-center">2026</p>
            </div>
            <p className="font-display text-small">9 semaines</p>
          </div>
          <ul className="list-inside list-disc text-body">
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="space-y-3 lg:col-span-5">
        <SectionTitle>Stack technique</SectionTitle>
        <div className="card space-y-3 px-5 py-3">
          {stack.map(({ label, items }) => (
            <div key={label} className="space-y-1.5">
              <h3 className="font-display text-label">{label}</h3>
              <Tags items={items} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Exp;
