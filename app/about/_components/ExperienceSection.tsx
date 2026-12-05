import type { About_Experience } from "@prisma/client";
import FadeIn from "@/components/fadeIn";

const categories = [
  { value: "work", title: "Work Experience" },
  { value: "leadership", title: "Leadership & Activities" },
  { value: "awards", title: "Awards & Honors" },
] as const;

function startDateKey(text: string) {
  const date = text.match(/\b(\d{4})(?:[/-](1[0-2]|0?[1-9])(?!\d))?/);
  return date ? Number(date[1]) * 100 + Number(date[2] ?? 0) : 0;
}

export default function ExperienceSection({ experiences }: { experiences: About_Experience[] }) {
  if (experiences.length === 0) return null;

  const newestFirst = [...experiences].sort((a, b) =>
    startDateKey(b.year) - startDateKey(a.year) || a.role.localeCompare(b.role, "zh-Hant"),
  );

  return (
    <section aria-labelledby="about-experience" className="flex w-full flex-col gap-2 rounded-inner border border-primary/50 px-4 py-2 md:flex-row md:gap-8">
      <FadeIn className="shrink-0 border-b border-primary/50 pb-2 text-primary md:w-24 md:border-0 md:pb-0">
        <h2 id="about-experience" className="my-0 font-serif font-bold lg:my-2">Experience</h2>
      </FadeIn>
      <FadeIn className="min-w-0 grow">
        <div className="detail-text space-y-6 border-primary/50 pt-1 text-primary md:space-y-8 md:border-s md:ps-4 lg:pt-2">
          {categories.map(({ value, title }) => {
            const entries = newestFirst.filter(({ category }) => category === value);
            if (entries.length === 0) return null;

            return (
              <section key={value} className="space-y-2 md:ps-2">
                <h3 className="border-b border-primary/20 pb-2 font-serif text-base font-bold">{title}</h3>
                <ul className="space-y-2">
                  {entries.map(({ id, role, organization, description, year }) => (
                    <li key={id} className="space-y-1 rounded-inner py-1 transition-all duration-500 hover:translate-x-1 hover:bg-white/20 hover:pe-2 lg:py-2">
                      <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
                        <p className="font-bold">{role}</p>
                        {year.trim() && <p className="about-detail shrink-0 text-primary/80 md:text-end">{year}</p>}
                      </div>
                      {organization?.trim() && <p className="about-detail text-primary/90">{organization}</p>}
                      {description?.trim() && <p className="about-detail whitespace-pre-line text-primary/90">{description}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}
