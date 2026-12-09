import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'

const GH = 'https://github.com/mrtsrihari/'
const LINKEDIN = 'https://www.linkedin.com/in/mrtsrihari'
const EMAIL = 'srihari.t2025aiml@sece.ac.in'

/* Projects shown as the hero's book covers */
const BOOKS: NonNullable<EliasProps['books']> = [
  {
    label: 'Flagship project',
    title: 'ExamForge AI',
    coverLines: ['Exam', 'Forge', 'AI'],
    topics: ['React', 'FastAPI', 'LangChain'],
    art: 'lamp',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'The problem',
    chapterTitle: '10 hours to 30 seconds',
    text: 'Setting one exam paper took teachers a full day. ExamForge hands the syllabus to a team of AI agents that map topics, remove duplicate questions and print a ready PDF in under 30 seconds.'
  },
  {
    label: 'Smart India Hackathon',
    title: 'OIL SIF Sentinel',
    coverLines: ['Oil', 'SIF', 'Senti-', 'nel'],
    topics: ['Python', 'FastAPI', 'pgvector'],
    art: 'path',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Built for',
    chapterTitle: 'Oil India Limited',
    text: 'Near-miss reports are long, free-text and easy to skim past. Sentinel reads them, flags the ones that hint at a serious injury and maps each one to the IOGP Life-Saving Rules.'
  },
  {
    label: 'SIH 2026 · Live',
    title: 'Ulavar Paalam',
    coverLines: ['Ulavar', 'Paalam'],
    topics: ['Next.js', 'TypeScript', 'AI'],
    art: 'sunrise',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'A bridge for',
    chapterTitle: 'farmers and buyers',
    text: 'Ulavar Paalam matches farmers with buyers, pools small loads into shared cargo and plans delivery routes, so a single farmer can sell beyond the local market.'
  },
  {
    label: 'Special Recognition',
    title: 'AERIS-C2',
    coverLines: ['AERIS', 'C2'],
    topics: ['Next.js', 'Python', 'FastAPI'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'DRESTEIN ’26',
    chapterTitle: 'Eyes on the coast',
    text: 'A drone and coastal surveillance console: live telemetry, altitude geofences drawn on the map, and an alert log that keeps the evidence for every warning.'
  }
]

const EXPERIENCE = [
  { role: 'Co-Founder, Technology & Product', org: 'BTOC Solution', href: 'https://btocsolution.com/', when: 'Sep 2026 – now', text: 'Started an engineering company with two partners across software, hardware, 3D printing and defence work. Built our 11-page Next.js site with a clickable circuit board, a draggable 3D model and full SEO.' },
  { role: 'Founder', org: 'Seyal.net', href: 'https://seyal-nine.vercel.app/', when: 'Now', text: 'A freelance studio for websites, UI/UX and branding. Clients include Nithyam Divyam Spices, Galaxy Health, Agazhvan, Pawlytics and Varnam.' },
  { role: 'AI Web Development & Data Analyst Intern', org: 'InAmigos Foundation', when: '2026', text: 'Built MERN stack features and Power BI dashboards.' },
  { role: 'Cloud Computing Intern', org: 'CodeAlpha', when: '2026', text: 'Deployed apps and services on AWS, Google Cloud and Firebase.' },
  { role: 'Data Analyst (virtual)', org: 'Tata GenAI Data Analytics', when: '2026', text: 'Exploratory analysis and executive dashboards in Excel and Power BI.' }
]

const MORE_PROJECTS = [
  { name: 'ExamForge AI', stack: 'React · FastAPI · LangChain · Redis · Docker', text: 'AI agents turn a syllabus into a finished question paper in under 30 seconds.', links: [['GitHub', GH + 'examforge-ai']] },
  { name: 'OIL SIF Sentinel', stack: 'Python · FastAPI · PostgreSQL · pgvector', text: 'Flags serious-injury warning signs in Oil India near-miss reports (SIH).', links: [['GitHub', GH + 'sih26165-backend']] },
  { name: 'Ulavar Paalam', stack: 'Next.js · TypeScript', text: 'Farmer–buyer marketplace with shared cargo and route planning.', links: [['Live', 'https://ulavar-paalam.vercel.app/'], ['GitHub', GH + 'ulavar-paalam']] },
  { name: 'AERIS-C2', stack: 'Next.js · TypeScript · FastAPI', text: 'Drone and coastal surveillance console with geofencing and an alert log.', links: [['GitHub', GH + 'AERIS-C2']] },
  { name: 'Q-Swarm RL', stack: 'Python · Qiskit · PyTorch', text: 'Tests small quantum circuits for drone-swarm pathfinding without GPS (Q-Hack India 2026).', links: [['GitHub', GH + 'q-swarm']] },
  { name: 'Permit to Work', stack: 'Next.js · Drizzle · PostgreSQL', text: 'Four-role approval flow for industrial work permits with QR checks and a locked audit log.', links: [['Live', 'https://webdevelop-intern.vercel.app/'], ['GitHub', GH + 'webdevelop-intern']] },
  { name: 'NeuroLearn & Sepsis-AI', stack: 'Python · OpenCV · XGBoost', text: 'A learning aid for neurodivergent students, and ICU sepsis prediction with 95%+ recall.', links: [['NeuroLearn', GH + 'neurolearn'], ['Sepsis-AI', GH + 'sepsis-ai']] },
  { name: 'GrievanceTrack & FilmJury', stack: 'Java 21 · Spring Boot · MySQL', text: 'Grievance tracking with SLA escalation, and a contest scoring backend with live leaderboards.', links: [['GrievanceTrack', GH + 'GrievanceTrack'], ['FilmJury', GH + 'FilmJury']] }
]

const AWARDS = [
  ['1st', 'Freshathon 2026', 'Cloud computing project expo, SECE'],
  ['1st', 'Createathon 2025', 'GDG On Campus web design contest'],
  ['1st', 'FIESTAA ’26', 'Paper presentation, KPR Institute'],
  ['1st', 'Freshwarite 2025', 'Webcrafter Technical Club, SECE'],
  ['2nd', 'Intellina 2K26', 'Ideathon, CIT Coimbatore'],
  ['Runner-up', 'IEEE TechSphere ’26', 'Startup idea, Woxsen University'],
  ['Special', 'DRESTEIN ’26 Megathon', 'Saveetha Engineering College'],
  ['Top 50', 'FixForward Hackathon', 'Out of 2,500 teams'],
  ['93/100', 'NPTEL', 'Incubation & Entrepreneurship']
]

const SKILLS = [
  ['Languages', 'Python, Java, TypeScript, JavaScript, C'],
  ['Web', 'React, Next.js, Tailwind CSS, Node.js, Express, FastAPI, Spring Boot'],
  ['AI / ML', 'PyTorch, XGBoost, LangChain, FAISS, OpenCV, YOLO, Qiskit'],
  ['Data & Cloud', 'PostgreSQL, MongoDB, Redis, Firebase, AWS, Google Cloud, Docker, Vercel']
]

function Eyebrow({ children }: { children: string }) {
  return <p className='font-ea-mono text-ea-accent mb-4 text-xs tracking-[0.2em] uppercase'>{children}</p>
}

function Title({ children }: { children: string }) {
  return <h2 className='font-ea-display text-ea-ink mb-10 text-[clamp(40px,7vw,88px)] leading-[0.9] font-black tracking-[-0.03em] uppercase'>{children}</h2>
}

export default function App() {
  return (
    <div className='bg-ea-page text-ea-ink font-ea-sans ea-site'>
      <Elias
        brand={{ name: 'Srihari', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'About', href: '#about' }
          ],
          right: [
            { label: 'Projects', href: '#projects' },
            { label: 'Awards', href: '#awards' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Now building', detail: 'BTOC Solution' }}
        name={{ first: 'Sri', last: 'Hari' }}
        intro={{
          roles: ['Full-stack developer', 'AI engineer', 'Co-founder'],
          headline: ['Code and AI', 'for problems that', 'actually matter.'],
          description:
            'AI & ML student at Sri Eshwar College of Engineering, Coimbatore. I build web apps and AI backends, and co-run an engineering startup.'
        }}
        portrait={{ src: '/portrait.webp', width: 1164, height: 1455, alt: 'Srihari T in a black blazer and white shirt' }}
        books={BOOKS}
        bookCard={{ href: '#projects', open: 'Open', close: 'Close and show the next project', folio: '1' }}
        letter={{
          eyebrow: 'A letter to tomorrow',
          greeting: 'Dear tomorrow,',
          stamp: 'Seal & send',
          postmark: 'Coimbatore',
          seal: 'S',
          sealing: 'Sealed for tomorrow',
          messages: [
            'I will turn BTOC Solution’s ideas into products people actually use.',
            'I will build AI that helps farmers, students and safety teams, not just demos.',
            'I will ship something every month and put the code on GitHub.',
            'I will keep entering hackathons and learn as much from losing as from winning.'
          ],
          counter: 'Letter'
        }}
        socialLinks={[
          { label: 'LinkedIn', href: LINKEDIN },
          { label: 'GitHub', href: 'https://github.com/mrtsrihari' },
          { label: 'BTOC', href: 'https://btocsolution.com/' }
        ]}
      />

      <main className='relative z-10'>
        {/* About */}
        <section id='about' className='mx-auto max-w-6xl px-6 py-24 md:py-32'>
          <Eyebrow>About</Eyebrow>
          <div className='grid gap-12 md:grid-cols-[1.3fr_1fr]'>
            <div>
              <Title>Builder first, student always.</Title>
              <p className='text-ea-ink/80 max-w-xl text-lg leading-relaxed'>
                I&rsquo;m in my second year of B.E. Computer Science (AI &amp; ML) at Sri Eshwar College of Engineering. I learn by shipping: an exam generator for teachers, a safety engine for Oil India, a marketplace for farmers. Today I co-lead technology at BTOC Solution and run Seyal.net, a small freelance studio.
              </p>
            </div>
            <dl className='grid grid-cols-2 gap-px self-start overflow-hidden rounded-2xl bg-black/10'>
              {[
                ['8.2', 'CGPA'],
                ['50+', 'Public repos'],
                ['4×', 'First places'],
                ['93', 'NPTEL score']
              ].map(([n, l]) => (
                <div key={l} className='bg-ea-page p-6'>
                  <dt className='font-ea-display text-ea-accent text-5xl font-black'>{n}</dt>
                  <dd className='font-ea-mono text-ea-muted mt-2 text-xs tracking-widest uppercase'>{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className='mt-16 grid gap-6 sm:grid-cols-2'>
            {SKILLS.map(([h, l]) => (
              <div key={h} className='border-t border-black/15 pt-4'>
                <p className='font-ea-mono text-ea-muted text-xs tracking-widest uppercase'>{h}</p>
                <p className='mt-2 text-base'>{l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id='experience' className='bg-ea-ink text-ea-page'>
          <div className='mx-auto max-w-6xl px-6 py-24 md:py-32'>
            <Eyebrow>Experience</Eyebrow>
            <h2 className='font-ea-display mb-12 text-[clamp(40px,7vw,88px)] leading-[0.9] font-black tracking-[-0.03em] uppercase'>Where I&rsquo;ve worked.</h2>
            <ol className='divide-y divide-white/10 border-y border-white/10'>
              {EXPERIENCE.map((e) => (
                <li key={e.role} className='grid gap-2 py-7 md:grid-cols-[220px_1fr] md:gap-10'>
                  <div className='font-ea-mono text-ea-accent text-sm'>{e.when}</div>
                  <div>
                    <h3 className='text-xl font-semibold'>
                      {e.role} &middot;{' '}
                      {e.href ? (
                        <a href={e.href} target='_blank' rel='noreferrer' className='underline decoration-white/30 underline-offset-4 hover:decoration-[#ff4829]'>{e.org}</a>
                      ) : (
                        e.org
                      )}
                    </h3>
                    <p className='mt-2 max-w-2xl text-white/65'>{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Projects */}
        <section id='projects' className='mx-auto max-w-6xl px-6 py-24 md:py-32'>
          <Eyebrow>Selected work</Eyebrow>
          <Title>Projects.</Title>
          <div className='grid gap-5 sm:grid-cols-2'>
            {MORE_PROJECTS.map((p, i) => (
              <article key={p.name} className='group flex flex-col rounded-3xl border border-black/10 bg-white/60 p-7 transition hover:-translate-y-1 hover:border-[#ff4829]/50 hover:shadow-[0_24px_50px_-24px_rgba(255,72,41,0.45)]'>
                <span className='font-ea-mono text-ea-muted text-xs'>{String(i + 1).padStart(2, '0')}</span>
                <h3 className='font-ea-display mt-3 text-3xl font-black tracking-tight uppercase'>{p.name}</h3>
                <p className='font-ea-mono text-ea-accent mt-2 text-xs'>{p.stack}</p>
                <p className='text-ea-ink/75 mt-4 flex-1'>{p.text}</p>
                <div className='mt-6 flex flex-wrap gap-2'>
                  {p.links.map(([t, u]) => (
                    <a key={u} href={u} target='_blank' rel='noreferrer' className='inline-flex min-h-11 items-center gap-1.5 rounded-full border border-black/15 px-4 text-sm font-medium transition hover:border-[#ff4829] hover:text-[#ff4829]'>
                      {t} <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section id='awards' className='border-t border-black/10'>
          <div className='mx-auto max-w-6xl px-6 py-24 md:py-32'>
            <Eyebrow>Recognition</Eyebrow>
            <Title>Awards.</Title>
            <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              {AWARDS.map(([r, t, d]) => (
                <li key={t} className='flex items-start gap-4 rounded-2xl border border-black/10 p-5'>
                  <span className={`font-ea-display grid h-14 min-w-14 shrink-0 place-items-center rounded-xl px-2 text-sm font-black ${r === '1st' ? 'bg-ea-accent text-white' : 'bg-black/5'}`}>{r}</span>
                  <span>
                    <strong className='block text-base'>{t}</strong>
                    <span className='text-ea-muted text-sm'>{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id='contact' className='bg-ea-accent text-white'>
          <div className='mx-auto max-w-6xl px-6 py-24 md:py-32'>
            <p className='font-ea-mono mb-4 text-xs tracking-[0.2em] text-white/80 uppercase'>Contact</p>
            <h2 className='font-ea-display text-[clamp(48px,10vw,140px)] leading-[0.85] font-black tracking-[-0.04em] uppercase'>Let&rsquo;s build<br />something.</h2>
            <p className='mt-8 max-w-xl text-lg text-white/85'>Open to internships, freelance work and hackathon teams.</p>
            <div className='mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
              <a href={`mailto:${EMAIL}`} className='inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-semibold text-[#d93a1f]'><Mail size={18} /> {EMAIL}</a>
              <a href='tel:+919047766887' className='inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/50 px-6 font-semibold'><Phone size={18} /> +91 90477 66887</a>
              <a href={LINKEDIN} target='_blank' rel='noreferrer' className='inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/50 px-6 font-semibold'>LinkedIn <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </section>

        <footer className='font-ea-mono text-ea-muted flex flex-col items-center justify-between gap-2 px-6 py-8 text-xs sm:flex-row'>
          <span>&copy; 2026 Srihari T</span>
          <span>Coimbatore, India</span>
        </footer>
      </main>
    </div>
  )
}
