import a2r2 from "./assets/a2r2.webp";
import campusCarbone from "./assets/capture_projet_innovant.webp";
import wordArena from "./assets/wordle.webp";
import ProjectCard, { type Project } from "./components/ProjectCard.tsx";
import SectionTitle from "./components/SectionTitle.tsx";

const projects: Project[] = [
  {
    title: "CampusCarbone",
    category: "Projet d'études",
    description:
      "Outil permettant aux organisations de visualiser simplement leur bilan carbone et de pouvoir mettre en place des actions futures. Nous avons créé cet outil en équipe de 5. J'ai été chargé de gérer la partie simulation en Python : l'évolution du bilan carbone sur la plage choisie par l'utilisateur avec des changements plus ou moins linéaires : taux fixe chaque année mais possibilité d'ajouter un changement brutal, une adoption progressive des actions entreprises...",
    tags: ["Python", "Flask", "React"],
    image: {
      src: campusCarbone,
      alt: "Capture d'écran du projet CampusCarbone montrant différents graphiques sur les émissions de CO2.",
      width: 1400,
      height: 888,
    },
    className: "lg:col-span-5",
  },
  {
    title: "WordArena",
    category: "Projet personnel",
    description:
      "Jeu web similaire à Wordle où l'on peut jouer à plusieurs dans un même salon. Il y a une partie serveur et une partie client qui tournent séparément et qui communiquent grâce aux sockets.",
    tags: ["Vue.js", "TypeScript", "WebSocket"],
    image: {
      src: wordArena,
      alt: "Capture d'écran du projet WordArena montrant la page d'accueil pour créer un salon ou en rejoindre un.",
      width: 1200,
      height: 558,
    },
    // capture plus large que 16/9 : affichée entière, complétée par sa couleur de fond
    imageFit: "object-contain bg-[#f2f1ea]",
    className: "lg:col-span-4",
  },
  {
    title: "A2R2 - Athome Solution",
    category: "En entreprise",
    description:
      "Application permettant à Bordeaux Métropole de gérer les arrêtés de la ville plus facilement. J'ai été chargé de la refonte de 2 écrans dont la partie admin, de la correction de plusieurs bugs du backend et de l'ajout de nouvelles fonctionnalités. Une grosse partie de mon travail était de passer à une version plus récente des outils utilisés tels que Vue.js.",
    tags: ["Symfony", "Vue.js", "Nuxt", "Tailwind CSS"],
    image: {
      src: a2r2,
      alt: "Capture d'écran du projet A2R2 montrant l'écran admin permettant de gérer des utilisateurs, des types d'arrêtés, etc.",
      width: 1905,
      height: 990,
    },
    className: "lg:col-span-full",
    horizontal: true,
  },
];

const otherProjects: Project[] = [
  {
    title: "Mise en place d'architecture Scaleway",
    category: "TP",
    description:
      "Première partie : conception d'une architecture complète pour un client fictif qui souhaite « valoriser la donnée » et intégrer un LLM dans son application. Deuxième partie : déploiement d'un serveur MCP donnant à Mistral l'accès à une base de données cloud. Création de l'image Docker, publication sur Scaleway, déploiement du conteneur, création des accès à la base de données et utilisation du serveur MCP par Mistral. Infrastructure décrite avec Terraform.",
    tags: ["Scaleway", "Terraform", "Docker", "LLM", "MCP"],
  },
  {
    title: "Jeu de plateau complexe : Concordia",
    category: "Projet d'études",
    description:
      "Création du jeu de plateau Concordia en Python avec une interface graphique faite avec Pygame. Récupération des assets depuis une 'Object-Relational Database' Oracle, CI de vérification des conventions PEP8, tests unitaires pour les actions possibles.",
    tags: ["Python", "CI/CD", "Oracle"],
  },
  {
    title: "Comparaison de SGBD",
    category: "TP",
    description:
      "Utilisation de plusieurs SGBD pour les comparer et savoir s'en servir, savoir dans quel cas il faut privilégier l'un par rapport à l'autre.",
    tags: ["Neo4j", "KVLite", "Cassandra", "MongoDB"],
  },
];

function Projects() {
  return (
    <>
      <section className="space-y-3">
        <SectionTitle>Projets réalisés</SectionTitle>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-9">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <SectionTitle>Autres projets et TP</SectionTitle>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;
