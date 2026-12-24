import Exp from "./Exp.tsx";
import Intro from "./Intro.tsx";
import Projects from "./Projects.tsx";

function Home() {
  return (
    <main className="mx-auto max-w-[90rem] space-y-16 px-5 py-10 md:px-16 md:py-16 lg:px-25">
      <Intro />
      <Projects />
      <Exp />
    </main>
  );
}

export default Home;
