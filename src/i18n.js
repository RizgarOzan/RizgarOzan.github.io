// Language. Turkish lives in index.html (crawlable, works without scripts); English is applied here.
const STORE = 'rz-lang';
const GH = '<span lang="en">GitHub</span>';

const EN = {
  brand: 'Software Engineer · Distributed Backend, Cloud/Telecom &amp; AI Systems',
  'brand.meta': 'Hacettepe ’27 · SWE Intern @ Barko · 154 merged PRs across 43 external OSS repos',
  'nav.cv': 'CV',
  'nav.oss': 'Open Source',
  'nav.forge': 'Forge',
  'nav.about': 'About',
  'nav.search': 'Search',
  'panel.list': 'List view',
  up: '↑ Field',
  keys: 'Arrow keys work too',
  sources: 'credits',
  'cue.m': 'Below: the forge',
  'cue.d': 'Scroll down',
  'pal.foot': '<span><kbd>↑</kbd><kbd>↓</kbd> select</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span>',
  'cv.href': 'assets/cv/Rizgar_Ozan_CV.pdf',
  'a.sections': 'Sections',
  'a.close': 'Close',
  'a.prev': 'Previous',
  'a.next': 'Next',
  'a.contact': 'Contact',
  'a.email': 'Email: rizgarozan7@gmail.com',
  'a.palette': 'Quick menu',
  'a.query': 'What are you looking for?',
  'a.search': 'Search',
  'a.results': 'Results',
  'a.loading': 'Loading',
  'loading.note': 'Loading the scene',
  'loading.list': 'open the list instead',

  'about.kicker': 'About · Graduating June 2027',
  'about.lead': 'I build distributed backend services, telecom &amp; cloud observability engines, Turkish AI evaluation harnesses, and deterministic C++20 simulations.',
  'about.actions': `<a class="btn primary" href="assets/cv/Rizgar_Ozan_CV.pdf" download data-cv>Download CV <small>PDF</small></a>
        <a class="btn" href="https://github.com/RizgarOzan">${GH}</a>
        <a class="btn" href="https://www.linkedin.com/in/rizgarozan/"><span lang="en">LinkedIn</span></a>`,
  'about.p1': 'Based in Ankara and applying for SWE, Backend/Cloud, and AI Engineering roles. Before calling software done, I verify it under fault injection, CI gates, and reproducible benchmarks — alongside 154 pull requests merged by maintainers across 43 external open-source repositories.',
  'about.facts': `<div><dt>Internship</dt><dd><b>Barko Elektronik</b> — Software Engineering Intern (July–August 2026, Ankara). In a two-person intern team we benchmarked 7 open-weight LLMs on company hardware for latency and Turkish accuracy and rolled out an LDAP-authenticated <span lang="en">Open WebUI</span> assistant company-wide (used for CV categorization and historical record inconsistency checks). I built Dockerized <span lang="en">Python FastAPI</span> services streaming <span lang="en">Oracle</span> data into live <span lang="en">Power BI</span> dashboards to replace manual exports, and unified department web apps into one internal portal with <span lang="en">Active Directory (LDAP)</span> RBAC.</dd></div>
        <div><dt>Education</dt><dd>Hacettepe University, B.Sc. Computer Education and Instructional Technology (Sep 2023 – Jun 2027 expected).</dd></div>
        <div><dt>Languages</dt><dd>C# (.NET 8/10) · C++20 (WebAssembly) · Python · Java 21 · SQL · TypeScript · <small>(working knowledge: React, C, Go)</small></dd></div>
        <div><dt>Backend &amp; cloud</dt><dd>ASP.NET Core · Spring Boot 3.4 · FastAPI · Apache Kafka · PostgreSQL · Oracle · Redis · Docker · Kubernetes (Helm) · Azure Container Apps (Bicep) · OpenTelemetry · Prometheus · GitHub Actions CI</dd></div>
        <div><dt>Writing</dt><dd><a href="yazilar/msvc-unordered-map.html">It worked on MSVC (0 / 881 / 860 compiler drift) <small>(TR)</small></a> · <a href="yazilar/turkce-bm25.html">The model that beat BM25 in Turkish <small>(TR)</small></a></dd></div>
        <div><dt>Contact</dt><dd><a href="mailto:rizgarozan7@gmail.com">rizgarozan7@gmail.com</a> · <a href="https://github.com/RizgarOzan">github.com/RizgarOzan</a> · <a href="https://www.linkedin.com/in/rizgarozan/">linkedin.com/in/rizgarozan</a> · <a href="https://huggingface.co/RizgarOzan">Hugging Face</a></dd></div>`,
  'about.dir': `<p class="dir-head">Quick project directory</p>
        <ul class="dir-grid">
          <li><a href="#nobet"><span>01</span><b>Nöbet</b><em>.NET 10 · AIOps · K8s/Azure — 90/90 single-fault Top-1, 99.6% alert compression</em></a></li>
          <li><a href="#telco-billing-engine"><span>02</span><b>Telco Billing Engine</b><em>Java 21 · Kafka · Outbox/DLT — 14/14 tests, ~400 ACID tx/s, 0 double-charges</em></a></li>
          <li><a href="#turkish-rag-eval"><span>03</span><b>Turkish RAG Eval</b><em>Python · MTEB #5615 — 58 queries, 6 models, 0.779 vs 0.501 nDCG@10</em></a></li>
          <li><a href="#lockstep-tactics"><span>04</span><b>Lockstep Tactics</b><em>C++20 · WASM — bit-identical 1,000×600-tick hashes across MSVC/Clang/WASM</em></a></li>
          <li><a href="#dotnet-ai-pr-reviewer"><span>05</span><b>Roslyn PR Analyzer</b><em>.NET 8 · Roslyn · SARIF — 62 rule matches across 120,882 LOC, zero LLM</em></a></li>
          <li><a href="#wavebench"><span>06</span><b>WaveBench</b><em>WebGL2 · 2.10 KB WASM — 2D Maxwell FDTD, 159.7 Mcells/s, 87.1 dB PML</em></a></li>
          <li><a href="#suspicious-delicacies"><span>07</span><b>Suspicious Delicacies</b><em>Unity 6 · C# — 3-person RPG/restaurant sim (restaurant half + Match3 Lab)</em></a></li>
          <li><a href="#acik-kaynak"><span>+</span><b>Open Source &amp; Go Queue</b><em>154 merged PRs across 43 external repos (MTEB, Kornia, Docling) + Go SKIP LOCKED</em></a></li>
        </ul>`,

  'nobet.kicker': '<span>01</span> AIOps · .NET 10 · Cloud',
  'nobet.lead': 'A deterministic AIOps root-cause correlation engine that separates downstream symptom storms from causal root causes across telecom topologies.',
  'nobet.actions': `<a class="btn primary" href="https://rizgarozan.github.io/nobet/">Client-side live demo</a>
        <a class="btn" href="https://github.com/RizgarOzan/nobet">Code on ${GH}</a>
        <a class="btn" href="https://github.com/RizgarOzan/nobet/actions/workflows/ci.yml">CI &amp; benchmark</a>`,
  'nobet.p1': 'When a primary database lock or carrier SMSC congestion hits a 10-service telecom topology, callers emit hundreds of secondary alarms. Nöbet isolates the root cause using dependency direction, temporal onset lead, and a 30-tick rolling baseline frozen during active anomalies (<a href="https://github.com/RizgarOzan/nobet/blob/main/docs/decisions/0003-baseline-freeze.md">ADR-0003</a>) — producing trace-cited postmortems (zero LLM dependency) and a 180-tick Time-Travel Replay console.',
  'nobet.facts': `<div><dt>Measured &amp; scope</dt><dd>On the single-fault synthetic suite (30 fault scenarios × 3 PCG32 seeds = 90 runs): 90/90 Top-1 root-cause accuracy, 99.6% alert compression (21,915 raw alerts → 90 incidents), ~92k samples/sec single-core Release. Known limit: simultaneous independent multi-faults currently share one correlation window; connected-component splitting is documented next.</dd></div>
        <div><dt>Architecture</dt><dd>Zero-dependency pure C# core · ASP.NET Core SSE server · OpenTelemetry <span lang="en">ActivitySource</span> · Prometheus <span lang="en">/metrics</span> · Kubernetes HPA/PDB &amp; Azure Container Apps Bicep templates.</dd></div>
        <div><dt>Verification</dt><dd>13 passing xUnit tests, FNV-1a state-hash determinism gate, and GitHub Actions CI on every push.</dd></div>
        <div><dt>Stack</dt><dd>C# · .NET 10 · ASP.NET Core · OpenTelemetry · Prometheus · Docker · Kubernetes · Azure Bicep</dd></div>`,

  'bill.kicker': '<span>02</span> Distributed BSS · Java 21 · Kafka',
  'bill.lead': 'An event-driven telecom CDR usage rating service preventing double-charging on retries and dual-write drift between SQL and Kafka.',
  'bill.actions': `<a class="btn primary" href="https://rizgarozan.github.io/telco-billing-engine/">Interactive rating console</a>
        <a class="btn" href="https://github.com/RizgarOzan/telco-billing-engine">Code on ${GH}</a>
        <a class="btn" href="https://github.com/RizgarOzan/telco-billing-engine/actions/workflows/ci.yml">CI (Maven + Helm)</a>`,
  'bill.p1': 'At-least-once CDR delivery from mediation gateways causes double debits on retry or stalled Kafka partitions on malformed payloads. This service enforces database PK idempotency (<span lang="en">usage_records.event_id</span>), <span lang="en">@Version</span> optimistic locking, exact <span lang="en">long</span> minor-unit ledger balances with <span lang="en">BigDecimal</span> roaming multipliers, the Transactional Outbox pattern in the same SQL transaction (emitting deterministic event IDs for downstream consumer deduplication), and <span lang="en">cdr.usage.dlt</span> isolation.',
  'bill.facts': `<div><dt>Test harness</dt><dd><span lang="en">mvn -B test</span> (Java 21 + EmbeddedKafka + H2 PostgreSQL-compatibility mode): 14/14 JUnit 5 tests passing (0 double charges on replay, exact ledger across 8 threads × 24 concurrent events, HTTP 429 burst guard, DLT routing); ~400 sequential ACID tx/sec (p50 2.1 ms · p99 6.2 ms).</dd></div>
        <div><dt>Infra &amp; limits</dt><dd>Flyway SQL schema · Redis ZSET sliding-window guard (with automatic in-memory fallback) · <span lang="en">helm lint / helm template</span> + Docker build in CI · Scaling past 100k CDRs/sec replaces polling OutboxRelay with Debezium WAL CDC.</dd></div>
        <div><dt>Stack</dt><dd>Java 21 · Spring Boot 3.4 · Apache Kafka · PostgreSQL (Flyway) · Redis · Helm / Kubernetes · Azure Bicep · Docker</dd></div>`,

  'rag.kicker': '<span>03</span> AI Evaluation · Python · MTEB',
  'rag.lead': 'A reproducible Turkish RAG retrieval benchmark whose dataset and task merged upstream into embeddings-benchmark/mteb.',
  'rag.actions': `<a class="btn primary" href="https://github.com/embeddings-benchmark/mteb/pull/5615">MTEB PR #5615</a>
        <a class="btn" href="https://github.com/RizgarOzan/turkish-rag-eval">Code on ${GH}</a>
        <a class="btn" href="yazilar/turkce-bm25.html">Read post <small>(TR)</small></a>
        <a class="btn" href="https://huggingface.co/datasets/RizgarOzan/turkish-rag-eval">Dataset</a>`,
  'rag.p1': 'On a hand-labelled 58-query Turkish gold set I benchmarked 3 chunking strategies, 4 retrievers (unstemmed BM25, 5-char prefix BM25, dense, and hybrid RRF), and 6 embedding models with paired 95% bootstrap confidence intervals and query latency — shipping both a PyPI CLI for custom corpora and an upstream task in <span lang="en">embeddings-benchmark/mteb</span>.',
  'rag.facts': `<div><dt>Upstream merge</dt><dd>Dataset and task merged into <a href="https://github.com/embeddings-benchmark/mteb/pull/5615">embeddings-benchmark/mteb#5615</a>; Mursit reached 0.779 vs multilingual MiniLM 0.501 nDCG@10.</dd></div>
        <div><dt>Measured findings</dt><dd>5-char prefix stemming lifts BM25 nDCG@10 by 23–29% (+0.111; 95% CI [+0.026, +0.204]). Thresholding on the top-2 RRF score gap underperformed answering everything (0.25 vs 0.47 baseline due to 1/(60+rank) compression), whereas raw dense cosine scores and 8-LLM unanswerable abstention (76–80%) separated cleanly.</dd></div>
        <div><dt>Stack</dt><dd>Python · PyPI · Hugging Face · MTEB · sentence-transformers · BM25 · pytest</dd></div>`,

  'ls.kicker': '<span>04</span> Systems · C++20 · WebAssembly',
  'ls.lead': 'A fixed-point C++20 simulation engine producing bit-identical per-tick state hashes across MSVC x64, Apple Clang arm64, and WebAssembly.',
  'ls.actions': `<a class="btn primary" href="https://rizgarozan.github.io/lockstep-tactics/">Play in browser</a>
        <a class="btn" href="https://github.com/RizgarOzan/lockstep-tactics">Code on ${GH}</a>
        <a class="btn" href="yazilar/msvc-unordered-map.html">Compiler post <small>(TR)</small></a>
        <a class="btn" href="https://github.com/RizgarOzan/lockstep-tactics/actions/workflows/determinism.yml">Determinism CI</a>`,
  'ls.p1': 'Float contraction, <span lang="en">unordered_map</span> iteration order, and STL random distributions diverge quietly across compilers. I built the simulation core with Q16.16 fixed-point math, a custom PCG32 PRNG, and ID-sorted vectors — and verified the rules matter by deliberately enabling <span lang="en">unordered_map</span> iteration: 0 matches broke on MSVC, while 881 diverged on GCC and 860 on WebAssembly.',
  'ls.facts': `<div><dt>CI proof</dt><dd>Every push runs 1,000 seeded matches × 600 ticks across MSVC x64, Apple Clang arm64, and Emscripten WASM with identical hashes; one tick costs 64–89 ns before pathfinding (~1.0 µs with A*).</dd></div>
        <div><dt>Desync bisector</dt><dd>Per-tick hash replay log plus an automated bisector that pinpoints 100/100 injected desync bugs down to the first diverging tick and struct field (WebRTC peer mode is browser demo-scoped).</dd></div>
        <div><dt>Stack</dt><dd>C++20 · CMake · MSVC / Clang / GCC / Emscripten · WebAssembly · WebRTC · raylib · GitHub Actions</dd></div>`,

  'prr.kicker': '<span>05</span> DevTools · .NET 8 · Roslyn',
  'prr.lead': 'An offline C# static analyzer that builds a Roslyn compilation and filters 8 custom analyzers strictly to changed PR diff hunks.',
  'prr.actions': `<a class="btn primary" href="https://github.com/RizgarOzan/dotnet-ai-pr-reviewer">RizgarOzan/dotnet-ai-pr-reviewer</a>
        <a class="btn" href="https://github.com/RizgarOzan/dotnet-ai-pr-reviewer/actions/workflows/ci.yml">CI &amp; self-scan</a>`,
  'prr.p1': 'Runs offline with zero LLM calls, zero API keys, and no <span lang="en">dotnet restore</span> wait. Builds a Roslyn syntax and semantic model to run 8 custom <span lang="en">DiagnosticAnalyzers</span> (<span lang="en">DPR001–DPR008</span>: <span lang="en">async void</span>, <span lang="en">new HttpClient</span>, undisposed <span lang="en">IDisposable/IAsyncDisposable</span>, unchecked <span lang="en">Nullable.Value</span>, <span lang="en">.Result/.Wait()</span> deadlocks, empty <span lang="en">catch</span>, SQL concatenation, loop <span lang="en">string +=</span>) plus <span lang="en">CS8600–CS8625</span> nullable warnings, filtering SARIF 2.1.0 output strictly to diff hunks via SHA-256 line fingerprints.',
  'prr.facts': `<div><dt>OSS corpus scan</dt><dd>Surfaced 62 rule matches across 120,882 lines of C# in Dapper, Polly, Serilog, and eShop; passes 20/20 xUnit tests and 0 self-scan findings in CI.</dd></div>
        <div><dt>Tradeoff</dt><dd>Uses a lightweight reference assembly set instead of full MSBuild restore for sub-second CI startup, trading away cross-project external type resolution.</dd></div>
        <div><dt>Stack</dt><dd>C# · .NET 8 · Microsoft.CodeAnalysis (Roslyn) · SARIF 2.1.0 · xUnit · Docker · GitHub Actions</dd></div>`,

  'wb.kicker': '<span>06</span> RF Simulation · WebGL2 · WASM',
  'wb.lead': 'A 2D TMz Maxwell FDTD electromagnetic lab pairing WebGL2 GPGPU shaders, a 2.10 KB WebAssembly solver kernel, and a TypeScript reference engine.',
  'wb.actions': `<a class="btn primary" href="https://rizgarozan.github.io/wavebench/">Live lab</a>
        <a class="btn" href="https://github.com/RizgarOzan/wavebench">Code on ${GH}</a>
        <a class="btn" href="https://github.com/RizgarOzan/wavebench/actions/workflows/ci.yml">Physics &amp; a11y CI</a>`,
  'wb.p1': 'Solves the staggered Yee grid with 16-cell split-field Berenger PML absorbing boundaries using identical Courant coefficients across three backends: WebGL2 <span lang="en">RGBA32F</span> ping-pong shaders for interactive display, a compiled 2.10 KB AssemblyScript WASM numerical kernel (solver binary excluding UI shell), and a <span lang="en">Float32Array</span> reference solver. Includes a 3.5 GHz 8-element 5G Phased Array Beamformer (-55°..+55°), 2.4 GHz Wi-Fi floorplan, dielectric lens, double-slit, and copper waveguide.',
  'wb.facts': `<div><dt>Reproducible bench</dt><dd><span lang="en">npm run bench</span> (headless Node/Vitest on a 320×220 grid): 159.7 Mcells/s on the WASM kernel (2.06× JS reference, single-precision max |ΔEz| = 3.17e-7) · 87.1 dB PML reflection suppression vs PEC wall · 0.82% phase-velocity error vs vacuum c₀.</dd></div>
        <div><dt>Verification</dt><dd>7/7 analytical physics &amp; cross-backend equivalence tests · full keyboard controls and 0 automated <span lang="en">axe-core</span> WCAG 2.2 AA violations.</dd></div>
        <div><dt>Stack</dt><dd>TypeScript · AssemblyScript (WASM) · WebGL2 GLSL · HTML5 Canvas · Vite · Vitest · GitHub Pages</dd></div>`,

  'sd.kicker': '<span>07</span> Game Systems · Unity 6 · C#',
  'sd.lead': 'A three-person Unity 6 game combining restaurant management and turn-based RPG combat in one daily loop.',
  'sd.actions': `<a class="btn primary" href="https://github.com/RizgarOzan/match3-lab">Open-source C# sample: Match3 Lab</a>
        <a class="btn" href="https://rizgarozan.github.io/match3-lab/">Match3 WebGL</a>
        <a class="btn" href="https://drive.google.com/drive/folders/1sIkthGHMpalGORdFpKf-c-Et6PoN4gqY">SD gameplay folder (<span lang="en">Drive</span>)</a>`,
  'sd.p1': 'While two teammates build hunting and combat in our private repository, I am the sole author of the entire restaurant half’s C# architecture: customer state machines and seating/order queues, cross-scene event bus, QTE cooking layer, overworld transitions, and custom Unity Editor windows that let designers author recipes and customer waves without touching code.',
  'sd.facts': `<div><dt>Team vs my scope</dt><dd>273 C# scripts, ~36k LOC, and 225 EditMode/PlayMode tests across the 3-person repo (restaurant simulation, QTE systems, and editor tooling authored by me).</dd></div>
        <div><dt>Status</dt><dd>Playable prototype delivered to a publisher; vertical-slice demo in development targeting <span lang="en">Steam Next Fest</span>.</dd></div>
        <div><dt>Public C# tools</dt><dd><a href="https://github.com/RizgarOzan/match3-lab">Match3 Lab</a> (engine-free C# rules core + 12k-game/5s difficulty simulator, 60 xUnit tests) · <a href="https://github.com/RizgarOzan/tmp-glyph-audit">TMP Glyph Audit</a> (<a href="https://openupm.com/packages/com.rizgarozan.tmp-glyph-audit/">OpenUPM</a> font auditor, 33 tests) · <a href="https://github.com/RizgarOzan/playcal">playcal</a> (<a href="https://pypi.org/project/playcal/">PyPI</a> MCP server, 224 tests).</dd></div>`,

  'anvil.kicker': 'Forge · On the anvil',
  'anvil.h2': 'On the anvil',
  'anvil.lead': 'Building telecom infrastructure verification tools and new systems work.',
  'anvil.p1': 'The hammer keeps my hours; while I am at school or asleep it rests on the anvil.',

  'oss.kicker': 'Open source &amp; additional services',
  'oss.h2': 'Open source contributions',
  'oss.lead': '154 pull requests with bug fixes and benchmark tasks merged after maintainer review across 43 external open-source repositories.',
  'oss.actions': `<a class="btn primary" href="https://github.com/pulls?q=is%3Apr+author%3ARizgarOzan+is%3Amerged+-user%3ARizgarOzan">All merged external PRs (${GH})</a>
        <a class="btn" href="https://github.com/embeddings-benchmark/mteb/pull/5615">MTEB #5615</a>`,
  'oss.p1': '167 merged PRs across 44 repositories in 2026 (154 upstream PRs across 43 external open-source projects + 13 in a shared hackathon team repo). Direct PR lists by repository:',
  'oss.stats': '<span><b>154</b> external OSS PRs</span><span><b>43</b> external repos</span><span><b>93%</b> merge rate</span>',
  'oss.repos': `<li><b><a href="https://github.com/embeddings-benchmark/mteb/pulls?q=is%3Apr+author%3ARizgarOzan+is%3Amerged">MTEB</a></b><span>23 PR</span><em>Retrieval benchmark standard; includes upstream Turkish task (#5615)</em></li>
        <li><b><a href="https://github.com/kornia/kornia/pulls?q=is%3Apr+author%3ARizgarOzan+is%3Amerged">kornia</a></b><span>18 PR</span><em>PyTorch computer vision; float16 NaN guards and projective geometry edge cases</em></li>
        <li><b><a href="https://github.com/CoplayDev/unity-mcp/pulls?q=is%3Apr+author%3ARizgarOzan+is%3Amerged">unity-mcp</a></b><span>9 PR</span><em>Unity Editor MCP bridge; serialization and command handler fixes</em></li>
        <li><b><a href="https://github.com/docling-project/docling/pulls?q=is%3Apr+author%3ARizgarOzan+is%3Amerged">docling</a></b><span>8 PR</span><em>IBM document parser; OCR model download and legacy format fixes</em></li>
        <li><b><a href="https://github.com/HKUDS/LightRAG/pulls?q=is%3Apr+author%3ARizgarOzan+is%3Amerged">LightRAG</a></b><span>4 PR</span><em>Graph-based RAG framework; chunking and Markdown parser fixes</em></li>`,
  'oss.also': `Also shipped: <a href="https://github.com/RizgarOzan/insider-notification">Notification Service</a> (Go + PostgreSQL <span lang="en">FOR UPDATE SKIP LOCKED</span> queue with lease-expiry recovery and receiver <span lang="en">event_id</span> deduplication: 1,000/1,000 delivered under 20% HTTP 503s and worker <span lang="en">SIGKILL</span>) · <a href="https://github.com/RizgarOzan/match3-lab">Match3 Lab</a> · <a href="https://github.com/RizgarOzan/tmp-glyph-audit">TMP Glyph Audit</a> · <a href="https://github.com/RizgarOzan/playcal">playcal</a>.`,

  'writing.kicker': 'Writing',
  'writing.h2': 'Things I measured and wrote up',
  'writing.lead': 'When I want to explain something I measured in a project at length, it goes here.',
  'writing.writings': '<li><a href="yazilar/msvc-unordered-map.html"><time datetime="2026-10-12">12 October 2026 · TR</time><b>It worked on MSVC</b><span>I built my C++ simulation wrong on purpose, twice. The container bug broke no match on MSVC, 881 on gcc and 860 in the browser. Float was identical on all three compilers; a single compiler flag moved 12 matches. (Post in Turkish; English version linked at top.)</span></a></li><li><a href="yazilar/turkce-bm25.html"><time datetime="2026-09-19">19 September 2026 · TR</time><b>The model that beat BM25 in Turkish</b><span>With my 58-question test set I checked whether an embedding model beats stemmed BM25 in Turkish retrieval. Small multilingual MiniLM could not; retrieval-trained models did. (Post in Turkish; English version linked at top.)</span></a></li>',

  'credits.fine': 'The models are fan works shared on Sketchfab, used under their authors’ Creative Commons licenses. The weapon designs and names belong to their games and publishers; this site is not commercial. Textures come from Poly Haven (CC0). Sound sources are <a href="assets/audio/CREDITS.txt">listed separately</a>. Fonts: Cormorant Garamond, EB Garamond, Inter, and JetBrains Mono (OFL); the scene runs on three.js and GSAP.',
};

const UI = {
  'Ses açık': 'Sound on', 'Ses kapalı': 'Sound off', Liste: 'List', Sahne: 'Scene',
  Demirhane: 'Forge', 'Demirhane’ye in': 'Go down to the forge', 'Rafta, sahibini bekliyor': 'On the rack, waiting for a project',
  'Şu an örste': 'On the anvil now', 'Açık kaynak': 'Open source', 'Örsteki iş': 'On the anvil',
  Proje: 'Project', Hakkımda: 'About', Sayfa: 'Page', Yazılar: 'Writing', Yazı: 'Post',
  'Sahne görünümü': 'Scene view', 'Liste görünümü': 'List view', Görünüm: 'View',
  'Sesi kapat': 'Mute', 'Sesi aç': 'Turn sound on', Ses: 'Sound',
  'E-postayı kopyala': 'Copy email', Kopyalandı: 'Copied', Kaynaklar: 'Credits', Bulunamadı: 'Nothing found',
  'CV’yi indir': 'Download CV', English: 'Türkçe', Dil: 'Language',
};

const META = {
  tr: {
    title: 'Rızgar Ozan — Yazılım Mühendisi',
    description: 'Rızgar Ozan: dağıtık backend sistemleri, telekom ve bulut AIOps, Türkçe yapay zekâ değerlendirme ve deterministik C++20/.NET motorları. Ankara.',
    og: 'Dağıtık backend sistemleri, telekom/bulut AIOps, Türkçe RAG değerlendirmesi ve deterministik C++20/.NET motorları. Ankara.',
    alt: 'Rızgar Ozan — yazılım mühendisliği portfolyosu',
    locale: ['tr_TR', 'en_US'], toggle: 'Switch to English',
  },
  en: {
    title: 'Rızgar Ozan — Software Engineer',
    description: 'Rızgar Ozan: distributed backend systems, telecom & cloud AIOps, Turkish AI evaluation, and deterministic C++20/.NET engines. Ankara.',
    og: 'Distributed backend systems, telecom & cloud AIOps, Turkish RAG evaluation, and deterministic C++20/.NET engines. Ankara.',
    alt: 'Rızgar Ozan — software engineering portfolio',
    locale: ['en_US', 'tr_TR'], toggle: 'Türkçeye geç',
  },
};

export let lang = 'tr';
export const t = (s) => (lang === 'en' && UI[s]) || s;

const html = new Map();
const attrs = new Map();
const nodes = [...document.querySelectorAll('[data-i18n]')];
nodes.forEach((el) => html.set(el, el.innerHTML));
const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')].map((el) => {
  const pairs = el.dataset.i18nAttr.split(',').map((p) => p.split(':'));
  attrs.set(el, Object.fromEntries(pairs.map(([a]) => [a, el.getAttribute(a)])));
  return [el, pairs];
});

function apply(next) {
  const en = next === 'en';
  nodes.forEach((el) => {
    const v = en ? EN[el.dataset.i18n] : html.get(el);
    if (v != null && el.innerHTML !== v) el.innerHTML = v;
  });
  attrNodes.forEach(([el, pairs]) => pairs.forEach(([a, k]) => {
    const v = en ? EN[k] : attrs.get(el)[a];
    if (v != null) el.setAttribute(a, v);
  }));
  document.documentElement.lang = next;
  const m = META[next];
  document.title = m.title;
  const set = (sel, v) => document.querySelector(sel)?.setAttribute('content', v);
  set('meta[property="og:title"]', m.title);
  set('meta[name="description"]', m.description);
  set('meta[property="og:description"]', m.og);
  set('meta[property="og:image:alt"]', m.alt);
  set('meta[property="og:locale"]', m.locale[0]);
  set('meta[property="og:locale:alternate"]', m.locale[1]);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://rizgarozan.github.io/${en ? '?lang=en' : ''}`);
  const b = document.querySelector('[data-lang-toggle]');
  if (b) { b.setAttribute('aria-label', m.toggle); b.lang = en ? 'tr' : 'en'; }
  const pb = document.querySelector('[data-panel-lang]');
  if (pb) { pb.setAttribute('aria-label', m.toggle); pb.lang = en ? 'tr' : 'en'; }
}

export function setLang(next) {
  if (next !== 'en') next = 'tr';
  if (next === lang) return;
  lang = next;
  apply(next);
  try { localStorage.setItem(STORE, next); } catch { /* storage blocked */ }
  const u = new URL(location.href);
  if (next === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
  history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  document.dispatchEvent(new CustomEvent('rz:lang', { detail: next }));
}

export const toggleLang = () => setLang(lang === 'en' ? 'tr' : 'en');

const asked = new URLSearchParams(location.search).get('lang');
let start = asked === 'en' || asked === 'tr' ? asked : null;
if (!start) { try { start = localStorage.getItem(STORE) === 'en' ? 'en' : 'tr'; } catch { start = 'tr'; } }
if (start === 'en') { lang = 'en'; apply('en'); } else apply('tr');
if (asked) { try { localStorage.setItem(STORE, start); } catch { /* not remembered */ } }
document.querySelector('[data-lang-toggle]')?.addEventListener('click', toggleLang);
document.querySelector('[data-panel-lang]')?.addEventListener('click', toggleLang);
