import { Fragment } from "react";
import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CardLink } from "@/components/ui/CardLink";
import { BookOpen } from "lucide-react";

export function Publications() {
  const { publications, personal } = portfolioData;

  return (
    <Section id="publications">
      <SectionHeading>Publications</SectionHeading>
      <div className="grid grid-cols-1 gap-6">
        {publications.map((pub) => (
          <div
            key={pub.title}
            className="flex flex-col bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="text-accent-red shrink-0 mt-1" aria-hidden="true">
                <BookOpen size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-foreground leading-tight mb-2">
                  {pub.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  {pub.authors.map((author, i) => (
                    <Fragment key={author}>
                      {i > 0 && ", "}
                      {author === personal.name ? (
                        <span className="font-semibold text-foreground">{author}</span>
                      ) : (
                        author
                      )}
                    </Fragment>
                  ))}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mb-6 text-sm text-muted-foreground border-t border-border">
              <span>
                <span className="font-medium italic">{pub.venue}</span>, {pub.details}
              </span>
              <span className="bg-muted px-2 py-1 rounded-md shrink-0">{pub.year}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <CardLink href={pub.paperUrl}>View Paper</CardLink>
              <CardLink href={pub.certificateUrl}>View Certificate</CardLink>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
