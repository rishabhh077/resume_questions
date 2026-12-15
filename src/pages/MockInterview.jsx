import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mic, Wand2, Play, Send, SkipForward, Lightbulb, Timer, ArrowRight, CheckCircle2, AlertCircle, Flag, Shuffle, X } from 'lucide-react';
import { Button, Card, PageHeader, Badge, EmptyState, Textarea, Alert, ScoreRing, RichAnswer, Label, SCALE, cx } from '../components/ui';
import { useApp, uid } from '../context/AppContext';
import { categoryMeta } from '../lib/constants';
import { api } from '../lib/api';

const LENGTHS = [3, 5, 10];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// The score scale: mint, sand, ember, flare. [min score, word, text class, colour]
const VERDICTS = [
  [7.5, 'Strong answer', 'text-mint', SCALE.strong],
  [5, 'Solid answer', 'text-sand', SCALE.solid],
  [3, 'Needs work', 'text-ember', SCALE.building],
  [-1, 'Rework it', 'text-flare', SCALE.rework],
];
export const verdictFor = (score) => VERDICTS.find(([min]) => score >= min);

/** One sub-score: a label, a thin bar in the score colour, the figure. */
function DimRow({ label, value, i }) {
  const color = verdictFor(value)[3];
  return (
    <div className="grid animate-focus grid-cols-[6.5rem_minmax(0,1fr)_3rem] items-center gap-3 py-1.5" style={{ animationDelay: `${200 + i * 110}ms` }}>
      <span className="caps text-[11px] text-navy-600">{label}</span>
      <span className="relative h-1 overflow-hidden rounded-full bg-white/[0.08]">
        <span className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out" style={{ width: `${value * 10}%`, background: color }} />
      </span>
      <span className="text-right text-[13px] tabular-nums text-navy-900">{value}/10</span>
    </div>
  );
}

export function EvaluationView({ ev }) {
  const [, word, cls] = verdictFor(ev.score);
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex animate-focus items-center gap-2 rounded-sm bg-black/30 px-3 py-1.5 ring-1 ring-inset ring-white/[0.12]">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: verdictFor(ev.score)[3] }} />
            <span className={cx('caps text-[11px]', cls)}>{word}</span>
          </div>
          <ScoreRing value={ev.score} size={112} />
        </div>
        <div className="w-full flex-1 space-y-1.5">
          {[
            ['Clarity', ev.clarity],
            ['Relevance', ev.relevance],
            ['Confidence', ev.confidence],
            ['Structure', ev.structure],
          ].map(([l, v], i) => (
            <DimRow key={l} label={l} value={v} i={i} />
          ))}
        </div>
      </div>
      <p className="rounded-sm bg-black/25 p-4 text-[15px] leading-relaxed text-navy-800 ring-1 ring-inset ring-white/[0.08]">{ev.summary}</p>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center gap-1.5 caps text-[11px] text-mint">
            <CheckCircle2 className="h-3.5 w-3.5" /> What worked
          </div>
          <ul className="space-y-1.5">
            {ev.strengths.map((s, i) => (
              <li key={i} className="flex gap-2 text-sm text-navy-700">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-1.5 caps text-[11px] text-sand">
            <AlertCircle className="h-3.5 w-3.5" /> Improve
          </div>
          <ul className="space-y-1.5">
            {ev.improvements.map((s, i) => (
              <li key={i} className="flex gap-2 text-sm text-navy-700">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sand" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rounded-sm bg-brand-soft p-4 ring-1 ring-inset ring-lumen/25">
        <div className="mb-2 caps text-[11px] text-brand-700">Suggested improved answer</div>
        <RichAnswer text={ev.improvedAnswer} className="text-[15px] text-navy-800" />
      </div>
    </div>
  );
}

/** Running order: one numbered cell per question, marked in its score colour once scored. */
function RunningOrder({ questions, results, idx }) {
  const byId = Object.fromEntries(results.map((r) => [r.questionId, r.evaluation.score]));
  return (
    <ol className="mb-6 flex gap-1" aria-label="Interview progress">
      {questions.map((q, i) => {
        const score = byId[q.id];
        const scored = score != null;
        const current = i === idx;
        const skipped = i < idx && !scored;
        return (
          <li
            key={q.id}
            className={cx(
              'relative flex h-8 flex-1 items-center justify-center rounded-[2px] text-[12px] tabular-nums ring-1 ring-inset transition-[background-color,color,box-shadow] duration-300',
              current && !scored && 'bg-white/[0.06] text-lumen ring-lumen/70',
              !current && !scored && !skipped && 'bg-black/25 text-navy-500 ring-white/[0.08]',
              skipped && 'bg-transparent text-navy-400 line-through ring-white/[0.06]'
            )}
            style={scored ? { color: verdictFor(score)[3], background: `${verdictFor(score)[3]}1f`, boxShadow: `inset 0 0 0 1px ${verdictFor(score)[3]}80` } : undefined}
            aria-current={current ? 'step' : undefined}
            title={scored ? `Q${i + 1}: ${score}/10` : skipped ? `Q${i + 1}: skipped` : `Q${i + 1}`}
          >
            {scored ? score : i + 1}
          </li>
        );
      })}
    </ol>
  );
}

function fmtTime(s) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function MockInterview() {
  const { state, dispatch, toast } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const sessions = state.sessions;

  const [sessionId, setSessionId] = useState(params.get('session') || sessions[0]?.id || '');
  const [length, setLength] = useState(5);
  const [shuffled, setShuffled] = useState(true);
  const [mock, setMock] = useState(null); // active run
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState('');
  const [hint, setHint] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const textRef = useRef(null);

  // The requested set may have been deleted (e.g. "Practice again" on an old report): fall back to the newest one.
  const session = useMemo(() => sessions.find((s) => s.id === sessionId) || sessions[0], [sessions, sessionId]);
  const current = mock?.questions[idx];

  useEffect(() => {
    if (!mock || evaluation) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [mock, idx, evaluation]);

  useEffect(() => {
    if (mock && !evaluation) textRef.current?.focus();
  }, [mock, idx, evaluation]);

  if (!sessions.length) {
    return (
      <div className="animate-fade-up">
        <PageHeader title="Mock interview" />
        <EmptyState
          icon={Mic}
          title="Generate questions first"
          description="Mock interviews use your personalized question sets. Create one, then come back to practice."
          action={
            <Button to="/app/generate" icon={Wand2}>Generate questions</Button>
          }
        />
      </div>
    );
  }

  const start = () => {
    if (!session) return;
    const pool = shuffled ? shuffle(session.questions) : session.questions;
    const run = {
      id: uid('m'),
      createdAt: new Date().toISOString(),
      sessionId: session.id,
      jobTitle: session.jobTitle,
      questions: pool.slice(0, Math.min(length, pool.length)),
      results: [],
      completed: false,
    };
    setMock(run);
    setIdx(0);
    setAnswer('');
    setEvaluation(null);
    setSeconds(0);
    setError('');
    setHint(false);
  };

  const submit = async () => {
    if (answer.trim().split(/\s+/).length < 3) return setError('Type a fuller answer before submitting (or skip this question).');
    setError('');
    setLoading(true);
    try {
      const res = await api.evaluate(state.settings.mode, { question: current, answer, analysis: state.analysis, jobTitle: mock.jobTitle });
      setEvaluation(res.evaluation);
      const result = {
        questionId: current.id,
        question: current.question,
        category: current.category,
        difficulty: current.difficulty,
        answer,
        seconds,
        evaluation: res.evaluation,
      };
      const updated = { ...mock, results: [...mock.results, result] };
      setMock(updated);
      dispatch({ type: 'MARK_PRACTICED', sessionId: mock.sessionId, questionId: current.id });
      if (res.fellBack) toast('AI unavailable: used demo scoring');
    } catch (e) {
      setError(e.message || 'Evaluation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const finish = async (run) => {
    if (!run.results.length) {
      toast('Answer at least one question to get a report', 'error');
      setMock(null);
      return;
    }
    setFinishing(true);
    const avgScore = run.results.reduce((s, r) => s + r.evaluation.score, 0) / run.results.length;
    let report = null;
    try {
      report = (
        await api.report(state.settings.mode, {
          jobTitle: run.jobTitle,
          results: run.results.map((r) => ({ question: r.question, category: r.category, score: r.evaluation.score, summary: r.evaluation.summary, evaluation: r.evaluation })),
        })
      ).report;
    } catch (e) {
      console.warn(e);
    }
    const final = { ...run, avgScore, report, completed: true, completedAt: new Date().toISOString() };
    dispatch({ type: 'SAVE_MOCK', mock: final });
    setFinishing(false);
    navigate(`/app/mock/${final.id}`);
  };

  const next = () => {
    if (idx + 1 >= mock.questions.length) return finish(mock);
    setIdx(idx + 1);
    setAnswer('');
    setEvaluation(null);
    setSeconds(0);
    setHint(false);
    setError('');
  };

  // ------------------------------------------------------------- setup
  if (!mock) {
    return (
      <div className="animate-fade-up">
        <PageHeader
          eyebrow="Practice"
          title="Mock interview"
          description="Answer one question at a time, like a real interview. You get a score, feedback on clarity, relevance, confidence and structure, and an improved answer."
        />
        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="p-5 sm:p-6 lg:col-span-3">
            <div className="space-y-5">
              <div>
                <Label htmlFor="sess">Question set</Label>
                <select
                  id="sess"
                  value={session?.id || ''}
                  onChange={(e) => setSessionId(e.target.value)}
                  className="h-11 w-full rounded-md border-0 bg-navy-50 px-3 text-[15px] text-navy-900 ring-1 ring-navy-200 focus:outline-none focus:ring-2 focus:ring-brand-400"
                >
                  {sessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.jobTitle || 'Untitled'}
                      {s.company ? ` · ${s.company}` : ''} · {s.questions.length} questions · {new Date(s.createdAt).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Interview length</Label>
                <div className="grid grid-cols-3 gap-2">
                  {LENGTHS.map((n) => (
                    <button
                      key={n}
                      onClick={() => setLength(n)}
                      aria-pressed={length === n}
                      className={cx(
                        'rounded-sm py-3 text-center ring-1 ring-inset transition-[background-color,color,box-shadow] duration-200',
                        length === n ? 'bg-chalk text-ink ring-chalk' : 'bg-black/25 text-navy-700 ring-white/[0.12] hover:bg-white/[0.04] hover:text-navy-900 hover:ring-white/25'
                      )}
                    >
                      <div className="num font-display text-xl">{n}</div>
                      <div className={cx('text-xs', length === n ? 'text-navy-300' : 'text-navy-400')}>~{n * 3} min</div>
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex cursor-pointer items-center gap-3 rounded-sm bg-black/25 p-3 ring-1 ring-inset ring-white/[0.08] transition-colors hover:ring-white/20">
                <input type="checkbox" checked={shuffled} onChange={(e) => setShuffled(e.target.checked)} className="h-4 w-4 rounded-sm accent-[#c9b3ff]" />
                <Shuffle className="h-4 w-4 text-navy-400" />
                <span className="text-sm text-navy-700">Shuffle question order</span>
              </label>
              <Button size="lg" className="w-full" icon={Play} onClick={start} disabled={!session}>
                Start mock interview
              </Button>
            </div>
          </Card>
          <Card className="p-5 sm:p-6 lg:col-span-2">
            <h3 className="caps font-display text-[17px] text-navy-900">How it works</h3>
            <ol className="mt-4 space-y-4">
              {[
                ['Answer in writing', 'Type your answer as you would say it. Aim for 60–120 seconds of speech.'],
                ['Get scored', 'Each answer is scored out of 10 across four dimensions.'],
                ['Learn from it', 'See what worked, what to improve, and a stronger version of your answer.'],
                ['Review the report', 'Finish to get an overall performance report you can download.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-[12px] tabular-nums text-lumen ring-1 ring-inset ring-lumen/40">{i + 1}</div>
                  <div>
                    <div className="text-sm font-semibold text-navy-800">{t}</div>
                    <div className="text-sm text-navy-500">{d}</div>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------- interview
  const cat = categoryMeta(current.category);
  const words = answer.trim() ? answer.trim().split(/\s+/).length : 0;
  const isLast = idx + 1 >= mock.questions.length;

  return (
    <div className="mx-auto max-w-3xl animate-fade-up">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-navy-600">
          <span aria-hidden className="live-dot h-1.5 w-1.5 rounded-full bg-lumen" />
          <span className="caps text-[12px] text-navy-800">Question {idx + 1} of {mock.questions.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-sm bg-black/25 px-2.5 py-1.5 text-sm tabular-nums text-navy-700 ring-1 ring-inset ring-white/[0.1]">
            <Timer className="h-3.5 w-3.5" />
            {fmtTime(seconds)}
          </span>
          <Button
            variant="ghost"
            size="sm"
            icon={Flag}
            onClick={() => (mock.results.length ? finish(mock) : window.confirm('Leave the interview? No answers have been scored yet.') && setMock(null))}
            loading={finishing}
          >
            End
          </Button>
        </div>
      </div>
      <RunningOrder questions={mock.questions} results={mock.results} idx={idx} />

      <Card className="p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap gap-1.5">
          <Badge className={cat.color} icon={cat.icon}>
            {current.category}
          </Badge>
          <Badge>{current.difficulty}</Badge>
        </div>
        <h2 key={current.id} className="animate-focus text-2xl font-light leading-snug text-navy-900 text-balance sm:text-[28px]">
          {current.question}
        </h2>

        {!evaluation ? (
          <div className="mt-6">
            <Textarea
              ref={textRef}
              rows={9}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer as if you were speaking to the interviewer…"
              aria-label="Your answer"
              disabled={loading}
              onKeyDown={(e) => (e.metaKey || e.ctrlKey) && e.key === 'Enter' && submit()}
            />
            <div className="mt-2 flex items-center justify-between text-xs text-navy-400">
              <span>
                {words} words {words > 0 && `· ~${Math.max(1, Math.round(words / 2.3))}s spoken`}
              </span>
              <span className="hidden sm:inline">Ctrl/⌘ + Enter to submit</span>
            </div>

            {hint && current.keyPoints?.length > 0 && (
              <div className="mt-4 animate-fade-up rounded-md bg-sand/[0.07] p-4 ring-1 ring-sand/30">
                <div className="mb-1.5 flex items-center justify-between caps text-xs font-extrabold text-sand">
                  <span className="flex items-center gap-1.5">
                    <Lightbulb className="h-3.5 w-3.5" /> Points to cover
                  </span>
                  <button onClick={() => setHint(false)} aria-label="Hide hint">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <ul className="list-inside list-disc space-y-0.5 text-sm text-navy-800">
                  {current.keyPoints.map((k, i) => (
                    <li key={i}>{k}</li>
                  ))}
                </ul>
              </div>
            )}

            {error && (
              <div className="mt-4">
                <Alert tone="error">{error}</Alert>
              </div>
            )}

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <div className="flex gap-2">
                {!hint && (
                  <Button variant="ghost" icon={Lightbulb} onClick={() => setHint(true)}>
                    Hint
                  </Button>
                )}
                <Button variant="ghost" icon={SkipForward} onClick={next} disabled={loading}>
                  Skip
                </Button>
              </div>
              <Button icon={Send} onClick={submit} loading={loading} size="lg">
                {loading ? 'Evaluating…' : 'Submit answer'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 animate-fade-up space-y-6">
            <details className="rounded-md bg-navy-50 p-4 ring-1 ring-navy-100">
              <summary className="cursor-pointer text-sm font-semibold text-navy-700">Your answer</summary>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-navy-600">{answer}</p>
            </details>
            <EvaluationView ev={evaluation} />
            <div className="flex justify-end border-t border-navy-100 pt-5">
              <Button size="lg" icon={isLast ? Flag : ArrowRight} onClick={next} loading={finishing}>
                {isLast ? 'Finish & see report' : 'Next question'}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
