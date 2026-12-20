import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Plus,
  FileText,
  Menu,
  X,
  Eye,
  EyeOff,
  UploadCloud,
  ClipboardPaste,
  BarChart3,
  Bookmark,
  FileDown,
} from "lucide-react";
import { Button, Logo, RichAnswer, Reveal, cx } from "../components/ui";
import ParticleStage, { useCycle } from "../components/ParticleStage";
import DotWave from "../components/DotWave";
import { useLoadDemo } from "../lib/demoLoader";
import { STATIC_DEMO, CATEGORIES, DIFFICULTIES } from "../lib/constants";
import { SAMPLE_JOB } from "../lib/sampleData";

const SECTIONS = [
  ["how", "How it works"],
  ["features", "Features"],
  ["examples", "Examples"],
  ["faq", "FAQ"],
];

// The app uses hash routing, so a plain href="#faq" would be read as a route.
const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// The hero reads a real line from the sample resume, then asks the question the demo builds from it.
const DELIVERIES = [
  {
    source: "Finlytics",
    line: "Cut dashboard load time from 4.2s to 1.6s.",
    question: "Your resume says 4.2s to 1.6s. Walk me through exactly how you did it.",
    category: "Resume-based",
  },
  {
    source: "ShopSphere",
    line: "WebSocket-based live stock updates on AWS EC2.",
    question: "What happens to ShopSphere when 10,000 clients connect at once?",
    category: "Project-based",
  },
  {
    source: "Job description",
    line: "Accessibility (WCAG) experience required.",
    question: "Accessibility is not on your resume. How would you handle that in this role?",
    category: "Tricky",
  },
];

const STEPS = [
  {
    title: "Upload",
    shape: "resume",
    body: "Drop in a PDF or DOCX, or paste your resume text. It is read in your browser and saved only there.",
  },
  {
    title: "Track",
    shape: "focus",
    body: "Every skill, project and number is picked out: the lines an interviewer will notice first and probe hardest.",
  },
  {
    title: "Ask",
    shape: "question",
    body: "Pick the role, categories and difficulty. Each question shows the resume line it came from, why it is asked and a sample answer.",
  },
  {
    title: "Practice",
    shape: "check",
    body: "Answer in a mock interview and get scored on clarity, relevance, confidence and structure, with an improved answer to compare.",
  },
];

const CARDS = [
  ["Questions that name your work.", "Your projects, tools and numbers, never a generic list."],
  ["Ten categories, four levels.", "From introduction and HR to technical, scenario, leadership and tricky questions."],
  ["Never invents experience.", "Where a real detail is needed you get a highlighted gap to fill in yourself."],
  [STATIC_DEMO ? "Scored mock interviews." : "AI mock interviews.", "A score out of 10 per answer, four sub-scores and an improved answer."],
];

const MORE = [
  [BarChart3, "Job description match", "Matched and missing skills, so you prepare for the gaps first."],
  [Bookmark, "Save and track", "Bookmark questions and mark what you have practiced."],
  [FileDown, "PDF prep reports", "Take questions and mock results with you."],
];

const EXAMPLES = [
  {
    category: "Resume-based",
    difficulty: "Intermediate",
    question:
      "Your resume says you cut dashboard load time from 4.2s to 1.6s. Walk me through exactly how you did that.",
    ref: "Software Engineer II at Finlytics",
    answer:
      "At Finlytics, the customer dashboard was our most-used page, and slow loads were showing up in support tickets. I owned the rebuild in React and TypeScript. I profiled it first and found [ADD: the main bottlenecks you measured], then split the bundle by route, memoized expensive charts and moved portfolio summaries behind a Redis cache. That’s how we got from 4.2s to 1.6s, measured with [ADD: the tool you used, e.g. Lighthouse or RUM data].",
    why: "Interviewers verify headline metrics and check how much of the work was personally yours.",
  },
  {
    category: "Project-based",
    difficulty: "Advanced",
    question:
      "In ShopSphere you used WebSockets for live stock updates. What happens when 10,000 clients connect at once?",
    ref: "Project: ShopSphere",
    answer:
      "A single Node process on EC2 would hit connection and memory limits first. I’d scale horizontally behind a load balancer with sticky sessions, and use Redis pub/sub so every instance broadcasts stock changes. I’d also batch updates per product rather than per event, and add [ADD: the monitoring you would set up] to track connection counts and message lag.",
    why: "Tests whether you understand the scaling limits of a system you built.",
  },
  {
    category: "Tricky",
    difficulty: "Intermediate",
    question:
      "This role needs accessibility (WCAG) experience, which isn’t on your resume. How would you handle that?",
    ref: "Missing skill: Accessibility",
    answer:
      "You’re right that I haven’t owned accessibility work in production. What I do have is deep React experience and a habit of measuring everything, which is exactly how I’d approach it. I’ve started [ADD: what you are doing to learn, e.g. auditing my projects with axe], and when I picked up Redis caching I went from zero to shipping in [ADD: time frame].",
    why: "Checks honesty about gaps and your ability to learn quickly.",
  },
];

const FAQ = [
  [
    "Is my resume stored anywhere?",
    STATIC_DEMO
      ? "No. On this site your resume is read and analyzed entirely in your browser and saved only in your browser’s local storage. It is never uploaded."
      : "Your resume and results are saved only in your own browser (local storage). When AI is enabled, the text is sent to the server to analyze it, match it to the job, and write and score questions. It is not stored there.",
  ],
  [
    "Will it make up experience I don’t have?",
    "No. Answers are built only from what’s in your resume. Anywhere a real detail is needed, like a metric or a story, you’ll see a highlighted placeholder to fill in yourself.",
  ],
  [
    "What file types are supported?",
    "PDF, DOCX and TXT up to 5 MB. You can also paste plain text. Scanned image PDFs can’t be read, so paste the text instead.",
  ],
  [
    "Does it work for non-technical roles?",
    "Yes. The question categories and answers adapt to any role: sales, marketing, design, operations, finance, product and more.",
  ],
  [
    "How does the mock interview score me?",
    "Each answer gets a score out of 10, plus separate scores for clarity, relevance, confidence and structure, specific feedback and an improved version of your answer.",
  ],
  STATIC_DEMO
    ? [
        "Is this version using AI?",
        "This hosted version runs in demo mode: template-based questions and rule-based scoring, entirely in your browser. Run the project yourself with a Claude API key for fully AI-generated questions and feedback.",
      ]
    : [
        "Can I try it without an API key?",
        "Yes. Demo mode works fully offline with template-based questions and rule-based scoring. Add a Claude API key on the server for fully AI-generated results.",
      ],
];

function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

// ---------------------------------------------------------------- header
function Header({ onDemo }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const goTo = (id) => {
    if (!open) return scrollToSection(id);
    setOpen(false);
    setTimeout(() => scrollToSection(id), 50);
  };
  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open ? "smoke border-b border-white/[0.07]" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="InterviewPrep AI home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-[13px] text-navy-500 md:flex" aria-label="Page">
          {SECTIONS.map(([id, label]) => (
            <button key={id} onClick={() => goTo(id)} className="transition-colors duration-200 hover:text-navy-900">
              {label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button to="/app/dashboard" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Open app
          </Button>
          <Button to="/app/upload" size="sm">
            Get started
          </Button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-sm p-2 text-navy-600 hover:bg-white/[0.06] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X key="x" className="m-icon-swap h-5 w-5" /> : <Menu key="menu" className="m-icon-swap h-5 w-5" />}
          </button>
        </div>
      </div>
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-[-1px] h-px bg-lumen/70" />
      {open && (
        <nav className="m-menu animate-focus border-t border-white/[0.07] px-5 py-3 md:hidden" aria-label="Page">
          {SECTIONS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className="caps font-display block w-full py-3 text-left text-2xl text-navy-800"
            >
              {label}
            </button>
          ))}
          <div className="mt-3 flex gap-2 border-t border-white/[0.07] pt-4">
            <Button to="/app/dashboard" variant="secondary" size="md" className="flex-1">
              Open app
            </Button>
            <Button variant="secondary" size="md" icon={Play} className="flex-1" onClick={onDemo}>
              Demo
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

// ---------------------------------------------------------------- hero
function Hero({ onDemo }) {
  // Six beats: read a line (resume form), then ask its question (question form).
  const [beat] = useCycle(DELIVERIES.length * 2, 3800);
  const d = DELIVERIES[Math.floor(beat / 2)];
  const asking = beat % 2 === 1;

  const word = (active) =>
    cx(
      "caps font-display select-none whitespace-nowrap text-[clamp(2.4rem,4.2vw,4.75rem)] leading-none text-navy-900 transition-[filter,opacity] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
      active ? "opacity-100 blur-0" : "opacity-[0.55] blur-[3px] lg:opacity-40 lg:blur-[7px]",
    );

  return (
    <section className="relative flex min-h-[100svh] flex-col pt-16">
      {/* The stage */}
      <div className="relative flex flex-1 items-center justify-center">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[44%] z-10 flex -translate-y-1/2 flex-col items-center gap-1 sm:top-1/2 lg:flex-row lg:justify-between lg:px-[3vw]">
          <span className={word(!asking)}>Resume</span>
          <span className={word(asking)}>Interview</span>
        </div>
        <div className="relative h-[42svh] w-full max-w-[min(100%,680px)] animate-focus sm:h-[min(58svh,620px)] lg:h-[min(68svh,720px)] lg:max-w-[min(48vw,760px)]">
          <ParticleStage
            shape={asking ? "question" : "resume"}
            label="A cloud of light reads a resume line and takes the shape of the question it produces"
          />
        </div>
        {/* What the stage is doing, in words: the real line, then its question. */}
        <div className="absolute inset-x-0 bottom-3 flex justify-center px-5" aria-live="polite">
          <p key={beat} className="max-w-[46ch] animate-focus text-center text-[13px] leading-relaxed text-navy-600 sm:text-sm">
            <span className="caps mr-2 text-[10.5px] text-lumen">{asking ? `Asking · ${d.category}` : `Reading · ${d.source}`}</span>
            {asking ? d.question : `“${d.line}”`}
          </p>
        </div>
      </div>

      {/* The band: chips, the promise, the two actions. */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-6 sm:px-8 sm:pb-8">
        <ul className="m-stagger mb-4 flex max-w-[360px] flex-wrap gap-1.5 sm:mb-5 sm:grid sm:max-w-[340px] sm:grid-cols-2" aria-label="Question categories include">
          {["Resume-based", "Technical", "Behavioral", "Mock interviews"].map((c) => (
            <li key={c} className="rounded-sm bg-black/35 px-2.5 py-1 text-center text-[12px] text-navy-800 ring-1 ring-inset ring-white/[0.12] sm:px-3 sm:py-1.5">
              {c}
            </li>
          ))}
        </ul>
        <div className="m-stagger flex flex-col gap-4 border-t border-white/[0.14] pt-4 sm:gap-5 sm:pt-5 md:flex-row md:items-end md:justify-between" style={{ "--m-base": "0.5s" }}>
          <h1 className="caps max-w-[52ch] text-[13px] leading-[1.5] text-navy-900 sm:text-sm">
            Every interview question, traced back to a line on your resume. A sample answer for each, then a scored practice round.
          </h1>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-row">
            <Button to="/app/upload" size="lg" className="m-breathe px-3 sm:px-6">
              Review my resume <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="secondary" icon={Play} onClick={onDemo} className="px-3 sm:px-6">
              Watch a demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- how it works
function Facts() {
  const facts = [
    [CATEGORIES.length, "Question categories"],
    [DIFFICULTIES.length, "Difficulty levels"],
    [0, "Sign-ups needed"],
  ];
  return (
    <dl className="mt-10 flex max-w-lg divide-x divide-white/[0.12]">
      {facts.map(([n, label]) => (
        <div key={label} className="flex flex-1 flex-col-reverse px-5 first:pl-0">
          <dt className="mt-1 text-[12px] text-navy-500">{label}</dt>
          <dd className="font-display text-2xl font-light text-navy-900" style={{ fontStretch: "112%" }}>
            {n}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function How() {
  const desktop = useMedia("(min-width: 1024px)");
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    if (!desktop) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  return (
    <section id="how" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <h2 className="focus-pull caps font-display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.98] text-navy-900">
          Where your resume
          <br />
          takes form
        </h2>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-navy-500">
          Four steps from file to practiced answer. The whole review takes a few minutes.
        </p>
        <Facts />

        {desktop ? (
          <div className="mt-8 grid grid-cols-12 gap-10">
            <ol className="col-span-5">
              {STEPS.map((s, i) => (
                <li
                  key={s.title}
                  ref={(el) => (refs.current[i] = el)}
                  data-i={i}
                  className={cx(
                    "flex min-h-[72vh] flex-col justify-center transition-[opacity,filter] duration-700",
                    active === i ? "opacity-100 blur-0" : "opacity-30 blur-[2px]",
                  )}
                >
                  <h3 className="caps font-display flex items-baseline gap-5 text-[clamp(2rem,3.4vw,3.25rem)] leading-none text-navy-900">
                    <span className="text-[15px] tabular-nums text-lumen" style={{ fontStretch: "100%" }}>
                      {i + 1}/{STEPS.length}
                    </span>
                    {s.title}
                  </h3>
                  <p className="mt-5 max-w-md text-[17px] leading-relaxed text-navy-600">{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="col-span-7">
              <div className="sticky top-16 h-[calc(100vh-4rem)]">
                <ParticleStage shape={STEPS[active].shape} label={`${STEPS[active].title}: ${STEPS[active].body}`} />
                <div
                  key={active}
                  aria-hidden
                  className="caps font-display pointer-events-none absolute bottom-10 right-0 animate-focus text-[clamp(3rem,6vw,6rem)] leading-none text-navy-900/80"
                >
                  {STEPS[active].title}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <ol className="mt-12 space-y-14">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title}>
                <div className="m-zoom-view h-[260px]">
                  <ParticleStage shape={s.shape} compact label={`${s.title}: ${s.body}`} />
                </div>
                <h3 className="caps font-display mt-4 flex items-baseline gap-4 text-4xl leading-none text-navy-900">
                  <span className="text-sm tabular-nums text-lumen" style={{ fontStretch: "100%" }}>
                    {i + 1}/{STEPS.length}
                  </span>
                  {s.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-navy-600">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- features (the light room)
function Features() {
  return (
    <section id="features" className="relative scroll-mt-16 overflow-hidden bg-[linear-gradient(180deg,#30353d_0%,#5d646e_38%,#a3a9b1_100%)] py-24 sm:py-32">
      <DotWave className="absolute inset-0 h-full w-full" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="focus-pull caps font-display text-right text-[clamp(2.2rem,4.6vw,4.5rem)] leading-[1.02] text-white">
            Built from
            <br />
            what you wrote
          </h2>
          <p className="ml-auto mt-5 max-w-sm text-right text-[15px] leading-relaxed text-white/90">
            Prepared the way an experienced interviewer would prepare you, from your resume outward.
          </p>
          <ol className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3">
            {CARDS.map(([t, d], i) => (
              <Reveal
                as="li"
                key={t}
                delay={i * 90}
                className="flex aspect-[4/5] flex-col justify-between rounded-[2px] bg-[#f6f7f8] p-4 text-ink shadow-[0_20px_40px_-24px_rgba(0,0,0,0.45)] sm:aspect-square sm:p-5"
              >
                <span className="text-[13px] tabular-nums text-[#3d434c]">0{i + 1}</span>
                <div>
                  <h3 className="caps text-[12.5px] leading-snug text-ink sm:text-[14px]">{t}</h3>
                  <p className="mt-2 text-[12px] leading-snug text-[#4a5059] sm:text-[13px]">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <ul className="m-rise-view mt-8 divide-y divide-black/10 rounded-[2px] bg-white/75 px-5 text-ink">
            {MORE.map(([Icon, t, d]) => (
              <li key={t} className="flex items-start gap-3 py-4">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#3d434c]" strokeWidth={1.75} aria-hidden />
                <div>
                  <div className="text-[14px] font-semibold">{t}</div>
                  <div className="text-[13px] text-[#4a5059]">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- examples
function ExampleRow({ e }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-5 border-t border-white/[0.1] py-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
      <div>
        <div className="caps text-[11px] text-navy-500">
          {e.category} · {e.difficulty}
        </div>
        <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-sm bg-black/35 px-2.5 py-1.5 text-[13px] text-navy-800 ring-1 ring-inset ring-white/[0.12]">
          <FileText className="h-3.5 w-3.5 shrink-0 text-lumen" strokeWidth={1.75} /> <span className="truncate">{e.ref}</span>
        </div>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-500">
          <span className="text-navy-800">Why they ask: </span>
          {e.why}
        </p>
      </div>
      <div>
        <h3 className="text-[22px] font-light leading-snug text-navy-900 text-balance sm:text-[28px]">{e.question}</h3>
        <Button
          variant="secondary"
          size="sm"
          className="mt-5"
          icon={open ? EyeOff : Eye}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Hide sample answer" : "Reveal sample answer"}
        </Button>
        <div
          className="grid transition-[grid-template-rows,opacity,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0, filter: open ? "blur(0)" : "blur(6px)" }}
        >
          <div className="overflow-hidden">
            <div className="mt-4 max-w-[68ch] rounded-sm bg-black/30 p-5 ring-1 ring-inset ring-white/[0.1]">
              <RichAnswer text={e.answer} className="text-[15px] text-navy-700" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Examples({ onDemo }) {
  return (
    <section id="examples" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <h2 className="focus-pull caps font-display text-[clamp(2.2rem,4.6vw,4.5rem)] leading-[1.02] text-navy-900">
          Questions that
          <br />
          read your resume
        </h2>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-navy-500">
          Generated from a sample full-stack developer resume and a {SAMPLE_JOB.title} job description. Answers stay hidden until you reveal them, the way you should practice.
        </p>
        <ul className="mt-14 border-b border-white/[0.1]">
          {EXAMPLES.map((e) => (
            <Reveal as="li" key={e.question}>
              <ExampleRow e={e} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <Button size="lg" icon={Play} onClick={onDemo}>
            Explore the full demo
          </Button>
          <span className="text-sm text-navy-500">
            <mark className="rounded-sm bg-lumen/[0.12] px-1.5 py-0.5 text-brand-700 ring-1 ring-inset ring-lumen/35">Lavender gaps</mark> are details only you can fill in.
          </span>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- FAQ
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/[0.1]" data-open={open}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={open}
      >
        <span className="text-[17px] text-navy-900 transition-colors group-hover:text-lumen">{q}</span>
        <Plus
          strokeWidth={1.5}
          className={cx("h-5 w-5 shrink-0 text-navy-500 transition duration-300", open && "rotate-45 text-lumen")}
        />
      </button>
      <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <p className="m-faq-a max-w-[68ch] pb-6 pr-10 leading-relaxed text-navy-600">{a}</p>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <h2 className="focus-pull caps font-display text-[clamp(2.2rem,4vw,4rem)] leading-[1.02] text-navy-900 lg:col-span-5">
          Questions,
          <br />
          answered
        </h2>
        <div className="border-t border-white/[0.1] lg:col-span-7">
          {FAQ.map(([q, a]) => (
            <FaqItem key={q} q={q} a={a} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- close
function Close({ onDemo }) {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (file) navigate("/app/upload", { state: { file } });
  };
  return (
    <section className="relative overflow-hidden pb-10 pt-24 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-[70vh] max-w-3xl opacity-70 blur-[1.5px]">
        <ParticleStage shape="answer" box={false} compact />
      </div>
      <div className="relative mx-auto flex min-h-[78vh] max-w-[1440px] flex-col px-5 sm:px-8">
        <h2 className="focus-pull caps font-display text-center text-[clamp(2.6rem,7vw,6rem)] leading-none text-navy-900">Begin</h2>
        <div className="mt-auto grid gap-6 pt-[42vh] sm:pt-[38vh] md:grid-cols-2">
          <p className="max-w-xs text-sm leading-relaxed text-navy-500">
            Your next interview starts with your resume. Bring the file you would send a recruiter.
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-navy-500 md:ml-auto md:text-right">
            Nothing to sign up for. {STATIC_DEMO ? "Everything stays in this browser." : "Your data stays in your browser."}
          </p>
        </div>
        {/* A working start: pick the file here and the upload page reads it. */}
        <div className="mt-6 grid gap-px overflow-hidden rounded-sm bg-white/[0.12] ring-1 ring-inset ring-white/[0.12] sm:grid-cols-[1fr_1fr_auto]">
          <input ref={fileRef} type="file" accept=".pdf,.docx,.txt" className="sr-only" onChange={onFile} tabIndex={-1} aria-hidden />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex h-14 items-center gap-3 bg-[#16191e] px-5 text-left text-sm text-navy-600 transition-colors hover:bg-[#1d2127] hover:text-navy-900"
          >
            <UploadCloud className="h-4 w-4 text-lumen" strokeWidth={1.75} /> Choose a PDF, DOCX or TXT
          </button>
          <Link
            to="/app/upload"
            state={{ tab: "paste" }}
            className="flex h-14 items-center gap-3 bg-[#16191e] px-5 text-sm text-navy-600 transition-colors hover:bg-[#1d2127] hover:text-navy-900"
          >
            <ClipboardPaste className="h-4 w-4 text-lumen" strokeWidth={1.75} /> Paste resume text
          </Link>
          <button
            onClick={onDemo}
            className="flex h-14 items-center justify-center gap-2 bg-chalk px-7 text-sm font-medium text-ink transition-colors hover:bg-white"
          >
            Or watch a demo <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  const loadDemo = useLoadDemo();
  const onDemo = () => loadDemo();
  return (
    <div className="stage min-h-screen overflow-x-clip">
      <Header onDemo={onDemo} />
      <main>
        <Hero onDemo={onDemo} />
        <How />
        <Features />
        <Examples onDemo={onDemo} />
        <Faq />
        <Close onDemo={onDemo} />
      </main>
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <Logo />
            <p className="mt-2 text-sm text-navy-500">
              {STATIC_DEMO ? "Interview preparation from your resume." : "AI-powered interview preparation from your resume."}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-500">
            <Link to="/app/dashboard" className="hover:text-navy-900">Dashboard</Link>
            <Link to="/app/upload" className="hover:text-navy-900">Upload resume</Link>
            <Link to="/app/mock" className="hover:text-navy-900">Mock interview</Link>
            <button onClick={() => scrollToSection("faq")} className="hover:text-navy-900">FAQ</button>
          </div>
          <div className="text-sm text-navy-500">© {new Date().getFullYear()} InterviewPrep AI</div>
        </div>
      </footer>
    </div>
  );
}
