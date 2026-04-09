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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    <div className="relative isolate overflow-x-clip overflow-y-visible">
      <div className="pointer-events-none absolute inset-0 -z-10 ambient-grid opacity-45" />
      <div className="pointer-events-none absolute -top-32 -left-24 -z-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl animate-[float_8s_ease-in-out_infinite] sm:-top-44 sm:-left-32 sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute top-64 -right-16 -z-10 h-64 w-64 rounded-full bg-highlight/25 blur-3xl animate-[float_10s_ease-in-out_infinite] sm:-right-24 sm:h-80 sm:w-80" />

      <header className="sticky top-0 z-50 w-full border-b border-edge/80 bg-canvas/90 pt-[max(env(safe-area-inset-top),0px)] shadow-[0_10px_30px_-24px_rgba(8,18,37,0.7)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 [padding-left:max(env(safe-area-inset-left),1rem)] [padding-right:max(env(safe-area-inset-right),1rem)] md:px-8 md:py-4">
          <a
            href="#home"
            className="font-display shrink-0 rounded-full border border-edge/60 bg-panel/80 px-4 py-2.5 text-sm font-semibold tracking-tight shadow-sm transition hover:border-accent/40 sm:text-base md:px-5 md:text-lg"
          >
            Farooq Abid
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden flex-1 items-center justify-center md:flex">
            <div className="flex items-center gap-1.5 rounded-full border border-edge/60 bg-panel/75 p-1.5 shadow-sm">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-full px-5 py-2 text-sm font-medium text-soft transition hover:bg-canvas hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 items-center justify-center rounded-full border border-edge/70 bg-panel/85 px-4 text-xs font-semibold text-ink shadow-sm transition hover:border-accent/40 md:h-11 md:px-5 md:text-sm"
              aria-label="Toggle Theme"
            >
              {isDark ? "Light" : "Dark"}
            </button>
            <a
              href="#contact"
              className="hidden h-11 items-center justify-center rounded-full border border-accent/35 bg-accent px-6 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:bg-accent/90 md:flex"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-10 items-center justify-center rounded-full border border-edge/70 bg-panel/85 px-4 text-xs font-semibold text-ink shadow-sm transition hover:border-accent/40 md:hidden"
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full w-full border-b border-edge/80 bg-canvas/95 px-4 py-4 pb-6 shadow-xl backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-sm flex-col gap-2">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full rounded-2xl p-4 text-center text-base font-medium text-ink transition hover:bg-panel hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 block w-full rounded-2xl bg-accent p-4 text-center text-base font-semibold text-white transition hover:bg-accent/90"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="home" className="mx-auto w-full max-w-6xl px-3 pb-16 md:px-8 md:pb-20">
        <section className="grid gap-8 py-10 md:gap-12 md:py-16 lg:grid-cols-[1.35fr_1fr] lg:py-24">
          <div className="space-y-6 md:space-y-8">
            <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent sm:px-4 sm:text-sm">
              Data Analyst | Python Specialist
            </span>
            <h1 className="font-display max-w-3xl text-2xl leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Data-focused work that is clear, practical, and useful.
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-soft sm:text-[1.05rem] sm:leading-8">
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
                className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas transition hover:translate-y-[-2px] max-[390px]:w-full max-[390px]:text-center"
              >
                View Experience
              </a>
              <a
                href="#contact"
                className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-canvas transition hover:translate-y-[-2px] max-[390px]:w-full max-[390px]:text-center"
              >
                Contact Me
              </a>
            </div>
            <div className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="portfolio-card p-3 sm:p-4">
                <p className="font-display text-2xl">2+</p>
                <p className="text-sm text-soft">Years in Teaching</p>
              </div>
              <div className="portfolio-card p-3 sm:p-4">
                <p className="font-display text-2xl">BS-IT</p>
                <p className="text-sm text-soft">University Of Education</p>
              </div>
              <div className="portfolio-card p-3 sm:p-4">
                <p className="font-display text-2xl">Python</p>
                <p className="text-sm text-soft">Automation and Analysis</p>
              </div>
              <div className="portfolio-card p-3 sm:p-4">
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
                <article key={experience.role} className="portfolio-card min-w-0 p-5 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-display text-xl tracking-tight sm:text-2xl">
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
                  className="rounded-2xl border border-edge/80 bg-panel/80 p-4 transition hover:border-accent/45 hover:bg-canvas sm:p-5"
                >
                  <h3 className="font-display text-xl tracking-tight sm:text-2xl">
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
                <p className="mt-2 break-all font-display text-base tracking-tight text-ink sm:text-lg">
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
                <p className="mt-2 font-display text-base tracking-tight text-ink sm:text-lg">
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
