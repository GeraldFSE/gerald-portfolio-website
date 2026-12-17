import { assetPath } from "@/lib/site"
import Image from "next/image"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

type Achievement = {
  title: string
  organisation: string
  date?: string
  result?: string
  image: string
  certificate?: string
}

const hackathons: Achievement[] = [
  {
    title: "BrainHack: Today I Learned – AI",
    organisation: "DSTA",
    date: "Jun 2026",
    result: "Novice Finalist",
    image: "/certificates/brainhack-til-ai-2026.png",
    certificate: "/certificates/brainhack-til-ai-2026.pdf",
  },
  {
    title: "TikTok TechJam",
    organisation: "TikTok APAC Early Careers",
    date: "2025",
    result: "Participant · 72-hour hackathon",
    image: "/certificates/tiktok-techjam-2025.png",
    certificate: "/certificates/tiktok-techjam-2025.pdf",
  },
  {
    title: "BrainHack: CODE_EXP",
    organisation: "DSTA · CODE4GOOD",
    date: "Jun 2025",
    result: "Participant",
    image: "/certificates/brainhack-code-exp-2025.png",
    certificate: "/certificates/brainhack-code-exp-2025.pdf",
  },
  {
    title: "Tinyfish Hackathon",
    organisation: "Tinyfish",
    image: "/certificates/tinyfish-placeholder.svg",
  },
]

const certifications: Achievement[] = [
  {
    title: "Analyzing and Visualizing Data with Power BI (SF)",
    organisation: "NTUC LearningHub",
    date: "Dec 2024",
    image: "/certificates/power-bi.png",
    certificate: "/certificates/power-bi.pdf",
  },
  {
    title: "CS50x: Introduction to Computer Science",
    organisation: "Harvard University · CS50",
    date: "Aug 2024",
    image: "/certificates/cs50x.png",
    certificate: "/certificates/cs50x.pdf",
  },
  {
    title: "AI for Industry: Foundations in AI",
    organisation: "AI Singapore",
    date: "Aug 2024",
    image: "/certificates/ai-foundations.png",
    certificate: "/certificates/ai-foundations.pdf",
  },
  {
    title: "AI for Industry: Literacy in AI",
    organisation: "AI Singapore",
    date: "Aug 2024",
    image: "/certificates/ai-literacy.png",
    certificate: "/certificates/ai-literacy.pdf",
  },
]

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-t border-text-secondary/10 scroll-mt-28">
      <FadeDown>
        <div className="mb-14">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Beyond the Classroom</h2>
          <h3 id="achievements-heading" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text-primary">Hackathons &amp; Certifications</h3>
        </div>
      </FadeDown>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10">
        {[
          { title: "Hackathons", entries: hackathons },
          { title: "Certifications", entries: certifications },
        ].map((group) => (
          <div key={group.title} className="min-w-0">
            <h4 className="text-2xl font-black tracking-tight text-text-primary mb-6">{group.title}</h4>
            <ul className="space-y-4">
              {group.entries.map((entry, index) => (
                <li key={entry.title}>
                  <FadeUp delay={index * 0.05}>
                    <article className="flex flex-col sm:flex-row gap-5 p-5 md:p-6 rounded-2xl border border-text-secondary/15 hover:bg-thirdary/30 transition-colors">
                      <div className="w-24 h-20 shrink-0 rounded-lg overflow-hidden bg-white border border-text-secondary/10 flex items-center justify-center">
                        <Image src={assetPath(entry.image)} alt={entry.certificate ? `${entry.title} certificate preview` : "Fish and code illustration"} width={96} height={80} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        {entry.date && <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary mb-2">{entry.date}</p>}
                        <h5 className="text-lg font-bold leading-snug text-text-primary">{entry.title}</h5>
                        <p className="text-sm text-text-secondary mt-2">{entry.organisation}</p>
                        {entry.result && <p className="text-sm font-semibold text-text-primary mt-3">{entry.result}</p>}
                        {entry.certificate && (
                          <a href={assetPath(entry.certificate)} target="_blank" rel="noopener noreferrer" aria-label={`View ${entry.title} certificate (opens in a new tab)`} className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-text-primary underline underline-offset-4 decoration-text-secondary/40 hover:decoration-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm">
                            View certificate <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </article>
                  </FadeUp>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
