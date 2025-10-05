import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-indigo-950/40 dark:via-background dark:to-violet-950/30" />
        <div className="container py-16 sm:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
                Career Skill Mapper
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Map roles to skills, assess gaps, and build personalized growth plans for your team or yourself.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/assessments">Start Assessment</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/matrix">View Skill Matrix</Link>
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-semibold text-white">✓</span>
                  Role-based maps
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-[10px] font-semibold text-white">✓</span>
                  Gap analysis
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-600 text-[10px] font-semibold text-white">✓</span>
                  Growth plans
                </div>
              </div>
            </div>
            <div className="rounded-xl border bg-card p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Sample Skill Matrix</div>
                  <div className="text-xs text-muted-foreground">Frontend Engineer</div>
                </div>
                <div className="text-xs text-muted-foreground">Proficiency</div>
              </div>
              <div className="mt-4 grid gap-3">
                {[
                  { name: "React", level: 90, color: "from-indigo-500 to-indigo-600" },
                  { name: "TypeScript", level: 80, color: "from-sky-500 to-sky-600" },
                  { name: "Testing", level: 65, color: "from-emerald-500 to-emerald-600" },
                  { name: "Accessibility", level: 50, color: "from-violet-500 to-violet-600" },
                ].map((skill) => (
                  <div key={skill.name} className="">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-md border bg-muted/30 p-4 text-sm">
                Gap focus: Improve Testing and Accessibility to reach Senior level.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Purpose-built for careers</h2>
          <p className="mt-3 text-muted-foreground">
            Whether you&apos;re an individual or an organization, Career Skill Mapper helps you define competencies and track progress with clarity.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Role-based frameworks",
              desc: "Define role expectations and map them to skill levels for transparent growth.",
            },
            {
              title: "Gap analysis",
              desc: "Identify skill gaps instantly with visual dashboards and actionable insights.",
            },
            {
              title: "Personalized plans",
              desc: "Build learning paths and track progress towards role readiness.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 text-white">★</div>
              <h3 className="mt-4 text-lg font-medium">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
