// Answer writing for the offline demo engine.
//
// Rules this file follows:
// - Technical knowledge (how a tool works, trade-offs, method) is written out in
//   full. It is general knowledge, not invented experience.
// - Personal facts the resume does not contain stay as short [ADD: ...] placeholders
//   (never more than three per answer).
// - Every answer grows with difficulty: Beginner is a clear core answer; each
//   level above adds the next layer of depth (trade-offs, mechanism, scale/judgement).

// ---------------------------------------------------------------- helpers
export function listJoin(items) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function lowerFirst(s = '') {
  const t = s.replace(/\.$/, '');
  return t && /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
}

const VERB_RE = /^(built|led|wrote|ran|made|cut|grew|drove|won|set|took|taught|sold|kept|brought|spoke|oversaw|began|rebuilt|shipped|\w+ed)\b/i;
/** Turns a resume bullet into first-person speech: "Built X" -> "I built X". */
export function did(s = '') {
  const t = lowerFirst(s);
  return VERB_RE.test(s.trim()) ? `I ${t}` : t;
}

const LEVEL = { Beginner: 0, Intermediate: 1, Advanced: 2, Expert: 3 };
export const levelOf = (c) => LEVEL[c.difficulty] ?? 1;

// Story, HR and similar answers have no "technical depth" layer, so they start one layer
// deeper and Expert answers get a closing leadership-level sentence instead.
const SHALLOW = new Set(['Technical', 'Project-Based']);
const CODA = {
  'Personal Introduction': 'If you remember one thing, it is the through-line: I take ownership of outcomes, not just tasks, and that is what I would bring to this role.',
  'HR Interview': 'I would rather be transparent about my priorities up front, because alignment now prevents disappointment on both sides later.',
  'Resume-Based': 'I would welcome you digging into any number on my resume; being able to defend every claim in detail is the standard I hold myself to.',
  Behavioral: 'Looking at it the way a leader would, I extract the pattern from the story and turn it into a team practice, so the lesson outlasts the incident.',
  'Scenario-Based': 'Whatever the specifics, I would document the decision and its rationale and set a point to review it, because good judgement under uncertainty means being explicit about what would change my mind.',
  'Problem-Solving': 'I would end by stating what would prove me wrong and how I would check it, so the answer is a hypothesis with a test, not a guess.',
  'Leadership & Teamwork': 'I judge my leadership by whether the team could run well without me, so I measure the outcome by how much stronger the team is afterwards.',
  'Tricky Questions': 'The common thread is accountability: I would rather name the issue plainly and show what I am doing about it than defend myself.',
};

/** Join answer layers up to the question's difficulty; deeper layers start a new paragraph. */
function layers(c, parts) {
  const lvl = levelOf(c);
  const shallow = !c.category || SHALLOW.has(c.category);
  const n = shallow ? lvl + 1 : Math.min(lvl + 2, 4);
  const upto = parts.slice(0, n).filter(Boolean);
  if (!shallow && lvl === 3 && CODA[c.category]) upto.push(CODA[c.category]);
  return upto.reduce((out, p, i) => (i === 0 ? p : `${out}${i >= 2 ? '\n\n' : ' '}${p}`), '');
}

const hasNum = (s) => /\d/.test(s || '');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** A resume bullet that mentions the skill, else null. */
function bulletFor(c, skill) {
  const re = new RegExp(skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  return c.highlights.find((x) => re.test(x.h)) || null;
}

// ---------------------------------------------------------------- skill knowledge
// purpose / concepts / tradeoff / practice / perf / pitfall / deep / scale
const KB = {
  javascript: {
    purpose: 'build interactive behaviour in the browser and, through Node.js, on the server, so one language covers the whole stack',
    concepts: 'the event loop and call stack, closures, prototypes and `this`, and promises with async/await',
    tradeoff: "It is flexible and has the largest ecosystem, but it is dynamically typed and single-threaded, so type mistakes surface at runtime and CPU-heavy work blocks everything else. For larger codebases I add TypeScript, and I move heavy computation to workers",
    practice: 'unit tests for pure logic, integration tests around I/O and the DOM, ESLint and Prettier enforced in CI, and code review that looks hard at async error handling',
    perf: 'Almost every JavaScript slowdown is either blocking the main thread or doing too much work per render or request. I profile first, then fix with memoization, batching, debouncing, lazy loading, or by moving work into a Web Worker or worker thread',
    pitfall: 'unhandled promise rejections and shared mutable state across async calls. The rule I follow is to always await or return a promise, and to keep state changes explicit and local',
    deep: 'Mechanically, the event loop runs one macrotask at a time and drains the microtask queue (promise callbacks) after each, so a long synchronous loop or an endless chain of microtasks starves rendering and I/O. That is why chunking work and yielding matters',
    scale: 'At scale I care about bundle size and startup cost, memory leaks from listeners and closures that are never released, and real-user performance metrics rather than only local profiles',
  },
  typescript: {
    purpose: 'add a static type system on top of JavaScript so whole classes of bugs are caught at compile time and refactoring is safe',
    concepts: 'structural typing, generics, union and intersection types with narrowing, and utility types like Partial, Pick and Record',
    tradeoff: "Types document intent and make large refactors safe, but they add build tooling and can be over-engineered. I type the boundaries carefully (API responses, public functions) and avoid clever type-level code that teammates cannot read",
    practice: 'strict mode on, no implicit any, runtime validation (for example zod) at trust boundaries because types vanish at runtime, and tests that cover behaviour rather than types',
    perf: "TypeScript itself is compile-time only, so runtime slowness is a JavaScript problem. Where types matter for speed is build time: I use project references and incremental builds, and keep type-heavy generics under control",
    pitfall: 'treating `as` casts and `any` as an escape hatch. A cast is a promise the compiler cannot check, so I prefer type guards and validation at the edges',
    deep: 'Because typing is structural, two unrelated types with the same shape are interchangeable, which is convenient but can hide mistakes; branded types and discriminated unions let me make illegal states unrepresentable',
    scale: 'In a large monorepo the concern is compile time and API stability: shared types become a contract between teams, so I version them deliberately and avoid leaking internal types',
  },
  python: {
    purpose: 'write readable code quickly for scripting, backend services, automation, and data and ML work, backed by a very large library ecosystem',
    concepts: 'dynamic typing and duck typing, generators and iterators, decorators and context managers, and how the GIL affects threads',
    tradeoff: "It is fast to write and has excellent libraries, but pure Python is slower than compiled languages and the GIL limits CPU-bound threading. I use multiprocessing or native libraries (NumPy, C extensions) for heavy compute, and asyncio for I/O-bound work",
    practice: 'pytest with fixtures, type hints checked by mypy, black and ruff in CI, virtual environments with pinned dependencies, and small pure functions that are easy to test',
    perf: 'I profile with cProfile or py-spy before touching code, because the hot spot is rarely where I expect. Typical wins are replacing Python loops with vectorized NumPy or pandas operations, using generators to avoid loading everything into memory, caching expensive calls, and batching I/O',
    pitfall: 'mutable default arguments and late-binding closures in loops. Both produce surprising shared state, so I default to None and build the object inside the function',
    deep: 'The GIL means only one thread executes Python bytecode at a time, so threads help with I/O waits but not CPU-bound work; for that I use processes, or release the GIL inside native code',
    scale: 'At scale I think about memory per worker, cold-start and dependency size, and when to rewrite a hot path in a faster language rather than stretching Python past what it is good at',
  },
  java: {
    purpose: 'build large, long-lived, strongly typed backend systems that run on the JVM with mature tooling and concurrency support',
    concepts: 'OOP and interfaces, the collections framework, the JVM memory model and garbage collection, and concurrency with executors and CompletableFuture',
    tradeoff: "It gives type safety, great tooling and predictable performance, but it is verbose and the JVM has a heavier startup and memory footprint. For services that need fast cold starts I look at GraalVM native images or a lighter runtime",
    practice: 'JUnit and Mockito for unit tests, integration tests with Testcontainers, static analysis such as SpotBugs or Sonar, and code review for thread safety and resource handling',
    perf: 'I use a profiler (JFR or VisualVM) rather than guessing, and look at allocation rate, GC pauses, N+1 queries and lock contention. Fixes are usually batching queries, reducing object churn, tuning the pool sizes, or choosing the right collector',
    pitfall: 'memory leaks through static collections and unclosed resources, and subtle thread-safety bugs from shared mutable state. I use try-with-resources and prefer immutable objects',
    deep: 'Garbage collection is generational: most objects die young, so short-lived allocations are cheap, but a high promotion rate into the old generation causes long pauses, which is why allocation patterns matter more than raw heap size',
    scale: 'At scale the questions are GC tuning against latency targets, connection and thread pool sizing, and backwards-compatible API evolution across many services',
  },
  react: {
    purpose: 'build user interfaces as a tree of components whose output is a function of state, so the UI stays in sync with data',
    concepts: 'components and props, state and hooks (useState, useEffect, useMemo), the virtual DOM with reconciliation, and one-way data flow',
    tradeoff: "It is flexible and has a huge ecosystem, but it is only a view library, so routing, data fetching and state management are my decisions, and it is easy to cause needless re-renders. I keep state as local as possible and lift it only when needed",
    practice: 'React Testing Library that tests behaviour the way a user experiences it, small focused components, custom hooks for shared logic, ESLint with the hooks rules, and accessibility checks',
    perf: 'I measure with the React DevTools Profiler first. The usual causes are re-rendering large subtrees, unstable props or inline objects, and big lists. I fix with memoization where the profiler justifies it, splitting components, virtualizing long lists, code splitting, and keeping state close to where it is used',
    pitfall: 'stale closures and wrong dependency arrays in useEffect, and effects used to derive state that should just be computed during render. Following the exhaustive-deps lint rule prevents most of it',
    deep: 'React re-renders a component when its state or props change and then diffs the resulting tree against the previous one; keys tell it which list items are the same, so unstable keys cause remounts and lost state. Concurrent rendering lets it interrupt low-priority work to keep input responsive',
    scale: 'In a large app I think about a shared design system, a clear boundary between server state (a cache like React Query) and client state, bundle budgets per route, and error boundaries so one failing widget cannot take down the page',
  },
  'node.js': {
    purpose: 'run JavaScript on the server with a non-blocking, event-driven model that handles many concurrent I/O-bound connections efficiently',
    concepts: 'the event loop and libuv thread pool, streams, middleware, error-first callbacks versus promises, and the difference between I/O-bound and CPU-bound work',
    tradeoff: "It excels at I/O-heavy APIs and real-time features and shares code with the frontend, but a CPU-heavy task blocks the single event loop. I keep handlers non-blocking and push heavy work to worker threads or a queue",
    practice: 'integration tests with Supertest against the real routes, unit tests for services, input validation at the edge, centralized error handling, and structured logging',
    perf: 'I check event-loop lag and use the Node profiler or clinic.js. Common culprits are synchronous work in a request path, N+1 database calls, missing indexes, and big JSON payloads. Fixes are caching, batching, streaming responses, pagination, and offloading CPU work',
    pitfall: 'an unhandled rejection or uncaught exception taking down the process, and forgetting that one blocking call stalls every request. I add global error handling and keep handlers async',
    deep: 'Node runs JavaScript on a single thread; I/O is delegated to the OS or libuv, and callbacks return through the event loop phases. That is why one 200ms synchronous function adds 200ms of latency to every other request in flight',
    scale: 'To scale I run multiple processes (cluster or containers) behind a load balancer, keep services stateless, put sessions and caches in Redis, apply backpressure and rate limits, and watch event-loop lag and p99 latency',
  },
  sql: {
    purpose: 'query and manipulate relational data declaratively, with joins, aggregation and transactions that keep data consistent',
    concepts: 'joins, GROUP BY and window functions, indexes, normalization, and transactions with ACID guarantees',
    tradeoff: "Relational databases give strong consistency and powerful querying, but scaling writes horizontally is harder and the schema is rigid. I normalize for correctness and denormalize deliberately when a read path needs it",
    practice: 'versioned migrations, parameterized queries to prevent injection, tests against a real database, and reviewing query plans for anything that touches large tables',
    perf: 'I start with EXPLAIN ANALYZE to see whether the query scans or uses an index. The fixes are the right composite index (column order matters), removing SELECT *, avoiding functions on indexed columns, fixing N+1 patterns with joins, and paginating with keyset rather than OFFSET',
    pitfall: 'implicit assumptions about NULL, missing indexes on foreign keys, and long transactions that hold locks. I handle NULLs explicitly and keep transactions short',
    deep: 'The planner chooses a plan from table statistics, so stale statistics or a poorly selective index leads to a bad plan. Isolation levels trade anomalies (dirty, non-repeatable and phantom reads) against concurrency, and I pick the weakest level that is still correct',
    scale: 'At scale I consider read replicas, partitioning, connection pooling, caching hot reads, and which workloads belong in an analytics store instead of the transactional database',
  },
  postgresql: {
    purpose: 'store relational data with strong ACID guarantees, rich types such as JSONB, and powerful indexing and extensions',
    concepts: 'MVCC, B-tree and GIN indexes, transactions and isolation levels, and VACUUM',
    tradeoff: "It is feature-rich and reliable with excellent SQL support, but vertical scaling comes first and sharding needs extra tooling. It is my default unless a workload clearly needs something specialized",
    practice: 'migrations in version control, constraints and foreign keys enforcing integrity in the database, EXPLAIN ANALYZE on slow queries, and PgBouncer for connection pooling',
    perf: 'I read the EXPLAIN ANALYZE plan, add composite or partial indexes, use GIN indexes for JSONB or full-text search, avoid sequential scans on large tables, and keep autovacuum healthy so bloat does not slow queries',
    pitfall: 'long-running transactions that block VACUUM and cause bloat, and exhausting connections because each connection is a process. A pooler fixes the second',
    deep: 'MVCC means readers never block writers because each transaction sees a snapshot, but dead row versions accumulate until VACUUM cleans them up, which is why autovacuum tuning and transaction length matter',
    scale: 'At scale: read replicas with replication-lag awareness, table partitioning, connection pooling, careful online migrations that avoid long locks, and backups with tested point-in-time recovery',
  },
  mongodb: {
    purpose: 'store flexible JSON-like documents with a schema that can evolve, and scale horizontally through sharding',
    concepts: 'documents and collections, embedding versus referencing, indexes, the aggregation pipeline, and replica sets',
    tradeoff: "It suits data that is naturally document-shaped and changes often, but joins are weaker and careless schema design leads to duplication and inconsistency. I embed data that is read together and reference data that grows without bound",
    practice: 'schema validation, indexes designed from the query patterns, tests against a real instance, and monitoring slow queries with the profiler',
    perf: 'I use explain() to confirm queries use indexes, create compound indexes that follow the equality-sort-range rule, project only needed fields, avoid unbounded arrays inside documents, and push work into the aggregation pipeline',
    pitfall: 'unbounded array growth that pushes documents toward the 16MB limit, and missing indexes that turn queries into collection scans',
    deep: 'Choosing a good shard key is the critical decision: a monotonically increasing key creates a hot shard, while a high-cardinality, well-distributed key spreads writes and keeps queries targeted',
    scale: 'At scale I think about shard-key choice, replica-set read preferences and write concerns, and what consistency the product really needs',
  },
  redis: {
    purpose: 'serve data from memory with very low latency, usually as a cache, session store, rate limiter, queue or leaderboard',
    concepts: 'data structures (strings, hashes, sets, sorted sets), TTL and eviction policies, persistence with RDB and AOF, and pub/sub',
    tradeoff: "It is extremely fast, but memory is expensive and cached data can be stale. I use it for data that can be rebuilt, and set explicit TTLs and an eviction policy so it cannot grow without bound",
    practice: 'consistent key naming with namespaces, always setting a TTL on cache entries, treating the cache as optional so the app works on a miss, and monitoring hit rate and memory',
    perf: "The gain comes from caching expensive reads with a cache-aside pattern: check the cache, on a miss read from the database and store the result with a TTL. I watch hit rate, avoid huge keys, and use pipelining to cut round trips",
    pitfall: 'cache stampedes when a popular key expires and many requests hit the database at once, and stale data after writes. I add jittered TTLs, request coalescing, and invalidate or update on write',
    deep: 'Redis executes commands on a single thread, which makes operations atomic but means one slow command (like KEYS on a big keyspace) blocks everyone, so I use SCAN and avoid O(N) commands on hot paths',
    scale: 'At scale: Redis Cluster for sharding, replicas with Sentinel or managed failover, and a plan for what happens if the cache is cold or down so the database is not overwhelmed',
  },
  docker: {
    purpose: 'package an application with its dependencies into a portable image so it runs the same on a laptop, in CI and in production',
    concepts: 'images and layers, containers as isolated processes using namespaces and cgroups, Dockerfiles, volumes and networks',
    tradeoff: "Containers give consistency and fast startup, but they share the host kernel so isolation is weaker than a VM, and stateful workloads need careful volume handling. I keep containers stateless and immutable",
    practice: 'small base images, multi-stage builds, running as a non-root user, pinning versions, a .dockerignore, and scanning images for vulnerabilities in CI',
    perf: 'I shrink image size with multi-stage builds, order Dockerfile steps so dependency layers are cached, set sensible resource limits, and avoid running heavy work at container startup',
    pitfall: 'baking secrets into an image, using the latest tag, and running as root. Secrets come from the environment or a secret manager, and images are tagged with immutable versions',
    deep: 'Each Dockerfile instruction creates a layer, and a change invalidates every layer after it, which is why copying package manifests and installing dependencies before copying source makes builds dramatically faster',
    scale: 'At scale the concerns are an image supply chain (signed, scanned, minimal images), a registry strategy, and orchestration with health checks, resource requests and graceful shutdown',
  },
  kubernetes: {
    purpose: 'orchestrate containers across a cluster, handling scheduling, scaling, self-healing and rolling deployments declaratively',
    concepts: 'pods, deployments, services and ingress, ConfigMaps and Secrets, probes, and the control loop that reconciles desired and actual state',
    tradeoff: "It gives resilience and a standard deployment model, but it adds real operational complexity, so it only pays off once the team has enough services and scale. For a small app a managed PaaS is often the better choice",
    practice: 'everything declared in version-controlled manifests or Helm, resource requests and limits, readiness and liveness probes, and rolling updates with a tested rollback',
    perf: 'I set accurate requests and limits so the scheduler packs nodes well, use the Horizontal Pod Autoscaler on a meaningful metric, and look at throttling and OOM kills before blaming the application',
    pitfall: 'missing readiness probes (traffic hits a pod before it is ready), no resource limits, and treating pods as long-lived. Pods are disposable, so state must live outside them',
    deep: "The control plane runs reconciliation loops: you declare desired state and controllers continuously drive the cluster toward it, which is why a crashed pod is simply replaced, and why a bad config can be rolled out to every replica just as reliably",
    scale: 'At scale I think about multi-zone availability, pod disruption budgets, network policies, cost via right-sizing and autoscaling, and a GitOps flow so every change is reviewed and reversible',
  },
  aws: {
    purpose: 'run infrastructure and managed services on demand, so a team can scale and pay for what it uses instead of owning hardware',
    concepts: 'IAM and least privilege, VPCs and subnets, compute options (EC2, ECS, Lambda), storage (S3, EBS), and managed databases (RDS, DynamoDB)',
    tradeoff: "Managed services remove operational work and scale quickly, but they cost more at steady high load and create some lock-in. I pick managed services for undifferentiated work and keep the core logic portable",
    practice: 'infrastructure as code, least-privilege IAM roles instead of long-lived keys, multi-AZ deployments, tagging for cost tracking, and CloudWatch alarms',
    perf: 'I look at CloudWatch metrics and traces to find the bottleneck, then right-size instances, add caching (ElastiCache or CloudFront), use read replicas, and move slow work to queues (SQS) so requests return quickly',
    pitfall: 'over-broad IAM permissions, publicly exposed S3 buckets, and unexpected bills from idle resources or data transfer. I use least privilege, block public access by default, and set budgets and alerts',
    deep: 'Reliability comes from designing for failure: spread across availability zones, make services stateless, use health checks and auto scaling, and remember the shared responsibility model, where AWS secures the platform and I secure what runs on it',
    scale: 'At scale I think about multi-region disaster recovery with defined RPO and RTO, cost governance (savings plans, right-sizing), account structure and guardrails, and observability across services',
  },
  git: {
    purpose: 'track changes, collaborate safely on shared code, and make any change reviewable and reversible',
    concepts: 'commits as snapshots, branches, merge versus rebase, the staging area, and remotes',
    tradeoff: "Rebasing gives a clean linear history but rewrites commits, so I only do it on my own branches; merging preserves history but can be noisy. I follow whichever the team has agreed on",
    practice: 'small focused commits with clear messages, short-lived feature branches, pull requests with review, and protected main branches with required CI',
    perf: 'For large repositories I use shallow or partial clones, sparse checkout, and keep large binary files out of history with Git LFS',
    pitfall: 'force-pushing over shared history and committing secrets. For secrets, removing the file is not enough: the credential must be rotated because it remains in history',
    deep: 'A commit is an immutable snapshot identified by a hash that includes its parent, which is why rewriting history changes every descendant hash; reflog lets me recover from most mistakes',
    scale: 'On big teams a branching strategy (trunk-based with feature flags versus release branches), code owners and automated checks matter far more than any single git command',
  },
  'rest apis': {
    purpose: 'expose resources over HTTP with a predictable, stateless interface that many different clients can use',
    concepts: 'resources and URLs, HTTP verbs and idempotency, status codes, statelessness, pagination, and versioning',
    tradeoff: "REST is simple, cacheable and universally understood, but it can cause over-fetching or many round trips for complex screens, where GraphQL or a purpose-built endpoint can be better",
    practice: 'consistent naming, correct status codes, input validation, contract tests against an OpenAPI spec, authentication and rate limiting on every endpoint, and idempotency keys for unsafe retries',
    perf: 'I add pagination and filtering, HTTP caching with ETags, compression, avoid N+1 queries behind an endpoint, and move slow work to background jobs while returning 202 Accepted',
    pitfall: 'breaking changes shipped without versioning, and non-idempotent endpoints that double-charge when a client retries. I make PUT and DELETE idempotent and use idempotency keys for POST',
    deep: 'Idempotency is what makes retries safe in an unreliable network: GET, PUT and DELETE should give the same result when repeated, and for POST I accept a client-supplied key and store the result so a retry returns the original response',
    scale: 'At scale I think about an API gateway for auth and rate limiting, backward-compatible evolution, consumer-driven contract tests, and deprecation policies so teams can change independently',
  },
  graphql: {
    purpose: 'let clients ask for exactly the fields they need in a single request against a typed schema',
    concepts: 'schema and types, queries, mutations and subscriptions, resolvers, and the N+1 problem with DataLoader',
    tradeoff: "It removes over-fetching and gives a strongly typed contract, but caching is harder than REST, and an unbounded query can be expensive, so I add depth and complexity limits",
    practice: 'schema-first design, DataLoader to batch resolver calls, query cost limits, persisted queries, and tests of resolvers and the schema',
    perf: 'The classic problem is N+1 resolver calls, which I fix with DataLoader batching. I also cache at the resolver and CDN layers, use persisted queries, and limit query depth',
    pitfall: 'exposing a schema that mirrors the database so every internal change breaks clients, and forgetting authorization at the field level',
    deep: 'Because each field has its own resolver, a single query can fan out into hundreds of database calls unless they are batched per request, which is why DataLoader and query cost analysis are essential',
    scale: 'At scale I consider schema federation across teams, field deprecation instead of versions, and observability per operation rather than per URL',
  },
  kafka: {
    purpose: 'move high volumes of events between services durably, decoupling producers from consumers and allowing replay',
    concepts: 'topics and partitions, consumer groups and offsets, ordering guarantees per partition, replication, and retention',
    tradeoff: "It gives durability, ordering within a partition and huge throughput, but it is operationally heavy and eventually consistent. It is the wrong tool for simple request-reply or a handful of low-volume messages",
    practice: 'idempotent consumers, a dead-letter topic for poison messages, schema management, and monitoring consumer lag',
    perf: 'Throughput scales with partition count and batching; I tune batch size and linger time, use compression, and watch consumer lag to see whether consumers keep up',
    pitfall: 'assuming exactly-once delivery. Delivery is at-least-once by default, so consumers must be idempotent, and a poison message must not block a partition forever',
    deep: 'Ordering is only guaranteed within a partition, so I choose the message key (for example the order ID) so related events land on the same partition, and committing offsets after processing is what gives at-least-once semantics',
    scale: 'At scale I plan partition counts up front, replication factor and min in-sync replicas for durability, rebalancing behaviour, and retention and compaction against storage cost',
  },
  microservices: {
    purpose: 'split a system into independently deployable services so teams can ship and scale parts of it separately',
    concepts: 'service boundaries aligned to business domains, API contracts, async messaging versus synchronous calls, and independent data ownership',
    tradeoff: "Independent deployment and scaling come at the cost of network failures, distributed data consistency and operational overhead. A well-structured monolith is often the better start, and I split only when team or scaling pressure justifies it",
    practice: 'consumer-driven contract tests, centralized logging and distributed tracing, timeouts and retries with backoff, circuit breakers, and health checks',
    perf: 'I use distributed tracing to find which hop adds latency, reduce chatty calls through coarser APIs or events, cache, and make non-critical work asynchronous',
    pitfall: 'a distributed monolith where services share a database or must deploy together. If two services always change together, the boundary is wrong',
    deep: 'There are no cross-service transactions, so consistency uses patterns like sagas with compensating actions and the outbox pattern to publish events reliably alongside a database write',
    scale: 'At scale the hard parts are organisational: clear ownership, a platform that makes the right way the easy way, SLOs per service, and managing cascading failures with bulkheads and circuit breakers',
  },
  'system design': {
    purpose: 'turn requirements into an architecture that meets scale, latency, reliability and cost goals',
    concepts: 'load balancing, caching, database choice and sharding, queues, replication, and CAP and consistency trade-offs',
    tradeoff: "Every choice trades something: caching buys speed for staleness, replication buys availability for consistency, and microservices buy autonomy for complexity. I state the trade-off explicitly",
    practice: 'start from requirements and numbers, design the simplest thing that works, then evolve it for the bottleneck that the numbers reveal',
    perf: 'I find the bottleneck by estimating load, then add caching, indexing, async processing or sharding for that specific constraint rather than everywhere',
    pitfall: 'designing for scale that does not exist yet. I design for roughly ten times current load, not a thousand',
    deep: 'The CAP trade-off is really about behaviour during a partition: do you stay available and risk stale reads, or refuse requests to stay consistent. The answer depends on the business cost of each',
    scale: 'At scale I add multi-region design, capacity planning, graceful degradation, and SLOs with error budgets that decide how much risk the team can take',
  },
  html: {
    purpose: 'give web content its structure and meaning so browsers, assistive technology and search engines can understand it',
    concepts: 'semantic elements, forms and validation, the accessibility tree, and how the browser builds the DOM',
    tradeoff: "Semantic HTML gives accessibility and SEO for free, whereas div-heavy markup needs ARIA to compensate and still often falls short",
    practice: 'semantic landmarks, one h1 and a logical heading order, labelled form controls, alt text, and validating with an accessibility checker plus manual keyboard testing',
    perf: 'I avoid render-blocking resources, lazy-load below-the-fold images with explicit dimensions to prevent layout shift, and keep the DOM small',
    pitfall: 'clickable divs instead of buttons, which breaks keyboard and screen-reader use, and missing labels on form inputs',
    deep: 'The browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, then does layout and paint, so scripts and styles that block parsing delay first paint',
    scale: 'At scale I rely on a component library with accessibility built in and automated checks in CI, so quality does not depend on each developer remembering every rule',
  },
  css: {
    purpose: 'control layout, spacing, colour and responsive behaviour of a page, separate from its content',
    concepts: 'the box model, specificity and the cascade, Flexbox and Grid, and responsive design with media and container queries',
    tradeoff: "CSS is powerful but global, so large codebases suffer from specificity wars. I use a convention or scoping (BEM, CSS Modules or utility classes) and design tokens for consistency",
    practice: 'mobile-first layouts, design tokens as CSS variables, avoiding !important, and visual regression checks for key components',
    perf: 'I keep selectors simple, animate only transform and opacity so the GPU can handle it, avoid layout thrashing, and ship only the CSS a page needs',
    pitfall: 'fixed pixel layouts that break on small screens and over-nested selectors that become impossible to override. Relative units and flat selectors avoid both',
    deep: "Specificity is computed from the selector (IDs, then classes, then elements), and the cascade then uses source order for ties, which explains most 'why is my style not applied' bugs",
    scale: 'At scale a design system with tokens and documented components keeps dozens of contributors visually consistent and makes theming and dark mode a configuration change',
  },
  'next.js': {
    purpose: 'build React applications with server-side rendering, static generation, file-based routing and API routes built in',
    concepts: 'SSR versus SSG versus ISR, server and client components, file-system routing, data fetching, and image and font optimization',
    tradeoff: "It improves SEO and first-load performance and gives a full-stack framework, but it ties me to its conventions and a server runtime for SSR, and the caching model needs care",
    practice: 'choosing the rendering mode per page, tests for components and route handlers, and monitoring Core Web Vitals in production',
    perf: 'I statically generate or cache what does not change, stream the rest, use the Image component and dynamic imports, and keep client components small to limit shipped JavaScript',
    pitfall: 'making everything a client component and losing the benefit of server rendering, and stale cached data from not understanding revalidation',
    deep: 'Server components run only on the server and send rendered output, not their JavaScript, so moving data fetching there shrinks bundles and removes client-side waterfalls',
    scale: 'At scale I think about CDN and cache strategy, revalidation policies, edge versus regional rendering, and how a deploy invalidates caches',
  },
  angular: {
    purpose: 'build large single-page applications with a full framework that includes routing, forms, HTTP and dependency injection',
    concepts: 'components and modules, dependency injection, RxJS observables, change detection, and reactive forms',
    tradeoff: "It is opinionated, which gives consistency on large teams, but it has a steeper learning curve and more boilerplate than lighter libraries",
    practice: 'OnPush change detection, unsubscribing or using the async pipe, TestBed unit tests, lazy-loaded feature modules, and strict TypeScript',
    perf: 'I use OnPush, trackBy for lists, lazy loading, and avoid heavy computation in templates; the profiler shows which components re-run change detection',
    pitfall: 'subscription leaks from unmanaged observables, and nested subscribes instead of using RxJS operators like switchMap',
    deep: 'Change detection by default re-checks every component after any async event, which is why OnPush with immutable inputs (or signals) reduces work dramatically',
    scale: 'At scale I enforce module boundaries, shared libraries in a monorepo, and consistent state management so many teams can work in one codebase',
  },
  vue: {
    purpose: 'build reactive user interfaces with an approachable, incrementally adoptable framework',
    concepts: 'reactivity with refs and computed values, the Composition API, single-file components, props and emits, and Pinia for state',
    tradeoff: "It has a gentle learning curve and good defaults, but the ecosystem and hiring pool are smaller than React's, and the flexibility of two API styles needs team conventions",
    practice: 'Vue Test Utils with Vitest, small components, typed props, and composables for shared logic',
    perf: 'I use computed for derived values, v-memo or shallow refs for large structures, virtual scrolling for long lists, and async components for code splitting',
    pitfall: 'losing reactivity by destructuring reactive objects, and mutating props instead of emitting events',
    deep: "Vue's reactivity tracks which reactive values a render reads and re-runs only the affected effects, so fine-grained updates need fewer manual optimizations than a diff-everything approach",
    scale: 'At scale I standardize on the Composition API with TypeScript, central state in Pinia, and a shared component library',
  },
  django: {
    purpose: 'build database-backed web applications quickly with an ORM, admin, authentication and security protections included',
    concepts: 'models and the ORM, views and URL routing, middleware, migrations, and the request/response cycle',
    tradeoff: "It is batteries-included and productive, but it is opinionated and synchronous by default, so very high-concurrency workloads need care (async views, workers or queues)",
    practice: 'pytest-django, factory fixtures, keeping business logic out of views, running migrations in CI, and the built-in security settings turned on',
    perf: 'The usual problem is N+1 queries, fixed with select_related and prefetch_related; I also add database indexes, cache expensive views, and move slow work to Celery',
    pitfall: 'N+1 queries hidden behind innocent-looking template loops, and editing applied migrations. I check queries with django-debug-toolbar and add new migrations instead of altering old ones',
    deep: 'QuerySets are lazy and only hit the database when evaluated, so understanding when a query actually runs (iteration, slicing, len, bool) explains most ORM performance bugs',
    scale: 'At scale I use read replicas, caching, connection pooling, background workers, and keep apps small and decoupled',
  },
  'spring boot': {
    purpose: 'build production-ready Java services quickly with auto-configuration, dependency injection and embedded servers',
    concepts: 'inversion of control and beans, auto-configuration, Spring Data repositories, REST controllers, and profiles',
    tradeoff: "It is very productive and has a deep ecosystem, but auto-configuration can feel like magic when something goes wrong and startup and memory use are higher than lighter frameworks",
    practice: 'layered architecture, constructor injection, @SpringBootTest with slices for faster tests, Testcontainers, and Actuator health and metrics',
    perf: 'I fix N+1 queries (fetch joins or entity graphs), size connection and thread pools properly, cache with Spring Cache, and profile startup and GC behaviour',
    pitfall: 'lazy-loading exceptions outside a transaction and circular dependencies. Keeping transaction boundaries in the service layer and using constructor injection prevents both',
    deep: 'Spring wraps beans in proxies to implement transactions and caching, which is why calling an @Transactional method from within the same class bypasses the proxy and silently does nothing',
    scale: 'At scale I use externalised configuration, resilience patterns (circuit breakers, retries), distributed tracing, and keep each service small with clear boundaries',
  },
  'machine learning': {
    purpose: 'learn patterns from data to make predictions or decisions that would be impractical to hand-code',
    concepts: 'supervised versus unsupervised learning, train/validation/test splits, overfitting and regularization, feature engineering, and evaluation metrics',
    tradeoff: "More complex models can capture more but overfit, are harder to explain and cost more to serve. I start with a simple baseline and only add complexity if it earns its keep on held-out data",
    practice: 'a strict train/validation/test split with no leakage, a baseline, cross-validation, tracking experiments, and metrics that match the business cost of errors (precision and recall rather than just accuracy)',
    perf: "To improve a model I look at the data first (quality, labels, leakage, class balance), then features, then the model; most gains come from the data. For serving speed I reduce model size, batch requests or use quantization",
    pitfall: 'data leakage, where information from the future or the test set sneaks into training and makes metrics look wonderful until production. I split by time where relevant and fit all preprocessing on the training set only',
    deep: 'The bias-variance trade-off explains the behaviour: high bias underfits, high variance overfits, and regularization, more data, or simpler models move you along that curve. Accuracy misleads on imbalanced data, so I use PR curves and calibrated thresholds',
    scale: 'In production the hard parts are monitoring for data and concept drift, retraining pipelines, reproducibility, a feedback loop, and fallback behaviour when the model is unsure',
  },
  pandas: {
    purpose: 'clean, reshape and analyse tabular data in Python with fast, expressive DataFrame operations',
    concepts: 'DataFrames and Series, indexing with loc and iloc, groupby and aggregation, merges, and handling missing data',
    tradeoff: "It is very productive for data that fits in memory, but it is single-machine and can be memory-hungry; for larger data I move to chunking, Polars, or Spark",
    practice: 'validating shapes and dtypes after each transformation, avoiding chained assignment, writing transformations as small testable functions, and asserting expected row counts after merges',
    perf: 'I replace row-wise apply and loops with vectorized operations, use appropriate dtypes (category, smaller ints), read only needed columns, and process in chunks when data is large',
    pitfall: 'silent row multiplication from merging on non-unique keys, and SettingWithCopy surprises. I validate merge cardinality with the validate argument',
    deep: 'Vectorized operations run in compiled code over whole columns, so a Python-level loop over rows can be orders of magnitude slower, and memory layout and dtypes largely determine speed',
    scale: 'When data outgrows memory I move to columnar formats like Parquet, partitioned reads, or a distributed engine, and keep transformations deterministic so they can be rerun',
  },
  excel: {
    purpose: 'analyse, model and present data quickly with formulas, pivot tables and charts that non-technical colleagues can follow',
    concepts: 'lookup functions (XLOOKUP, INDEX/MATCH), pivot tables, conditional logic, named ranges, and data validation',
    tradeoff: "It is flexible and universally understood, but spreadsheets are error-prone at scale and hard to audit or version. For repeatable or large work I move the logic to SQL or Python",
    practice: 'separating inputs, calculations and outputs on different sheets, no hard-coded numbers inside formulas, data validation on inputs, and a checks section that reconciles totals',
    perf: 'I avoid volatile functions and whole-column array formulas, replace repeated lookups with helper columns or Power Query, and use tables so ranges stay efficient',
    pitfall: 'hidden hard-coded values and broken references after inserting rows. Structured tables and named ranges prevent most of it',
    deep: 'Auditable models trace every output back to labelled inputs, so another person can follow the logic and I can run sensitivity scenarios without rewriting formulas',
    scale: 'When a workbook becomes a business process I move it to Power Query or a database with documented logic and controlled refreshes rather than emailed copies',
  },
  'power bi': {
    purpose: 'turn data from multiple sources into interactive dashboards that decision-makers can explore themselves',
    concepts: 'the data model with star schema, relationships, DAX measures versus calculated columns, Power Query, and filter context',
    tradeoff: "It is quick to build and integrates well with Microsoft tools, but a poor data model produces slow, confusing reports, so the modelling matters more than the visuals",
    practice: 'a star schema, measures rather than calculated columns where possible, a clear naming convention, row-level security, and checking numbers against the source',
    perf: 'I reduce cardinality, remove unused columns, push transformations upstream or into query folding, use aggregations, and simplify DAX that scans large tables',
    pitfall: 'misunderstanding filter context in DAX so totals do not match, and many-to-many relationships that quietly double count',
    deep: 'DAX measures evaluate in the filter context of each visual cell, and CALCULATE modifies that context, which is the key to understanding why a measure shows a different value in different places',
    scale: 'At scale I use shared datasets, certified models, incremental refresh, and governance so teams do not build conflicting versions of the same KPI',
  },
  tableau: {
    purpose: 'explore data visually and publish interactive dashboards that answer business questions',
    concepts: 'dimensions and measures, calculated fields and LOD expressions, extracts versus live connections, and dashboard actions',
    tradeoff: "It is excellent for visual exploration, but dashboards with too many views and live connections get slow, and logic spread across workbooks gets hard to govern",
    practice: 'starting from the question, a clear visual hierarchy, consistent definitions of metrics, and testing numbers against the source',
    perf: 'I use extracts, limit quick filters and the number of marks, use context filters, and move heavy calculations into the data source',
    pitfall: 'misleading charts (truncated axes, dual axes without care) and metrics defined differently in different workbooks',
    deep: 'Level-of-detail expressions let me compute aggregates at a different granularity than the view, which is how I get things like customer-level metrics inside a product-level chart',
    scale: 'At scale I rely on published data sources, certified metrics and permissions so there is one trusted definition of each KPI',
  },
  'ci/cd': {
    purpose: 'build, test and deploy every change automatically so releases are small, frequent and low-risk',
    concepts: 'pipeline stages, build artifacts, automated test gates, environments, and deployment strategies such as rolling, blue-green and canary',
    tradeoff: "More automation means faster, safer releases, but slow or flaky pipelines destroy trust, so I invest in keeping the pipeline fast and reliable",
    practice: 'every change goes through build, test and lint; the same artifact is promoted through environments; secrets come from a vault; and rollbacks are rehearsed',
    perf: 'I cache dependencies, run independent jobs in parallel, run only the tests affected by a change, and split slow end-to-end tests from the fast feedback loop',
    pitfall: 'flaky tests that train people to ignore red builds, and building a different artifact for each environment. I quarantine and fix flaky tests, and build once, deploy many',
    deep: 'Canary and blue-green deploys limit the blast radius of a bad release: traffic shifts gradually while automated checks watch error rate and latency, and a failed check triggers an automatic rollback',
    scale: 'At scale I think about pipeline-as-code templates, deployment frequency and change-failure-rate as the success metrics, and progressive delivery with feature flags',
  },
  terraform: {
    purpose: 'define infrastructure as code so environments are reproducible, reviewable and versioned',
    concepts: 'providers and resources, state, plan and apply, modules, and variables and outputs',
    tradeoff: "Declarative, reviewable infrastructure prevents drift and manual errors, but state management is a sensitive point and a bad apply can be destructive, so process matters",
    practice: 'remote state with locking, modules for reuse, always reviewing the plan, separate state per environment, and policy checks in CI',
    perf: 'I split large configurations into smaller states to speed plans, use targeted modules, and avoid unnecessary data lookups',
    pitfall: 'manual console changes that cause drift, and a plan that destroys a resource because of a renamed address. I read the plan carefully and use moved blocks',
    deep: 'Terraform compares the desired configuration with its state and the real world to build a dependency graph, which is why losing or corrupting state is so dangerous and why remote locked state is mandatory for teams',
    scale: 'At scale I use a module registry, per-environment pipelines with approvals, and drift detection so infrastructure stays as declared',
  },
  accessibility: {
    purpose: 'make products usable by people with disabilities and better for everyone, which is also often a legal requirement',
    concepts: 'WCAG principles (perceivable, operable, understandable, robust), semantic HTML, keyboard navigation and focus management, ARIA, and colour contrast',
    tradeoff: "Accessibility built in from the start is cheap, but retrofitting it is expensive. ARIA is a last resort: native elements give correct behaviour for free",
    practice: 'semantic HTML first, testing with the keyboard alone, testing with a screen reader, automated axe checks in CI, and contrast checks in the design stage',
    perf: 'Accessible pages are usually faster too: semantic, lightweight markup, no div soup, and reduced-motion respect',
    pitfall: 'custom widgets that look right but cannot be operated by keyboard, and removing focus outlines without a replacement',
    deep: 'Browsers expose an accessibility tree built from semantics, roles and names, so an unlabelled control is simply invisible to a screen reader no matter how it looks, and automated tools only catch roughly a third of issues, so manual testing is required',
    scale: 'At scale I put accessibility into the design system, the definition of done and CI gates, and track it like any other quality metric',
  },
  jest: {
    purpose: 'test JavaScript code with fast, isolated tests, built-in mocking and good developer feedback',
    concepts: 'test structure with describe and it, matchers, mocks and spies, async tests, and snapshots',
    tradeoff: "Mocks make tests fast and isolated, but over-mocking tests the mock rather than the behaviour, and snapshots can be accepted blindly. I mock only at boundaries and assert on behaviour",
    practice: 'testing behaviour rather than implementation, arranging tests as arrange-act-assert, keeping tests independent, and a coverage target used as a guide rather than a goal',
    perf: 'I run tests in parallel, use watch mode with changed files only, avoid heavy setup in each test, and mock network and timers',
    pitfall: 'tests that depend on execution order or real time, and snapshot tests that nobody reads. I use fake timers and keep snapshots small and intentional',
    deep: 'Because tests share a module registry per file, module-level state and hoisted mocks can leak between tests, so resetting mocks and isolating modules is part of writing reliable tests',
    scale: 'At scale a testing pyramid (many unit tests, fewer integration tests, few end-to-end) keeps the suite fast and trustworthy',
  },
};
const ALIAS = {
  js: 'javascript', ts: 'typescript', node: 'node.js', nodejs: 'node.js', postgres: 'postgresql', mysql: 'sql', sqlite: 'sql', oracle: 'sql',
  'rest': 'rest apis', 'rest api': 'rest apis', express: 'node.js', nestjs: 'node.js', flask: 'python', fastapi: 'python', numpy: 'pandas',
  'spring': 'spring boot', 'tailwind css': 'css', sass: 'css', 'react native': 'react', redux: 'react', jenkins: 'ci/cd', 'github actions': 'ci/cd',
  'gitlab ci': 'ci/cd', ansible: 'terraform', azure: 'aws', gcp: 'aws', 'google cloud': 'aws', 'deep learning': 'machine learning', tensorflow: 'machine learning',
  pytorch: 'machine learning', 'scikit-learn': 'machine learning', nlp: 'machine learning', llm: 'machine learning', 'generative ai': 'machine learning',
  rabbitmq: 'kafka', wcag: 'accessibility', 'react testing library': 'jest', mocha: 'jest', cypress: 'jest', playwright: 'jest', selenium: 'jest', pytest: 'python', junit: 'java',
};

const GENERIC = (s) => ({
  purpose: `solve the specific class of problems it was designed for more reliably than a hand-rolled approach`,
  concepts: `its core abstractions, its data or execution model, and how it fails`,
  tradeoff: `Like any tool, ${s} trades something for what it gives: convenience versus control, speed versus flexibility, or simplicity versus scale. I choose it when its strengths match the requirements and avoid it when I would be fighting its design`,
  practice: `automated tests for the behaviour that matters, code review, linting in CI, clear documentation of how we use it, and monitoring once it is in production`,
  perf: `I measure before changing anything: profile or instrument to find the real bottleneck, change one thing at a time, and confirm the improvement with the same measurement`,
  pitfall: `using it without understanding its defaults and failure modes. Reading how it behaves under error, load and edge cases early saves a lot of debugging later`,
  deep: `The real depth with ${s} is knowing why it behaves the way it does, so I can predict its behaviour in edge cases and under load instead of finding out in production`,
  scale: `At scale I care about observability, failure handling, cost, upgrades, and how other engineers learn and operate it, not only whether it works on my machine`,
});

export function skillFacts(skill = '') {
  const key = skill.toLowerCase();
  const k = KB[key] ? key : ALIAS[key] && KB[ALIAS[key]] ? ALIAS[key] : null;
  return k ? KB[k] : GENERIC(skill);
}
const isKnown = (skill = '') => {
  const key = skill.toLowerCase();
  return Boolean(KB[key] || (ALIAS[key] && KB[ALIAS[key]]));
};

// ---------------------------------------------------------------- shared phrases
const result = (c, h, fallback = 'the result was [ADD: your measurable outcome]') =>
  hasNum(h?.h) ? `The result: ${did(h.h)}.` : `${fallback}.`;

// ---------------------------------------------------------------- introductions
export const introTell = (c) =>
  layers(c, [
    `I'm a ${c.role}${c.years ? ` with about ${c.years} years of experience` : ''}, currently at ${c.company}. My strongest areas are ${listJoin(c.skills.slice(0, 3))}. Recently, ${did(c.highlights[0].h)}.`,
    `${c.prevCompany ? `Before that I worked at ${c.prevCompany}, where I [ADD: one result you're proud of]. ` : ''}What connects it all is [ADD: your theme, e.g. owning problems end to end], and that's why a ${c.target} role at ${c.targetCompany} is the natural next step for me.`,
    `The way I work is to start from the outcome the business needs, then pick the simplest approach that gets there. ${c.highlights[1] ? `That's the thread behind ${lowerFirst(c.highlights[1].h)}.` : ''} I'm now looking to take on larger scope in ${c.skills[0]} and bring that same discipline to ${c.targetCompany}.`,
    `If I look at the whole arc, I've moved from executing well-defined work to shaping what gets built and why. I'm looking for a role where I can set technical or product direction, mentor others, and be accountable for outcomes, which is how I see the ${c.target} position.`,
  ]);

export const introCareer = (c) =>
  layers(c, [
    `${c.education ? `I studied ${c.education.degree}${c.education.institution ? ` at ${c.education.institution}` : ''}, ` : ''}and I got into ${c.skills[0]} through [ADD: how you first started using it]. At ${c.company} it became central to my work: ${did(c.highlights[0].h)}.`,
    `Each step added something specific: ${c.prevCompany ? `${c.prevCompany} taught me [ADD: what you learned there], and ` : ''}${c.company} gave me [ADD: what you gained here]. ${c.target} is the natural next step because it combines both.`,
    `Looking back, the pattern is that I keep moving toward problems with more ownership and more impact. The decisions weren't accidental: each one was a trade of comfort for scope.`,
    `The honest lesson from my path is that depth in ${c.skills[0]} opened the door, but judgement about what to build and who to align is what compounds. That is the part I want to grow in a ${c.target} role.`,
  ]);

export const introTraits = (c) =>
  layers(c, [
    `I think they'd say [ADD: your three traits]. For example, at ${c.company}, ${did(c.highlights[Math.min(1, c.highlights.length - 1)].h)}, which took [ADD: which trait that showed].`,
    `I try to choose traits that matter for a ${c.target}, and I back each with something observable rather than just claiming it.`,
    `I'd also be honest that the same traits have a cost if overused, so I watch for that and ask for feedback to keep them balanced.`,
    `I regularly ask my team for this exact feedback, and I treat any gap between how I see myself and how they see me as the most useful data I get.`,
  ]);

// ---------------------------------------------------------------- HR
export const hrWhy = (c) =>
  layers(c, [
    `Two reasons. First, the role lines up with what I do best: ${c.skills.slice(0, 2).join(' and ')}. For example, ${did(c.highlights[0].h)}. Second, I'm drawn to [ADD: something specific about ${c.targetCompany}: its product, mission or engineering culture].`,
    `I've looked at what the ${c.target} role is responsible for and I can already see where I'd contribute in the first few months: [ADD: one area from the job description you could help with]. I'd also grow by learning the domain and the team's practices.`,
    `I'm choosing deliberately rather than just looking for a job. I compared where my strengths would have the most leverage, and what stood out is the problem the company is solving, which is where my background in ${c.skills[0]} is most useful.`,
    `Beyond the role itself, I want to join a team where I can influence how decisions get made, and I'd be looking to be a long-term contributor, not a short stop.`,
  ]);

export const hrStrengthWeakness = (c) =>
  layers(c, [
    `My greatest strength is ${c.skills[0]}: for example, ${did(c.highlights[0].h)}. A weakness I'm working on is [ADD: a real but non-critical weakness]. To address it I've been [ADD: concrete steps you are taking].`,
    `The test I use for a weakness is whether it's real, whether I'm actively working on it, and whether it's not core to this job. Mine passes all three, and I've already seen [ADD: early progress].`,
    `I try to understand why a weakness exists rather than just labelling it, for instance because I over-index on one strength. Knowing the cause lets me set up habits and ask others for specific feedback instead of relying on willpower.`,
    `I also look for the complementary strengths on a team, so my weakness is covered by someone's strength, and mine covers theirs.`,
  ]);

export const hrFiveYears = (c) =>
  layers(c, [
    `In five years I'd like to be [ADD: your goal, e.g. a senior engineer owning a product area]. I've already started down that path at ${c.company}, where ${did(c.highlights[0].h)}. In a ${c.target} role I'd focus on deepening ${c.skills[0]} and taking on [ADD: responsibility you want].`,
    `My plan is concrete: in year one, master the domain and deliver reliably; in years two and three, own bigger scope and help others; after that, grow toward whichever path (technical depth or leading people) the company needs and I'm best at.`,
    `I'd rather be judged on the impact I can show at each stage than on a title, and I'd want a manager who gives honest feedback to keep me on that path.`,
    `I also see my growth as tied to the company's: the more I understand the business, the better the decisions I can make, so I'd be looking for opportunities to work closely with product and the customers.`,
  ]);

export const hrLeave = (c) =>
  layers(c, [
    `I've learned a lot at ${c.company}: ${did(c.highlights[0].h)}. I'm looking for [ADD: the honest, forward-looking reason, e.g. larger scale or a product focus], and this ${c.target} role offers exactly that.`,
    `I'm not leaving because of a problem; I'm moving toward something. I've taken what I can from my current role, and the next growth for me is somewhere with [ADD: the specific thing this role offers].`,
    `I would also make sure I leave well: complete handovers, document what I own, and keep good relationships, because how I leave tells you how I'd treat this team.`,
    `The test I apply to any move is whether I can describe it entirely in terms of what I'm gaining, and for this one I can.`,
  ]);

export const hrSalary = (c) =>
  layers(c, [
    `Based on my research for this role and level in [ADD: city or market], and my experience, I'm looking for a range of [ADD: your researched range]. I'm open to discussing the full package.`,
    `I'd like to understand the full scope of the role and how the team thinks about compensation first, and I'm flexible on structure: base, bonus, equity, learning budget or flexibility.`,
    `My range reflects market data from [ADD: sources such as levels or salary surveys] and the impact I've shown, and I'd rather agree on a fair number for the scope than negotiate against an artificial anchor.`,
    `I'd want to be clear about the level as well as the number, since level determines long-term growth, and I'd be glad to continue the conversation once we both know the role is the right fit.`,
  ]);

// ---------------------------------------------------------------- Technical
export const techConcepts = (c, s) => {
  const f = skillFacts(s);
  const b = bulletFor(c, s);
  return layers(c, [
    `I'd start with the problem ${s} solves: it lets you ${f.purpose}. The core ideas I'd teach first are ${f.concepts}.`,
    `${b ? `In my own work, ${did(b.h)}. ` : `At ${c.company} I used it to [ADD: how you used ${s}]. `}${f.tradeoff}.`,
    `Under the hood: ${f.deep}.`,
    `${f.scale}. Past the technical choices, I'd also make sure the team shares conventions for ${s}, so the decisions are consistent and reviewable instead of living in one person's head.`,
  ]);
};

export const techPerf = (c, s) => {
  const f = skillFacts(s);
  const b = bulletFor(c, s) || c.highlights.find((x) => hasNum(x.h));
  return layers(c, [
    `${f.perf}.`,
    `${b && hasNum(b.h) ? `In practice, ${did(b.h)}. ` : `At ${c.company}, [ADD: the symptom, e.g. a slow page or API] and I measured it with [ADD: tool or method]. `}The discipline matters more than the trick: measure, change one thing, and measure again.`,
    `I verify a fix in production, not only locally: compare the same metric (p95 or p99 latency, not the average) before and after, with a canary or feature flag so I can roll back, and check I did not move the bottleneck elsewhere. ${f.deep}.`,
    `I'd also set a performance budget and an alert so the regression cannot return unnoticed. ${f.scale}.`,
  ]);
};

export const techTesting = (c, s) => {
  const f = skillFacts(s);
  const t = c.highlights.find((h) => /test|coverage|review/i.test(h.h));
  return layers(c, [
    `With ${s} I rely on ${f.practice}.`,
    `${t ? `For example, ${lowerFirst(t.h)}. ` : '[ADD: an example where testing caught a real issue]. '}I test behaviour rather than implementation, so refactors do not break the tests.`,
    `I weigh what not to test as well: trivial code, and things better covered by a higher-level test. I treat flaky tests as bugs, because a suite people do not trust gets ignored, and I keep the fast tests as the main feedback loop.`,
    `At team level, I make quality a property of the pipeline: required checks before merge, a risk-based test strategy (not a coverage number), and ownership for fixing a failing build. A common pitfall with ${s}: ${f.pitfall}.`,
  ]);
};

export const techDesign = (c) =>
  layers(c, [
    `I'd start by clarifying requirements: who the users are, expected scale, and latency and consistency needs. Then the data model and a simple API, then the components: client, service, database, and a cache only where measurements show a need. The main trade-off is simplicity versus scale, so I'd start simple.`,
    `For ${c.skills.slice(0, 2).join(' and ')}, I'd choose based on the access patterns: relational storage if the data is structured and relationships matter, a cache in front of hot reads, and a queue for work that does not need to finish within the request. [ADD: related experience at ${c.company}].`,
    `Then I'd stress it: where is the single point of failure, what happens when a dependency is slow, and how does it scale when traffic grows 10x? I'd add a load balancer with health checks, make services stateless, replicate the database, add timeouts, retries with backoff and circuit breakers, and decide which features degrade gracefully.\n\nI'd also define what I'd monitor: request rate, error rate, p95 and p99 latency, queue depth and saturation.`,
    `At expert level, the key questions are the ones outside the diagram: what are the SLOs and the error budget, what is the consistency model per piece of data and what does the business lose if it is stale, how do we migrate and roll out without downtime, what does it cost at 10x, and who operates it at 3am. I'd write the decisions down as short design docs so the trade-offs are reviewable, and revisit the design when the numbers change.`,
  ]);

export const techHardWay = (c, s) => {
  const f = skillFacts(s);
  return layers(c, [
    `The lesson I'd highlight with ${s} is this: ${f.pitfall}. I ran into it when [ADD: the moment it affected you], and the fix was [ADD: what you changed].`,
    `The reason it happens is not obvious until you know how ${s} works. Since then I check for it in review and have a habit or test that catches it early.`,
    `${f.deep}. Knowing that changes how I design with it, not only how I debug it.`,
    `I turned the lesson into something the team keeps: a short write-up, a lint rule or a checklist item, so one person's painful discovery becomes everyone's default.`,
  ]);
};

// ---------------------------------------------------------------- Resume-based
export const resWalk = (c, h) =>
  layers(c, [
    `At ${h.company || 'that company'}, [ADD: the situation and your specific part in it]. ${result(c, h)}`,
    `The steps I took were the ones I can walk through in order, and I know the number is real because [ADD: how it was measured and by whom]. I can tell you what I personally did versus what the team did.`,
    `The harder questions are the ones I'd raise myself: what the baseline was, over what period, what else changed at the time that might explain it, and which trade-offs I accepted to get there. I'd walk through the decision I'm least sure about, because that shows judgement.`,
    `If I were doing it again, I'd instrument it earlier so the impact was measurable from day one, involve the affected stakeholders sooner, and write down the lessons so another team could repeat it.`,
  ]);

export const resHardest = (c, h) =>
  layers(c, [
    `The hardest part was [ADD: the main obstacle: technical, people or time]. I handled it by [ADD: what you did], and it taught me [ADD: the lesson].`,
    `What made it hard was the constraint behind it. I weighed my options, chose the one with the smallest downside, and was clear with stakeholders about what I was trading away.`,
    `I try to separate what made it hard in the moment from what made it hard structurally. The second kind is worth fixing so it does not recur.`,
    `${h.h ? `It's the reason I now approach work like "${h.h.replace(/\.$/, '')}" with a risk list up front, so the obstacle is expected rather than a surprise.` : ''}`,
  ]);

export const resMove = (c) =>
  layers(c, [
    `${c.prevCompany ? `At ${c.prevCompany} I learned [ADD: what you learned]. ` : ''}I joined ${c.company} because [ADD: the real, positive reason]. It's worked out well: ${did(c.highlights[0].h)}.`,
    `I try to make each move for a clear reason, such as scope, domain or skills, and I can show what I gained from each step.`,
    `I left things in good shape and on good terms, and I'd be happy for you to speak to people there.`,
    `Looking at the pattern, I'm optimizing for learning and impact rather than titles, and I'm looking for a place where I can stay and grow.`,
  ]);

export const resCert = (c) =>
  c.cert
    ? layers(c, [
        `I earned "${c.cert}" because [ADD: why you pursued it]. Since then I've applied it at ${c.company} by [ADD: a concrete application].`,
        `I treat it as a starting point, not as proof of skill by itself, and the most useful thing it taught me was [ADD: a specific concept].`,
        `What matters is whether it changed how I work: I can point to a decision or design that was better because of it.`,
        `I'd keep it current and use it to help teammates, so the knowledge benefits the team.`,
      ])
    : layers(c, [
        `I keep current by [ADD: your learning habits, e.g. side projects, courses, reading]. Most recently I learned [ADD: a skill] and applied it to [ADD: where].`,
        `I choose what to learn by asking what limits my impact now, and I try to apply it within a week, because knowledge unused fades quickly.`,
        `I also learn by teaching: writing it up or presenting it to the team forces me to find the gaps in my understanding.`,
        `I'd set a learning goal each quarter tied to the team's needs and review it with my manager.`,
      ]);

export const resObservation = (c) =>
  layers(c, [
    `Sure. [ADD: honest, concise context]. What I took from that period is [ADD: lesson or growth].`,
    `It's part of why I'm well prepared for a ${c.target} role: it showed me [ADD: a relevant skill or perspective].`,
    `I'm open about it rather than defensive, because I'd rather you hear the facts from me and judge what I did with them.`,
    `Looking at the whole record, I'd point to the consistent result: ${did(c.highlights[0].h)}.`,
  ]);

// ---------------------------------------------------------------- Project-based
export const projTell = (c, p) =>
  layers(c, [
    `${p.name} ${p.description ? `is ${lowerFirst(p.description)}` : 'is [ADD: a one-line description]'}. I built it because [ADD: the problem it solved]. I owned [ADD: your scope]${p.tech.length ? ` and used ${listJoin(p.tech.slice(0, 4))}` : ''}.`,
    `The result was [ADD: users, results or what you learned]. What I'd highlight is how the design stayed simple enough to change as requirements moved.`,
    `I'd walk through it as an engineer in three parts: the core problem and its hardest requirement, the main architectural decision and the alternative I rejected, and the key risk and how I handled it.`,
    `I'd frame the lessons for the next one: what I'd design differently with hindsight, which assumptions turned out wrong, and what I'd instrument from day one.`,
  ]);

export const projChoice = (c, p, t) => {
  const f = skillFacts(t);
  return layers(c, [
    `I chose ${t} because it fits the problem: it lets you ${f.purpose}. I also considered [ADD: an alternative] but it [ADD: why it fit less well].`,
    `The trade-off I accepted: ${f.tradeoff}.`,
    `${f.deep}. That's the kind of detail that decided it, rather than familiarity alone.`,
    `In hindsight, I'd keep ${t} for this project, but I'd plan the migration path early and write down the reasoning (a short decision record) so the team can revisit it as the requirements change.`,
  ]);
};

export const projChallenge = (c, p) =>
  layers(c, [
    `The biggest challenge was [ADD: the challenge]. My first approach didn't hold up, so I [ADD: the solution that worked and why], and the result was [ADD: outcome].`,
    `What made me trust the fix was that I reproduced the problem reliably first, then changed one thing at a time and measured the result.`,
    `I'd explain why it worked in terms of the mechanism, not luck: it addressed the root cause, which is why the earlier attempt could not have fixed it.`,
    `I'd also add what I did to stop it recurring (a test, an alert or a design change), and how I'd approach it at 10x the scale.`,
  ]);

export const projScale = (c, p) => {
  const f = skillFacts(p.tech[0] || c.skills[0]);
  return layers(c, [
    `The first thing to break would probably be [ADD: bottleneck, e.g. database writes or a single server]. I'd fix it with [ADD: caching, scaling out, queueing or indexing].`,
    `I'd confirm with a load test rather than guess, and add monitoring so I'd see saturation before users do.`,
    `A realistic sequence: measure the current baseline; fix the hot query or add a cache; move non-urgent work to a queue; scale the stateless tier horizontally; then deal with the database (read replicas, partitioning). ${f.scale}.`,
    `Past the engineering, I'd weigh cost, what degrades gracefully when something fails, and whether a 100x growth requires a redesign rather than more of the same, because the design that works at 1x often has a hard ceiling.`,
  ]);
};

// ---------------------------------------------------------------- Behavioral
export const behConflict = (c) =>
  layers(c, [
    `At ${c.company}, [ADD: the situation and the disagreement]. I set up a one-on-one, listened to their concerns, and [ADD: what you did to resolve it]. In the end [ADD: the result].`,
    `I started by assuming good intent and trying to understand their constraints, then framed the issue around the shared goal rather than who was right.`,
    `The deeper cause was usually structural, such as unclear ownership, so beyond fixing the disagreement I proposed a clearer agreement so it would not repeat.`,
    `It improved how we worked together, and I use the same approach now: listen first, find the shared goal, agree what happens if we still disagree.`,
  ]);

export const behFail = (c) =>
  layers(c, [
    `At ${c.company}, I [ADD: the mistake], which led to [ADD: the impact]. I owned it immediately and fixed it by [ADD: the fix].`,
    `To make sure it wouldn't happen again, I put in place a process change, and I told my manager before they heard it from someone else.`,
    `The root cause wasn't carelessness; it was a gap in the process or knowledge, which is why I fixed the system and not just the symptom.`,
    `I now run a pre-mortem on risky changes and write blameless post-mortems for my own mistakes, so the learning scales beyond me.`,
  ]);

export const behBeyond = (c, h) =>
  layers(c, [
    `Yes. [ADD: the situation that made it necessary]. It wasn't strictly my responsibility, but I [ADD: what you did and why]. ${result(c, h, 'The result was [ADD: outcome]')}`,
    `I checked with my manager first so I wasn't stepping on anyone, and made sure my main work didn't slip.`,
    `What I try to avoid is doing others' work for them. I fix the gap and then hand ownership to the right person.`,
    `It's a judgement call about impact and risk, and I'd apply the same thinking here: act when it moves a goal that matters, and be transparent about it.`,
  ]);

export const behDeadline = (c) =>
  layers(c, [
    `[ADD: situation and deadline]. I broke the work down, cut scope to [ADD: what you prioritized], and kept stakeholders updated. We delivered [ADD: result].`,
    `The key was separating what was needed for the deadline from what could wait, and agreeing that with the stakeholders explicitly, rather than quietly working longer.`,
    `I protected quality on the risky parts (the core path and data) and consciously deferred the rest, with a follow-up plan to pay it back.`,
    `Afterwards I ran a retro on why the schedule was that tight and what we'd change in planning, because repeated deadline heroics are a process problem, not a success.`,
  ]);

export const behFeedback = (c) =>
  layers(c, [
    `[ADD: who gave the feedback and what it was]. I [ADD: what you did about it], and within [ADD: time frame and the improvement you saw].`,
    `I asked for a specific example so I understood it precisely, then agreed one small change to try and a time to check back.`,
    `The most useful part was that the feedback pointed at a blind spot I couldn't see myself, and I now ask for feedback proactively.`,
    `I also try to give feedback the way I'd want to receive it: specific, timely, about behaviour, and with a suggestion.`,
  ]);

// ---------------------------------------------------------------- Scenario-based
export const scen30Days = (c) =>
  layers(c, [
    `First I'd learn by doing: pick small tasks to understand the system, and talk to the people who know it best. I'd document as I learn, starting with the most painful gap. By day 30 I'd aim for [ADD: a concrete goal].`,
    `Concretely, in week one I'd set up the environment, read whatever exists, and write down every question. In weeks two and three I'd ship small fixes and capture what I learn as docs. By day 30 I'd have a short, prioritized proposal for what to document or fix first.`,
    `I'd go for leverage rather than volume: find the questions that get asked repeatedly and write those down first, add a simple README and architecture overview, and add a runbook for the riskiest operation. I'd propose the changes to the team rather than restructuring on my own, and ask what has been tried before.`,
    `Because documentation competes with feature work, I'd tie it to outcomes (faster onboarding, fewer repeated questions, fewer incidents), measure it (time to first PR for a new person), and get a bounded, visible allocation of time rather than a heroic side project. I'd also make it sustainable: a definition of done that includes docs, and an owner for each area.`,
  ]);

export const scenIncident = (c) =>
  layers(c, [
    `I'd assess impact first: who is affected and how badly. Then stabilize: roll back or apply a safe mitigation. I'd communicate in the incident channel with what I know, what I'm doing and when I'll update next. Afterwards I'd write a blameless post-mortem.`,
    `If the lead is unreachable, I'd try the on-call escalation path first (secondary on-call or another senior engineer) and leave a clear message, but not wait while users are affected. I'd prefer the most reversible action: a rollback of the last deploy, a feature flag, or scaling, rather than a risky live fix.`,
    `Mechanically: check recent changes and dashboards (error rate, latency, saturation); decide a mitigation with a rollback plan; take notes with timestamps; communicate to stakeholders in plain language with the next update time; verify recovery with the same metrics that showed the problem; and only then look for the root cause. I'd escalate if the customer impact is severe, data is at risk, or the mitigation is outside my authority.`,
    `Beyond the immediate fix, the follow-up is what matters: a blameless post-mortem with a timeline, root cause and contributing factors, with action items that have owners and dates (better alerts, safer deploys, runbooks), and an honest look at why the issue reached production. I'd also check whether on-call expectations and escalation paths made the unreachable-lead situation avoidable.`,
  ]);

export const scenDeadline = (c) =>
  layers(c, [
    `I'd explain the estimate and what drives it, then offer options: a smaller version by next week, the full version in three weeks, or more people on it. I'd ask what's driving the date, to find the real must-haves.`,
    `I'd say it plainly and early: "Here's what I can safely deliver by next week, and here's what the rest needs." Then agree what a first release has to contain and what follows.`,
    `I'd come with the trade-offs made visible: what is cut (scope), what is risked (quality, tech debt) and what is added (people, time), and let them choose with full information. If we agreed to cut corners, I'd record it and schedule the follow-up so it does not become permanent debt.`,
    `If they insist on the full scope by next week, I'd make the risk explicit in writing, propose a mitigation (a feature flag, staged rollout, or a clear fallback), and escalate if the risk is high. I'd rather have a hard conversation now than silently miss the date, and over time I'd work with them to improve how estimates and dates are set.`,
  ]);

export const scenDisagree = (c) =>
  layers(c, [
    `I'd first make sure I understand their reasoning. Then I'd bring data, such as benchmarks, a prototype, or examples. I'd raise it privately or in a design review, framed around the goal we share. If we still disagree, I'd commit to the decision and document the risk.`,
    `I'd ask questions rather than argue, because they may know a constraint I don't, and I might be the one who is wrong.`,
    `I'd put the decision criteria on the table (requirements, risk, cost, maintainability), and propose a cheap experiment to settle it with evidence. If the decision is reversible, I'd lean to trying theirs, since the cost of being wrong is low.`,
    `If it is a one-way door and I still have serious concerns, I'd escalate through the proper channel with a neutral write-up of both options, not behind their back. After the decision, I'd fully support it, and check back on the outcome with the data, whoever it favours.`,
  ]);

// ---------------------------------------------------------------- Problem-solving
export const psDebug = (c) =>
  layers(c, [
    `I reproduce it first, then narrow it down: check logs and recent changes, form a hypothesis, and test it with the smallest change possible. I keep notes so I do not repeat dead ends.`,
    `Concretely: define expected versus actual behaviour; find the smallest reproduction; look at what changed (deploys, config, data); form a hypothesis I can disprove; and change one variable at a time. If I cannot reproduce it, I add logging or tracing, then wait for it to recur. I bisect the system (or use git bisect) to find the cause.`,
    `For a genuinely new failure, I'd work out the layer first (client, network, service, data, infrastructure) using the evidence, not assumptions. I'd use the tools that give ground truth: logs, metrics, traces, a debugger or a packet capture. I'd verify the fix against the original reproduction and add a regression test, and ask whether the root cause or just a symptom was fixed.`,
    `I'd ask for help after a time-box (for example 30 to 60 minutes of no progress) with a clear summary of what I've ruled out. After the fix, I'd write up the cause and how to detect it sooner, so the next person debugging a similar issue starts further ahead.`,
  ]);

export const psEstimate = (c, name) =>
  layers(c, [
    `I'd start from users: assume, say, 1 million daily active users, each making about 20 requests per day. That is 20 million requests per day, and dividing by about 86,400 seconds gives roughly 230 requests per second on average.`,
    `Traffic isn't flat, so I'd apply a peak factor of 3 to 5x, which gives roughly 700 to 1,200 requests per second at peak. I'd sanity-check against [ADD: real metrics you've seen] and size for that, with headroom.`,
    `I'd state each assumption so it can be corrected: DAU, requests per user, the read/write split (reads are much cheaper and cacheable), and the peak-to-average ratio, which depends on the product (a bursty launch event differs from steady use). I'd also estimate what's behind it: if each request does 3 database queries, that is up to about 3,000 queries per second at peak, which tells me whether one database primary can cope and whether caching is required.`,
    `Then I'd ask what the estimate is for: capacity planning needs a number with a margin, so I'd size for the p99 peak with 2x headroom, validate with a load test of ${name}, track the real numbers after launch, and revisit the estimate when it is wrong, since the model is only useful if it gets corrected.`,
  ]);

export const psAmbiguity = (c) =>
  layers(c, [
    `I ask clarifying questions about the goal and constraints, write down my assumptions, and share a short plan for feedback. I'd build a thin slice first to validate direction.`,
    `I try to find out who the user is, what success looks like and what the deadline is really driven by. If I can't get answers, I make explicit assumptions, label them, and design so the riskiest ones are cheap to change.`,
    `I'd break it into reversible and irreversible decisions: spend little on the reversible ones and carefully on the one-way doors. I'd get early feedback with a prototype or a one-page design.`,
    `If stakeholders disagree on the goal, I'd surface that disagreement rather than choose silently, and ask the owner to decide. I'd also record the decisions made so the ambiguity does not return later.`,
  ]);

export const psIntermittent = (c, s) => {
  const f = skillFacts(s);
  return layers(c, [
    `I'd look for patterns: time of day, user segment, data size, region. I'd check latency percentiles (p95 and p99), not only averages, since an intermittent problem hides in the tail.`,
    `Likely suspects are cache misses, slow queries on certain data, cold starts, lock contention, or a noisy neighbour. I'd confirm with data before fixing, and compare slow requests against fast ones: what differs?`,
    `I'd add tracing so one slow request shows where the time goes, and correlate it with deploys, traffic and dependency health. ${f.perf}.`,
    `After the fix I'd add an alert on the tail latency and the leading indicator, and a regression check, because a 'sometimes slow' problem is easy to reintroduce.`,
  ]);
};

// ---------------------------------------------------------------- Leadership
export const leadMentor = (c, m) =>
  layers(c, [
    `${m ? `At ${m.company}, ` : ''}[ADD: the situation and who you helped]. I [ADD: your approach, e.g. pairing, regular 1:1s, giving ownership]. The outcome was [ADD: how they or the team improved].`,
    `I tried to understand what they wanted and where they were stuck, then gave them stretch work with support, rather than doing it for them.`,
    `I measured it by their independence over time: fewer questions, then owning a piece, then helping someone else. I gave feedback early and specifically, and was open about my own mistakes.`,
    `At a larger scale, I'd turn that into habits for the team: a shared growth plan, code review as teaching, and rotating ownership, so growth does not depend on one mentor.`,
  ]);

export const leadInfluence = (c) =>
  layers(c, [
    `[ADD: the situation]. I gathered [ADD: the data or prototype that made the case], met the key stakeholders one-on-one to understand their concerns, and presented the proposal. The team adopted it and [ADD: the result].`,
    `Without authority, I relied on evidence, empathy and making it easy to say yes: a small pilot, a clear risk plan, and credit shared with those who helped.`,
    `I mapped who was affected and who decided, and addressed each group's concern before the meeting so the meeting was a confirmation, not a debate.`,
    `If it had been rejected, I'd have asked what would change their mind, and treated it as information about priorities, not a personal loss.`,
  ]);

export const leadCross = (c) =>
  layers(c, [
    `I try to understand their goals and constraints early. For example, [ADD: a cross-functional example]. I keep them updated, explain trade-offs in plain language, and ask for feedback early.`,
    `With design and product, I'd get involved at the problem stage, not just the handoff, and bring options with costs, so the conversation is about trade-offs rather than yes or no.`,
    `With sales or support, I'd get customer context first-hand, and close the loop on what happened to their requests, because trust comes from follow-through.`,
    `When there's disagreement, I go back to the shared goal and the evidence, and keep a written record of decisions so we do not reopen settled questions.`,
  ]);

export const leadStruggle = (c) =>
  layers(c, [
    `[ADD: what was going wrong, e.g. missed sprint goals]. I [ADD: what you noticed and did, e.g. proposed a retro], and [ADD: what improved and by how much].`,
    `I first diagnosed before prescribing: talking to people individually to find out what was actually blocking them, which was often different from what the metrics suggested.`,
    `I picked one or two changes the team agreed on rather than a long list, made them visible, and checked in on whether they were working.`,
    `The aim was a team that could fix itself: clear ownership, a healthy retro habit, and safe ways to raise problems early.`,
  ]);

// ---------------------------------------------------------------- Tricky
export const trickyHire = (c) =>
  layers(c, [
    `I bring three things. First, strong ${c.skills[0]} experience: ${did(c.highlights[0].h)}. Second, [ADD: second differentiator]. Third, [ADD: a trait or experience specific to this role].`,
    `I'd tie each one to the role: I understand what the job description asks for, I can show work in each area, and I can contribute quickly while growing into the parts I'm newest to.`,
    `I can't know who else is applying, so I'd rather focus on the problems this team needs solved and how I'd help solve them in the first 90 days.`,
    `In the first 30 days I'd learn the system and build trust; by 60 I'd own a meaningful piece of work; by 90 I'd show a measurable impact and have a plan for the next step.`,
  ]);

export const trickyGap = (c, miss) =>
  layers(c, [
    `${miss ? `You're right, ${miss} isn't on my resume.` : 'One gap is [ADD: the gap].'} What I do have is closely related experience in ${c.skills[0]}, and I've already started [ADD: learning steps].`,
    `I'd be honest about my level: ${miss ? `I haven't used ${miss} in production` : "I haven't done this in production"}, but when I picked up ${c.skills[1] || c.skills[0]} I was productive within [ADD: time frame], using the same approach: build a small real project, read the source documentation, and ask the right people targeted questions.`,
    `The real risk for the team is time to productivity, so I'd propose a concrete plan: a first project with support, review from someone experienced, and a milestone at 30 and 60 days.`,
    `I'd also point out which concepts transfer (the fundamentals behind ${miss || 'it'}), and which are tool-specific details that I'd learn quickly on the job.`,
  ]);

export const trickyExpectations = (c) =>
  layers(c, [
    `I'd first talk to my manager to understand the gap between my expectations and reality, and look for ways to align the role with where I add most value. I'd give it a fair chance and focus on delivering.`,
    `I'd separate whether it was a mismatch of information or a problem I can work on, and ask specifically for what would change, rather than saying only that it's different.`,
    `I'd look for the experience in it: what I'm learning, what's within my influence to change, and whether the gap is temporary. I'd decide with data after a few months, not on a bad week.`,
    `I'd do this properly to avoid the situation: ask careful questions now (the first six months, the biggest challenges, how success is measured), which is why I'd like to ask those today.`,
  ]);

export const trickyWrong = (c) =>
  layers(c, [
    `I [ADD: the decision you made and the information you had]. It turned out [ADD: what went wrong], and I corrected course by [ADD: what you did].`,
    `It was a reasonable decision with what I knew, but I'd missed a signal I could have caught, and I told the people affected as soon as I realized.`,
    `Since then I do two things differently: I write down the assumptions behind important decisions so I can see which one failed, and I define what evidence would make me reverse course.`,
    `I try to make decisions reversible where I can, and treat being wrong early and cheaply as part of the process rather than a failure.`,
  ]);

export const trickyQuestions = (c) =>
  layers(c, [
    `Yes, a few. What does success look like in the first six months for this role? What are the biggest challenges the team is facing right now? And how do you support growth, for example [ADD: something you care about, like mentoring or conference budgets]?`,
    `I'd also ask how the team makes technical decisions and handles disagreement, what a typical week looks like, and what the next step in the process is.`,
    `I'd ask what the team has tried that didn't work, since that reveals the real constraints, and what the interviewer personally likes most and least about working here.`,
    `For a senior role, I'd probe how priorities are set, how the team deals with technical debt, how the role's success is measured, and where the company is heading in the next two years, so I can judge whether I can make a real difference.`,
  ]);

export { isKnown };
