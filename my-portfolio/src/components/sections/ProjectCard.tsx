import type { Project } from "../../types";
import Buton from "../ui/Buton";
import Etiket from "../ui/Etiket";

type ProjectCardProps = {
  project: Project;
  sira: number;
};

const kartSiniflari = [
  "group flex h-full min-w-0 flex-col rounded-kose",
  "p-6",
  "border border-kenarlik bg-yuzey",
  "transition-colors duration-300",
  "hover:border-vurgu/60",
].join(" ");

const siraSiniflari = [
  "mb-2",
  "text-vurgu",
  "font-mono text-xs",
].join(" ");

const baslikSiniflari = [
  "min-w-0",
  "mb-3",
  "text-metin",
  "break-words text-xl font-semibold",
  "transition-colors group-hover:text-vurgu",
].join(" ");

const aciklamaSiniflari = [
  "flex-grow",
  "mb-6",
  "text-metin-ikincil",
  "line-clamp-3 text-sm leading-relaxed",
].join(" ");

const etiketListesiSiniflari = [
  "flex flex-wrap",
  "mb-6 gap-2",
].join(" ");

const butonSiniflari = [
  "min-h-11 w-full",
  "mt-auto",
].join(" ");

export default function ProjectCard({ project, sira }: ProjectCardProps) {
  const githubUrl = project.github_url?.trim();
  const teknolojiler = project.tech_stack ?? [];
  const siraNumarasi = String(sira).padStart(2, "0");

  return (
    <article className={kartSiniflari}>
      <span
        aria-hidden="true"
        className={siraSiniflari}
      >
        {siraNumarasi}
      </span>

      <h3 className={baslikSiniflari}>{project.title}</h3>

      <p className={aciklamaSiniflari}>{project.description}</p>

      {teknolojiler.length > 0 ? (
        <div className={etiketListesiSiniflari}>
          {teknolojiler.map((teknoloji, indeks) => (
            <Etiket key={`${teknoloji}-${indeks}`}>{teknoloji}</Etiket>
          ))}
        </div>
      ) : null}

      {githubUrl ? (
        <Buton
          href={githubUrl}
          varyant="ikincil"
          className={butonSiniflari}
          aria-label={`${project.title} - GitHub Repo`}
        >
          GitHub Repo
        </Buton>
      ) : null}
    </article>
  );
}
