import type { Project } from "../../types";
import Buton from "../ui/Buton";
import Etiket from "../ui/Etiket";

type ProjectCardProps = {
  project: Project;
};

const kartSiniflari = [
  "group flex h-full min-w-0 flex-col",
  "rounded-2xl border p-6",
  "border-kenarlik bg-yuzey",
  "transition-[border-color,box-shadow] duration-300",
  "hover:border-vurgu/60 hover:shadow-kart",
].join(" ");

const baslikSiniflari = [
  "mb-3 break-words text-xl font-bold",
  "text-metin transition-colors",
  "group-hover:text-vurgu",
].join(" ");

const aciklamaSiniflari = [
  "mb-6 flex-grow line-clamp-3",
  "text-sm leading-relaxed text-metin-ikincil",
].join(" ");

const etiketListesiSiniflari = [
  "mb-6 flex flex-wrap gap-2",
].join(" ");

const butonSiniflari = [
  "mt-auto w-full",
].join(" ");

export default function ProjectCard({ project }: ProjectCardProps) {
  const githubUrl = project.github_url?.trim();
  const teknolojiler = project.tech_stack ?? [];

  return (
    <article className={kartSiniflari}>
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
