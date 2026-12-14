import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Play,
  ChevronDown,
  FileText,
  Menu,
  X,
  Eye,
  EyeOff,
  ShieldCheck,
  Target,
  Mic,
  FileDown,
  Bookmark,
  BarChart3,
  MessagesSquare,
  PencilLine,
} from "lucide-react";
import { Button, Logo, RichAnswer, Reveal, cx } from "../components/ui";
import HawkEye from "../components/HawkEye";
import { useLoadDemo } from "../lib/demoLoader";
import { STATIC_DEMO } from "../lib/constants";
import { SAMPLE_JOB } from "../lib/sampleData";

const SECTIONS = [
  ["how", "How it works"],
  ["examples", "Examples"],
  ["features", "Features"],
  ["faq", "FAQ"],
];

// The app uses hash routing, so a plain href="#faq" would be read as a route.
const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// Deliveries for the hero review: real lines from the sample resume, and the
// questions the demo actually builds from them.
const DELIVERIES = [
  {
    source: "Finlytics",
    line: "Cut dashboard load time from 4.2s to 1.6s.",
    category: "Resume-based · Intermediate",
    question:
      "Your resume says 4.2s to 1.6s. Walk me through exactly how you did it.",
  },
  {
    source: "ShopSphere",
    line: "WebSocket-based live stock updates on AWS EC2.",
    category: "Project-based · Advanced",
    question: "What happens to ShopSphere when 10,000 clients connect at once?",
  },
  {
    source: "Job description",
    line: "Accessibility (WCAG) experience required.",
    category: "Tricky · Intermediate",
    question:
      "Accessibility is not on your resume. How would you handle that in this role?",
  },
];

const STEPS = [
  ["Upload", "Drop in a PDF or DOCX, or paste your resume text."],
  [
    "Track",
    "Every skill, project and number is picked out: the lines an interviewer will notice.",
  ],
  [
    "Review",
    "Pick role, categories and difficulty. Each question shows the resume line it came from and a sample answer.",
  ],
  [
    "Verdict",
    "Answer in a mock interview and get scored on clarity, relevance, confidence and structure.",
  ],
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

const FEATURES = [
  [
    Target,
    "Questions that name your work",
    "Your projects, tools and numbers, not a generic list.",
  ],
  [
    MessagesSquare,
    "Ten categories",
    "Introduction and HR through technical, scenario, leadership and tricky questions.",
  ],
  [
    ShieldCheck,
    "Never invents experience",
    "Where a real detail is needed you get a highlighted gap to fill in yourself.",
  ],
  [
    BarChart3,
    "Job description match",
    "Matched and missing skills, so you can prepare for the gaps before they ask.",
  ],
  [
    Mic,
    STATIC_DEMO ? "Scored mock interviews" : "AI mock interviews",
    "A score out of 10 per answer, four sub-scores and an improved answer.",
  ],
  [
    Bookmark,
    "Save and track",
    "Bookmark questions, mark what you have practiced, filter by category.",
  ],
  [
    FileDown,
    "PDF prep reports",
    "Download questions and mock results to review anywhere.",
  ],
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

/** Reveal-on-scroll that starts visible (so no-JS and failed observers still show content). */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function ExampleRow({ e, i }) {
  const [open, setOpen] = useState(false);
  const [ref, seen] = useInView(0.3);
  return (
    <div
      ref={ref}
      className="grid gap-4 border-t border-navy-100 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10"
    >
      {/* The resume line, then the track to the question */}
      <div className="relative">
        <div className="caps text-xs font-bold text-navy-400">
          Delivery {i + 1} · {e.category} · {e.difficulty}
        </div>
        <div className="mt-3 inline-flex max-w-full items-stretch">
          <span className="caps flex items-center bg-ball px-2 text-[11px] font-extrabold text-white">
            From
          </span>
          <span className="cut-r flex items-center gap-1.5 bg-crease py-1.5 pl-2.5 pr-5 text-[13px] font-semibold text-ink">
            <FileText className="h-3.5 w-3.5 shrink-0" /> {e.ref}
          </span>
        </div>
        <svg
          aria-hidden
          viewBox="0 0 300 70"
          className="mt-2 hidden h-16 w-full md:block"
          preserveAspectRatio="none"
        >
          <path
            d="M10 4 C 60 60, 200 70, 296 40"
            fill="none"
            stroke="#e23b3b"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={seen ? 0 : 1}
            style={{
              transition: "stroke-dashoffset 1s cubic-bezier(0.45,0,0.2,1)",
            }}
          />
          <circle
            cx="296"
            cy="40"
            r="5"
            fill="#e23b3b"
            opacity={seen ? 1 : 0}
            style={{ transition: "opacity .2s 0.9s" }}
          />
        </svg>
        <p className="mt-3 max-w-sm text-sm text-navy-500">
          <span className="font-semibold text-navy-700">Why they ask: </span>
          {e.why}
        </p>
      </div>
      <div>
        <h3
          className="font-display text-2xl font-bold leading-tight text-navy-900 text-balance sm:text-[28px]"
          style={{ fontStretch: "85%" }}
        >
          {e.question}
        </h3>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-navy-50 px-3 py-2 text-sm font-semibold text-navy-800 ring-1 ring-navy-200 transition hover:bg-lift hover:text-navy-900"
        >
          {open ? (
            <EyeOff className="h-4 w-4 text-gold" />
          ) : (
            <Eye className="h-4 w-4 text-gold" />
          )}
          {open ? "Hide sample answer" : "Reveal sample answer"}
        </button>
        <div
          className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
          style={{
            gridTemplateRows: open ? "1fr" : "0fr",
            opacity: open ? 1 : 0,
          }}
        >
          <div className="overflow-hidden">
            <div className="mt-4 max-w-[68ch] rounded-md bg-navy-50 p-4 ring-1 ring-navy-100">
              <RichAnswer
                text={e.answer}
                className="text-[15px] text-navy-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-navy-100">
      <button
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-[17px] font-semibold text-navy-900 group-hover:text-gold">
          {q}
        </span>
        <ChevronDown
          className={cx(
            "h-5 w-5 shrink-0 text-navy-400 transition duration-200",
            open && "rotate-180 text-gold",
          )}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-[68ch] pb-5 pr-8 leading-relaxed text-navy-600">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div className="max-w-3xl">
      <Reveal as="h2" className="caps font-display text-4xl font-extrabold leading-[0.95] text-navy-900 text-balance sm:text-5xl">
        {children}
      </Reveal>
      {sub && (
        <Reveal as="p" delay={120} className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-500">
          {sub}
        </Reveal>
      )}
    </div>
  );
}

function Steps() {
  const [ref, seen] = useInView(0.3);
  return (
    <ol
      ref={ref}
      className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6"
    >
      {/* The pitch line the steps sit on */}
      <div
        aria-hidden
        className="absolute left-0 right-0 top-[22px] hidden h-[3px] bg-navy-100 md:block"
      >
        <div
          className="h-full origin-left bg-gold transition-transform duration-[1400ms] ease-[cubic-bezier(0.45,0,0.2,1)]"
          style={{ transform: `scaleX(${seen ? 1 : 0})` }}
        />
      </div>
      {STEPS.map(([t, d], i) => (
        <li key={t} className="relative">
          <div
            className={cx(
              "caps relative flex h-11 w-11 items-center justify-center rounded-md font-display text-xl font-extrabold transition-colors duration-300",
              seen ? "bg-gold text-ink" : "bg-navy-100 text-navy-500",
            )}
            style={{ transitionDelay: `${i * 300}ms` }}
          >
            {i + 1}
          </div>
          <h3 className="caps mt-5 font-display text-2xl font-extrabold text-navy-900">
            {t}
          </h3>
          <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-navy-500">
            {d}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function Landing() {
  const loadDemo = useLoadDemo();
  const tryDemo = () => loadDemo();
  const [menuOpen, setMenuOpen] = useState(false);
  const goTo = (id) => {
    if (!menuOpen) return scrollToSection(id);
    // Closing the mobile menu shrinks the header: wait for that render before scrolling.
    setMenuOpen(false);
    setTimeout(() => scrollToSection(id), 50);
  };

  return (
    <div className="floodlit min-h-screen overflow-x-clip">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-navy-100 bg-stadium/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="InterviewPrep AI home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-navy-500 md:flex">
            {SECTIONS.map(([id, label]) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className="transition-colors hover:text-navy-900"
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              to="/app/dashboard"
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Open app
            </Button>
            <Button to="/app/upload" size="sm">
              Get started
            </Button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="rounded-md p-2 text-navy-600 hover:bg-navy-100 md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="animate-cut-in border-t border-navy-100 bg-stadium px-4 py-2 md:hidden">
            {SECTIONS.map(([id, label]) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className="block w-full rounded-md px-2 py-2.5 text-left text-sm font-semibold text-navy-700 hover:bg-navy-100"
              >
                {label}
              </button>
            ))}
            <Link
              to="/app/dashboard"
              className="block rounded-md px-2 py-2.5 text-sm font-semibold text-gold hover:bg-navy-100 sm:hidden"
            >
              Open app
            </Link>
          </nav>
        )}
      </header>

      {/* Hero: the review. On phones the pitch sits right under the headline so the review is above the fold. */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl gap-y-7 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-x-10 lg:gap-y-0 lg:pb-32 lg:pt-12">
          <h1
            className="animate-fade-up caps font-display text-[44px] font-extrabold leading-[0.9] text-navy-900 text-balance sm:text-6xl lg:col-span-5 lg:row-start-1 lg:self-end lg:pt-6 lg:text-[76px]"
            style={{ fontStretch: "66%" }}
          >
            Every question,{" "}
            <span className="whitespace-nowrap text-gold">tracked back</span> to
            your resume.
          </h1>
          <div className="animate-fade-up [animation-delay:150ms] lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:self-center">
            <div className="relative mx-auto max-w-[360px] sm:max-w-[520px] lg:max-w-[640px] lg:pb-10">
              <HawkEye
                deliveries={DELIVERIES}
                label="Demo: a resume line tracked into an interview question"
              />
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:320ms] flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:row-start-3 lg:mt-9">
            <Button to="/app/upload" size="lg" className="w-full sm:w-auto">
              Review my resume <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="secondary" icon={Play} onClick={tryDemo}>
              Watch a demo review
            </Button>
          </div>
          <div className="animate-fade-up [animation-delay:240ms] lg:col-span-5 lg:row-start-2 lg:mt-6">
            <p className="max-w-md text-lg leading-relaxed text-navy-600 text-pretty">
              Upload your resume and see the questions an interviewer will bowl
              at it, each traced to the line it came from, with a sample answer
              and a scored practice round.
            </p>
            <p className="mt-4 text-sm text-navy-400">
              No sign-up. PDF, DOCX or pasted text. Saved only in your browser.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how"
        className="scroll-mt-16 border-t border-navy-100 bg-[#081029] py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle sub="Four steps from file to verdict. The whole review takes a few minutes.">
            From resume to review
          </SectionTitle>
          <Steps />
        </div>
      </section>

      {/* Examples */}
      <section id="examples" className="scroll-mt-16 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            sub={`Generated from a sample full-stack developer resume and a ${SAMPLE_JOB.title} job description. Answers stay hidden until you reveal them, the way you should practice.`}
          >
            Questions that read your resume
          </SectionTitle>
          <ul className="mt-12 border-b border-navy-100">
            {EXAMPLES.map((e, i) => (
              <Reveal as="li" key={e.question} delay={80}>
                <ExampleRow e={e} i={i} />
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button size="lg" icon={Play} onClick={tryDemo}>
              Explore the full demo
            </Button>
            <span className="flex items-center gap-2 text-sm text-navy-500">
              <PencilLine className="h-4 w-4 text-gold" /> Gold highlights are
              details only you can fill in.
            </span>
          </div>
        </div>
      </section>

      {/* Features as a broadcast stats table, not a card grid */}
      <section
        id="features"
        className="scroll-mt-16 border-t border-navy-100 bg-[#081029] py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle sub="Built the way an experienced interviewer would prepare you.">
              What the review covers
            </SectionTitle>
          </div>
          <dl className="lg:col-span-8">
            {FEATURES.map(([Icon, t, d], i) => (
              <Reveal
                key={t}
                delay={i * 70}
                className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-b border-navy-100 py-5 first:border-t sm:grid-cols-[auto_minmax(0,16rem)_1fr]"
              >
                <Icon
                  className="h-5 w-5 translate-y-1 text-navy-400 transition-colors group-hover:text-gold"
                  aria-hidden
                />
                <dt className="caps font-display text-xl font-extrabold text-navy-900">
                  {t}
                </dt>
                <dd className="col-start-2 mt-1 text-[15px] leading-relaxed text-navy-500 sm:col-start-3 sm:mt-0">
                  {d}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle>Questions, answered</SectionTitle>
          </div>
          <div className="border-t border-navy-100 lg:col-span-8">
            {FAQ.map(([q, a], i) => (
              <Reveal key={q} delay={i * 60}>
                <FaqItem q={q} a={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call: the decision panel */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="relative overflow-hidden rounded-lg bg-crease px-6 py-14 text-ink sm:px-12">
            <svg
              aria-hidden
              className="pointer-events-none absolute -right-10 top-0 h-full w-1/2 opacity-[0.12]"
              viewBox="0 0 200 200"
              preserveAspectRatio="xMaxYMid slice"
            >
              <path d="M80 200 L120 200 L106 0 L94 0 Z" fill="#3fa34d" />
              <path
                d="M10 190 C 60 150, 90 80, 100 20"
                fill="none"
                stroke="#e23b3b"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative max-w-2xl">
              <h2
                className="caps font-display text-4xl font-extrabold leading-[0.95] text-balance sm:text-5xl"
                style={{ fontStretch: "70%" }}
              >
                Your next interview starts with your resume.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-[#33406a]">
                Upload it now and see the questions recruiters are most likely
                to ask.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  to="/app/upload"
                  size="lg"
                  className="w-full bg-ink text-gold shadow-none hover:bg-[#16244f] sm:w-auto"
                >
                  Review my resume <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-ink hover:bg-ink/10 hover:text-ink"
                  icon={Play}
                  onClick={tryDemo}
                >
                  Watch a demo review
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <Logo />
            <p className="mt-2 text-sm text-navy-400">
              {STATIC_DEMO
                ? "Interview preparation from your resume."
                : "AI-powered interview preparation from your resume."}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-navy-500">
            <Link to="/app/dashboard" className="hover:text-navy-900">
              Dashboard
            </Link>
            <Link to="/app/upload" className="hover:text-navy-900">
              Upload resume
            </Link>
            <Link to="/app/mock" className="hover:text-navy-900">
              Mock interview
            </Link>
            <button
              onClick={() => scrollToSection("faq")}
              className="hover:text-navy-900"
            >
              FAQ
            </button>
          </div>
          <div className="text-sm text-navy-400">
            © {new Date().getFullYear()} InterviewPrep AI
          </div>
        </div>
      </footer>
    </div>
  );
}
