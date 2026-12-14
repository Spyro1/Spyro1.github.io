import { Card } from "~/components/ui/card";
import { skills } from "~/data/profile";
import { useContent } from "~/i18n";
import { Section } from "./section";

export function Skills() {
  const { lang, t } = useContent();

  return (
    <Section id="skills" title={t.skills.heading}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => (
          <Card key={category.id} title={t.skills.categories[category.id]}>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((skill) => {
                const name = typeof skill === "string" ? skill : skill[lang];
                return (
                  <li key={name} className="border border-line bg-gray-op px-2.5 py-1 text-sm text-white">
                    {name}
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
