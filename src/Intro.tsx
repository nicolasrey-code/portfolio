import { useEffect, useState } from "react";
import { BiCheck, BiCopy, BiLink } from "react-icons/bi";
import photo from "./assets/photo_CV_studio.webp";

const email = "nicolas.rey1@hotmail.com";
const [user, domain] = email.split("@");

const links = [
  { label: "GitHub", href: "https://github.com/nicolasrey-code" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nicolas-rey-6a82871b3/",
  },
];

function Intro() {
  const [copyStatus, setCopyStatus] = useState<"default" | "copied" | "error">(
    "default",
  );

  useEffect(() => {
    if (copyStatus === "default") return;
    const timer = setTimeout(() => setCopyStatus("default"), 2000);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section className="flex flex-col gap-10 lg:flex-row lg:justify-between">
      <div className="space-y-5 lg:w-1/2">
        <h1 className="font-display text-headline font-bold lg:text-display">
          Étudiant en informatique, je cherche un stage de 13 semaines dès fin
          mars 2027
        </h1>
        <p className="text-body">
          Actuellement en 3e année de BUT Informatique à l'IUT de Gradignan, je
          veux m'investir dans un maximum de domaines. Je suis à l'aise en web
          et je suis curieux de data et cloud. Si vous êtes intéressé,
          contactez-moi&nbsp;!
        </p>
        <div className="flex flex-wrap gap-3.5">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="btn btn-outline flex items-center gap-2 text-small"
            >
              {label} <BiLink />
            </a>
          ))}
        </div>
      </div>

      <div className="card grid grid-cols-6 gap-y-4 p-5 sm:p-7 lg:w-2/5 lg:self-start">
        <img
          src={photo}
          alt="Photo de Nicolas Rey souriant"
          width={288}
          height={287}
          className="col-span-2 size-20 rounded-md sm:size-24"
        />
        <div className="col-span-4 flex flex-col justify-center pl-3 xl:pl-0">
          <p className="font-display text-subhead font-semibold">Nicolas Rey</p>
          <p className="font-display text-caption font-light">
            Troisième année de BUT Informatique
          </p>
        </div>
        <hr className="col-span-full text-line" />
        <dl className="col-span-full space-y-4">
          <div className="flex justify-between gap-3">
            <dt className="font-display text-caption font-light">
              LOCALISATION
            </dt>
            <dd className="text-small">Bordeaux-Bergerac</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="font-display text-caption font-light">FORMATION</dt>
            <dd className="text-small">IUT de Gradignan</dd>
          </div>
        </dl>
        <div className="col-span-full flex items-center justify-between gap-2 rounded-sm border border-line bg-muted px-3 py-2">
          <a
            href={`mailto:${email}`}
            className="min-w-0 font-display text-label wrap-anywhere hover:underline"
          >
            {user}@<wbr />
            {domain}
          </a>
          <div className="flex shrink-0 items-center gap-2">
            <span role="status" className="text-caption text-brand">
              {copyStatus === "copied" && "Copié !"}
              {copyStatus === "error" && "Échec"}
            </span>
            <button
              type="button"
              aria-label="Copier l'email"
              onClick={copyEmail}
              className="btn btn-outline"
            >
              {copyStatus === "copied" ? <BiCheck /> : <BiCopy />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Intro;
