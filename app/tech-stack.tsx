"use client"
import { assetPath } from "@/lib/site"
import Image from "next/image"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

export default function TechStack() {
  return (
    <section id="techstack" className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10 overflow-hidden">
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Skills & Tools</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">My Tech Stack</h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {techCategories.map((category, idx) => (
          <div key={idx} className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
            <div className="md:w-1/3">
              <FadeDown delay={idx * 0.1}>
                <h4 className="text-2xl font-black text-text-primary tracking-tight mb-2">{category.title}</h4>
                <p className="text-text-secondary font-medium text-sm">{category.description}</p>
              </FadeDown>
            </div>
            <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
              {category.technologies.map((tech, techIdx) => (
                <FadeUp key={techIdx} delay={idx * 0.1 + techIdx * 0.05}>
                  <div className="group flex flex-col items-center justify-center p-6 bg-thirdary/20 hover:bg-thirdary/50 border border-text-secondary/10 hover:border-text-primary/50 rounded-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                    <div className="w-12 h-12 mb-4 transition-colors flex items-center justify-center pointer-events-none">
                      <Image
                        src={assetPath(tech.svg)}
                        alt={`${tech.name} icon`}
                        width={48}
                        height={48}
                        loading="lazy"
                        className={`w-full h-full object-contain tech-icon-img ${tech.monochrome ? "tech-icon-monochrome" : ""}`}
                      />
                    </div>
                    <span className="text-sm font-bold text-text-primary text-center">{tech.name}</span>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const techCategories = [
  {
    "title": "Languages",
    "description": "Languages I use across coursework, research, and projects.",
    "technologies": [
      {
        "name": "Python",
        "svg": "/icons/python.svg",
        "monochrome": false
      },
      {
        "name": "Java",
        "svg": "/icons/java.svg",
        "monochrome": false
      },
      {
        "name": "TypeScript",
        "svg": "/icons/typescript.svg",
        "monochrome": false
      },
      {
        "name": "JavaScript",
        "svg": "/icons/javascript.svg",
        "monochrome": false
      },
      {
        "name": "SQL",
        "svg": "/icons/sql.svg",
        "monochrome": false
      }
    ]
  },
  {
    "title": "Frontend & App Development",
    "description": "Interfaces for web, mobile, and desktop apps.",
    "technologies": [
      {
        "name": "React",
        "svg": "/icons/react.svg",
        "monochrome": false
      },
      {
        "name": "Next.js",
        "svg": "/icons/nextjs.svg",
        "monochrome": true
      },
      {
        "name": "React Native",
        "svg": "/icons/react.svg",
        "monochrome": false
      },
      {
        "name": "Expo",
        "svg": "/icons/expo.svg",
        "monochrome": true
      },
      {
        "name": "Tailwind CSS",
        "svg": "/icons/tailwindcss.svg",
        "monochrome": false
      },
      {
        "name": "HTML",
        "svg": "/icons/html.svg",
        "monochrome": false
      },
      {
        "name": "CSS",
        "svg": "/icons/css.svg",
        "monochrome": false
      },
      {
        "name": "JavaFX",
        "svg": "/icons/javafx.png",
        "monochrome": false
      },
      {
        "name": "React Flow",
        "svg": "/icons/reactflow.svg",
        "monochrome": false
      }
    ]
  },
  {
    "title": "Backend & Databases",
    "description": "Tools for APIs, data storage, and real-time updates.",
    "technologies": [
      {
        "name": "Flask",
        "svg": "/icons/flask.svg",
        "monochrome": true
      },
      {
        "name": "Firebase",
        "svg": "/icons/firebase.svg",
        "monochrome": false
      },
      {
        "name": "SQLite",
        "svg": "/icons/sqlite.svg",
        "monochrome": false
      },
      {
        "name": "Redis",
        "svg": "/icons/redis.svg",
        "monochrome": false
      }
    ]
  },
  {
    "title": "AI & Data",
    "description": "Tools for machine learning, AI features, and data analysis.",
    "technologies": [
      {
        "name": "Gymnasium",
        "svg": "/icons/gymnasium.svg",
        "monochrome": true
      },
      {
        "name": "OpenAI API",
        "svg": "/icons/openai.svg",
        "monochrome": true
      },
      {
        "name": "Power BI",
        "svg": "/icons/powerbi.svg",
        "monochrome": false
      }
    ]
  },
  {
    "title": "Developer Tools & Testing",
    "description": "Tools for version control, collaboration, and testing.",
    "technologies": [
      {
        "name": "Git",
        "svg": "/icons/git.svg",
        "monochrome": false
      },
      {
        "name": "GitHub",
        "svg": "/icons/github.svg",
        "monochrome": true
      },
      {
        "name": "Vitest",
        "svg": "/icons/vitest.svg",
        "monochrome": false
      },
      {
        "name": "JUnit",
        "svg": "/icons/junit.svg",
        "monochrome": false
      }
    ]
  }
]
