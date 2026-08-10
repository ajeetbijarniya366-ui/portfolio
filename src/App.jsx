import React from "react";

const Port = () => {
  const projects = [
    {
      title: "CRM System",
      text: "A modern Customer Relationship Management system designed to help businesses manage customers, track interactions, organize customer data and streamline their daily workflow through a clean and responsive interface.",
      tech: "React.js • JavaScript • Tailwind CSS",
      link: "https://crm-system2.netlify.app/",
    },
    {
      title: "Food Wagon",
      text: "A modern food ordering website where users can search for food, explore popular items and restaurants, choose delivery or pickup, and browse different food categories through a responsive and user-friendly interface.",
      tech: "React.js • JavaScript • CSS",
      link: "https://food1222.netlify.app/",
    },
    {
      title: "Tic Tac Toe",
      text: "A simple and interactive Tic Tac Toe game built with a clean interface, turn-based gameplay and a restart option for an enjoyable user experience.",
      tech: "React.js • JavaScript • CSS",
      link: "https://tac123.netlify.app/",
    },
    {
      title: "Todo List",
      text: "A simple and interactive Todo List application that allows users to add and manage their daily tasks through a clean and easy-to-use interface.",
      tech: "React.js • JavaScript • CSS",
      link: "https://todolist9876.netlify.app/",
    },
    {
      title: "Construction & Consulting Website",
      text: "A professional business consulting website featuring services, case studies, team members, company information and contact sections with a clean and responsive user interface.",
      tech: "React.js • JavaScript • CSS",
      link: "https://construction987.netlify.app/",
    },
    {
      title: "Weather App",
      text: "A responsive weather application that provides weather information through a clean and simple interface. Users can easily check weather details in an easy-to-use design.",
      tech: "JavaScript • HTML • CSS",
      link: "https://weather-henna-one-24.vercel.app/",
      github: "https://github.com/ajeetbijarniya366-ui/weather",
    },
    {
      title: "The Fashion",
      text: "A modern fashion e-commerce website featuring trending styles, premium-quality products, shopping sections and a clean responsive interface.",
      tech: "React.js • JavaScript • CSS",
      link: "https://selling12.netlify.app/",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Git & GitHub",
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">

      {/* ================= ANIMATION STYLES ================= */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-18px);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(34,211,238,0.10);
          }
          50% {
            box-shadow: 0 0 55px rgba(34,211,238,0.25);
          }
        }

        @keyframes gradientMove {
          0% {
            transform: translateX(-10%) translateY(-10%);
          }
          50% {
            transform: translateX(10%) translateY(10%);
          }
          100% {
            transform: translateX(-10%) translateY(-10%);
          }
        }

        .fade-up {
          animation: fadeUp 0.9s ease-out both;
        }

        .float-animation {
          animation: float 4s ease-in-out infinite;
        }

        .glow-animation {
          animation: pulseGlow 3s ease-in-out infinite;
        }

        .gradient-animation {
          animation: gradientMove 8s ease-in-out infinite;
        }

        .delay-1 {
          animation-delay: 0.15s;
        }

        .delay-2 {
          animation-delay: 0.3s;
        }

        .delay-3 {
          animation-delay: 0.45s;
        }

        .delay-4 {
          animation-delay: 0.6s;
        }
      `}</style>

      {/* ================= BACKGROUND GLOW ================= */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="gradient-animation absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="gradient-animation absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* ================= NAVBAR ================= */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a
            href="#home"
            className="text-2xl font-bold transition duration-300 hover:scale-105"
          >
            Ajeet Bijarniya<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden gap-8 md:flex">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Resume", "#resume"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="relative text-gray-300 transition duration-300 hover:text-cyan-400"
              >
                {name}
                <span className="absolute -bottom-2 left-0 h-0.5 w-0 bg-cyan-400 transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-lg bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-cyan-400/40"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative flex min-h-screen items-center px-6 pb-16 pt-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          {/* HERO TEXT */}
          <div className="fade-up">

            <p className="mb-4 text-lg font-medium text-cyan-400">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Ajeet
              <span className="mt-2 block text-cyan-400">
                Frontend Developer
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
              I create modern, responsive and user-friendly websites using
              React.js, JavaScript, HTML, CSS and Tailwind CSS.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-cyan-300 hover:shadow-cyan-400/40"
              >
                View Projects ↗
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                Contact Me
              </a>

            </div>
          </div>

          {/* PROFILE CIRCLE */}
          <div className="fade-up delay-2 flex justify-center">

            <div className="float-animation relative flex h-72 w-72 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/5 glow-animation md:h-96 md:w-96">

              <div className="absolute inset-5 rounded-full border border-dashed border-cyan-400/30" />

              <div className="flex h-56 w-56 items-center justify-center rounded-full border border-cyan-400/40 bg-slate-900 text-6xl font-bold text-cyan-400 shadow-2xl shadow-cyan-400/10 md:h-72 md:w-72">
                AJ
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="border-t border-slate-800/70 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">

          <div className="fade-up">
            <p className="text-center text-cyan-400">
              About Me
            </p>

            <h2 className="mt-2 text-center text-4xl font-bold">
              Who I Am
            </h2>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-black/20 backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40">

            <p className="text-lg leading-8 text-gray-400">
              I am a passionate Frontend Developer who enjoys building
              modern and responsive web applications. I focus on creating
              clean user interfaces and smooth user experiences.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-400">
              I work with React.js, JavaScript, HTML, CSS, Tailwind CSS
              and Git/GitHub to build real-world projects.
            </p>

          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section
        id="skills"
        className="border-t border-slate-800/70 bg-slate-900/40 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <div className="fade-up">
            <p className="text-center text-cyan-400">
              My Skills
            </p>

            <h2 className="mt-2 text-center text-4xl font-bold">
              Technologies
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">

            {skills.map((skill, index) => (
              <div
                key={skill}
                className={`fade-up delay-${(index % 4) + 1} cursor-default rounded-xl border border-slate-800 bg-slate-950 p-6 text-center font-semibold transition duration-500 hover:-translate-y-3 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-400/5 hover:text-cyan-400 hover:shadow-xl hover:shadow-cyan-400/10`}
              >
                {skill}
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        className="border-t border-slate-800/70 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <div className="fade-up">
            <p className="text-center text-cyan-400">
              My Work
            </p>

            <h2 className="mt-2 text-center text-4xl font-bold">
              Projects
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`fade-up delay-${(index % 4) + 1} group rounded-2xl border border-slate-800 bg-slate-900/80 p-7 shadow-xl shadow-black/10 backdrop-blur transition duration-500 hover:-translate-y-3 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-400/10`}
              >

                {/* PROJECT ICON */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-400/10 text-xl font-bold text-cyan-400 transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950">
                  {"</>"}
                </div>

                <h3 className="text-xl font-bold transition duration-300 group-hover:text-cyan-400">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {project.text}
                </p>

                <p className="mt-5 text-sm text-cyan-400">
                  {project.tech}
                </p>

                {/* BUTTONS */}
                <div className="mt-6 flex flex-wrap gap-3">

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/30"
                  >
                    View Project ↗
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-700 px-5 py-2.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
                    >
                      GitHub ↗
                    </a>
                  )}

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= RESUME ================= */}
      <section
        id="resume"
        className="border-t border-slate-800/70 bg-slate-900/40 px-6 py-24"
      >
        <div className="mx-auto max-w-4xl text-center fade-up">

          <p className="text-cyan-400">
            Resume
          </p>

          <h2 className="mt-2 text-4xl font-bold">
            My Resume
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Download my resume to learn more about my education,
            skills, projects and experience.
          </p>

          <a
            href="/resume.pdf"
            download="Ajeet-Bijarniya-Resume.pdf"
            className="mt-8 inline-block rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-cyan-300 hover:shadow-cyan-400/40"
          >
            Download Resume ↓
          </a>

        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="border-t border-slate-800/70 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">

          <div className="fade-up">
            <p className="text-center text-cyan-400">
              Contact Me
            </p>

            <h2 className="mt-2 text-center text-4xl font-bold">
              Let's Work Together
            </h2>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">

            {/* CONTACT INFO */}
            <div className="fade-up">

              <h3 className="text-2xl font-bold">
                Get In Touch
              </h3>

              <p className="mt-4 leading-8 text-gray-400">
                If you have a project, job opportunity or collaboration
                idea, feel free to contact me.
              </p>

              <div className="mt-8 space-y-5">

                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
                  <p className="text-sm text-gray-500">
                    Email
                  </p>

                  <a
                    href="mailto:ajeetbijarniya366@gmail.com"
                    className="mt-1 inline-block text-lg transition hover:text-cyan-400"
                  >
                    ajeetbijarniya366@gmail.com
                  </a>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
                  <p className="mt-1 text-lg">
                      Mansarovar, Jaipur, India
                         </p>

                </div>

              </div>
            </div>

            {/* FORM */}
            <form
              className="fade-up delay-2 space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-white outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-400/10 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-cyan-400/30"
              >
                Send Message ↗
              </button>

            </form>

          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-800/70 py-8 text-center">

        <p className="text-gray-400">
          © 2026 Ajeet. All Rights Reserved.
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Built with React.js & Tailwind CSS
        </p>

      </footer>

    </div>
  );
};

export default Port;