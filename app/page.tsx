"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Experience = {
  role: string;
  organization: string;
  period: string;
  points: string[];
};

export default function Home() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light",
    );
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const navigation = [
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const skills = [
    "Data Analysis",
    "Python",
    "JavaScript",
    "Data Cleaning",
    "Data Visualization",
    "Communication",
    "Lesson Planning",
    "Problem Solving",
  ];

  const experiences: Experience[] = [
    {
      role: "Junior Python Data Analyst",
      organization: "Independent Practice Projects",
      period: "Portfolio Experience",
      points: [
        "Built Python scripts to clean and structure raw CSV datasets for analysis.",
        "Created summary reports and visual insights to highlight trends and outliers.",
        "Automated repetitive data preparation steps to improve speed and consistency.",
      ],
    },
    {
      role: "Teaching Associate",
      organization: "Academies and School",
      period: "2 Years",
      points: [
        "Delivered structured lessons and supported students with practical examples.",
        "Developed classroom material and guided students through step-by-step practice.",
        "Strengthened communication and mentoring skills through daily instruction.",
      ],
    },
  ];

  const services = [
    {
      title: "Data Analysis Support",
      description:
        "I convert raw data into clear, decision-ready insights using a structured analytical approach.",
    },
    {
      title: "Python Workflow Development",
      description:
        "I build Python-based workflows that reduce manual work and improve reporting reliability.",
    },
    {
      title: "Educational Mentoring",
      description:
        "With a teaching background, I explain technical concepts in simple and practical language.",
    },
  ];

  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 ambient-grid opacity-45" />
      <div className="pointer-events-none absolute -top-44 -left-32 -z-10 h-96 w-96 rounded-full bg-accent/25 blur-3xl animate-[float_8s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute top-64 -right-24 -z-10 h-80 w-80 rounded-full bg-highlight/25 blur-3xl animate-[float_10s_ease-in-out_infinite]" />

      <header className="sticky top-0 z-50 border-b border-edge/80 bg-canvas/90 shadow-[0_10px_30px_-24px_rgba(8,18,37,0.7)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-4 md:px-8">
          <a
            href="#home"
            className="font-display rounded-full border border-edge/60 bg-panel/80 px-4 py-2 text-lg tracking-tight shadow-sm transition hover:border-accent/40"
          >
            Farooq Abid
          </a>
          <nav className="flex items-center gap-1 overflow-x-auto rounded-full border border-edge/60 bg-panel/75 p-1.5 text-sm shadow-sm sm:text-base">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap rounded-full px-3 py-2 text-soft transition hover:bg-canvas hover:text-ink sm:px-4"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full border border-accent/35 bg-accent px-5 py-2.5 text-base font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:bg-accent/90"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-edge/70 bg-panel/85 px-4 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:border-accent/40"
          >
            {isDark ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main id="home" className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8">
        <section className="grid gap-12 py-16 lg:grid-cols-[1.35fr_1fr] lg:py-24">
          <div className="space-y-8">
            <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-sm font-semibold text-accent">
              Data Analyst | Python Specialist
            </span>
            <h1 className="font-display max-w-3xl text-3xl leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Data-focused work that is clear, practical, and useful.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-soft sm:text-[1.05rem]">
              My name is <strong>Farooq Abid</strong>, a final-year BSIT
              student with a strong interest in technology and problem-solving.
              I have developed solid skills in Python and JavaScript, which I
              use to build efficient and practical solutions. Alongside
              programming, I have a growing expertise in data analysis, allowing
              me to extract meaningful insights and support data-driven
              decision-making.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#experience"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:translate-y-[-2px]"
              >
                View Experience
              </a>
              <a
                href="#contact"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition hover:translate-y-[-2px]"
              >
                Contact Me
              </a>
            </div>
            <div className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="portfolio-card p-4">
                <p className="font-display text-2xl">2+</p>
                <p className="text-sm text-soft">Years in Teaching</p>
              </div>
              <div className="portfolio-card p-4">
                <p className="font-display text-2xl">BS-IT</p>
                <p className="text-sm text-soft">University Of Education</p>
              </div>
              <div className="portfolio-card p-4">
                <p className="font-display text-2xl">Python</p>
                <p className="text-sm text-soft">Automation and Analysis</p>
              </div>
              <div className="portfolio-card p-4">
                <p className="font-display text-2xl">Data</p>
                <p className="text-sm text-soft">Insight-Driven Work</p>
              </div>
            </div>
          </div>

          <div className="portfolio-card relative overflow-hidden p-6 sm:p-8">
            <div className="absolute top-4 right-4 rounded-full bg-highlight/20 px-3 py-1 text-xs font-medium text-soft">
              Profile Photo
            </div>
            <div className="relative mx-auto mt-8 w-full max-w-sm overflow-hidden rounded-3xl border border-edge/70 bg-panel">
              <Image
                src="/profile-placeholder.svg"
                alt="Farooq Abid profile placeholder"
                width={800}
                height={960}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-5 text-sm text-soft">
              Replace this image with your profile picture by updating{" "}
              <code>/public/profile-placeholder.svg</code> or changing the image
              path.
            </p>
          </div>
        </section>

        <section id="education" className="mb-8 md:mb-10">
          <div className="portfolio-card p-6 md:p-8">
            <h2 className="font-display section-title">Education</h2>
            <h3 className="font-display mt-4 text-2xl tracking-tight">
              University Of Education
            </h3>
            <p className="mt-3 text-lg text-soft">
              Bachelor&apos;s in Information Technology
            </p>
          </div>
        </section>

        <section id="experience" className="mb-8 md:mb-10">
          <div className="portfolio-card p-6 md:p-8">
            <h2 className="font-display section-title">Experience</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {experiences.map((experience) => (
                <article key={experience.role} className="portfolio-card p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl tracking-tight">
                      {experience.role}
                    </h3>
                    <span className="rounded-full border border-edge bg-panel px-3 py-1 text-xs font-semibold text-soft">
                      {experience.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {experience.organization}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-soft">
                    {experience.points.map((point) => (
                      <li key={point}>- {point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="mb-8 md:mb-10">
          <div className="portfolio-card p-6 md:p-8">
            <h2 className="font-display section-title">Skills</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-2xl border border-edge/80 bg-panel/80 px-4 py-3 text-center text-sm font-semibold text-ink transition hover:border-accent/45 hover:bg-canvas"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="mb-8 md:mb-10">
          <div className="portfolio-card p-6 md:p-8">
            <h2 className="font-display section-title">Services</h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl border border-edge/80 bg-panel/80 p-5 transition hover:border-accent/45 hover:bg-canvas"
                >
                  <h3 className="font-display text-2xl tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-soft">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mb-2 md:mb-4">
          <div className="portfolio-card p-5 md:p-6">
            <h2 className="font-display section-title">Contact</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:your-email@example.com"
                className="rounded-2xl border border-edge/80 bg-panel/70 px-5 py-4 transition hover:border-accent/50 hover:bg-canvas"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                  Email
                </p>
                <p className="mt-2 font-display text-lg tracking-tight text-ink">
                  your-email@example.com
                </p>
              </a>
              <a
                href="tel:+923001234567"
                className="rounded-2xl border border-edge/80 bg-panel/70 px-5 py-4 transition hover:border-accent/50 hover:bg-canvas"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-soft">
                  Phone
                </p>
                <p className="mt-2 font-display text-lg tracking-tight text-ink">
                  +92 300 1234567
                </p>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-edge/70 bg-panel/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-soft md:flex-row md:items-center md:justify-between md:px-8">
          <p>&copy; {new Date().getFullYear()} Farooq Abid. All rights reserved.</p>
          <p className="font-medium text-ink">
            Crafted with Next.js and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
