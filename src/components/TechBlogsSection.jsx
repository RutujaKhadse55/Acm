import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Tag,
  X,
  ArrowUpRight,
  Code2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

const TECH_BLOGS = [
  {
    id: 'git-github-hackathon',
    category: 'Git & GitHub',
    title: 'Git & GitHub Mastery: Branching, Rebasing & CI Workflows for Engineering Teams',
    excerpt:
      'A complete field guide to Git internals, conflict-free feature branching, atomic pull requests, and GitHub Actions automation for 48-hour hackathons and production repos.',
    author: 'Rutuja Khadse',
    authorRole: 'Web Team Head • ACM RSCOE',
    authorImage: '/Images/team/rutuja.jpeg',
    coverImage: '/Images/blogs/git-github.jpg',
    readTime: '9 min read',
    published: '2026',
    tags: ['Git', 'GitHub', 'Pull Requests', 'GitHub Actions'],
    accent: '#0284c7',
    intro:
      'Every hackathon team eventually hits the 3 AM merge crisis: two developers edit the same component, someone force-pushes to main, and a working demo breaks ten minutes before judging. Understanding how Git models commits as a directed acyclic graph (DAG)—and adopting a disciplined GitHub workflow—eliminates integration chaos completely.',
    sections: [
      {
        heading: '1. Feature Branching & Protecting main',
        body:
          'Never commit directly to main during active team development. Treat main as a sacred, always-deployable branch. Each teammate creates a short-lived branch named after their slice of work (for example, feat/calendar-grid or fix/auth-redirect). Keep branch lifetimes short—ideally 2 to 6 hours—so diffs stay small and reviewable.',
      },
      {
        heading: '2. Writing Atomic Commits & Clean Pull Requests',
        body:
          'An atomic commit captures a single logical change that compiles and passes lint on its own. Instead of dumping 40 files into "final changes", group edits cleanly using git add -p and conventional commit prefixes (feat:, fix:, refactor:, docs:). When opening a Pull Request on GitHub, include screenshots for UI changes, testing notes, and a clear summary so reviewers can spot regressions in seconds.',
      },
      {
        heading: '3. Interactive Rebase vs Merge & Resolving Conflicts Safely',
        body:
          'Before merging your feature branch back into main, sync with the latest upstream changes using git fetch origin followed by git rebase origin/main. Rebasing replays your local commits cleanly on top of the newest main history, avoiding messy "Merge branch main into feature" clutter. If a conflict occurs, inspect both markers carefully, run tests immediately after git rebase --continue, and never guess.',
      },
      {
        heading: '4. Automating Quality Gates with GitHub Actions',
        body:
          'Even a 20-line GitHub Actions workflow pays massive dividends. Trigger npm run lint and npm run build on every pull_request event so broken imports, syntax errors, or missing assets are caught automatically before code reaches main. Pair this with a thorough .gitignore covering node_modules, dist, .env, and OS artifacts.',
      },
    ],
    codeBlocks: [
      {
        title: 'Clean Feature Branch & Rebase Workflow',
        code: `# Always branch off an up-to-date main
git checkout main
git pull origin main
git checkout -b feat/event-calendar

# Stage logically and commit atomically
git add src/components/EventCalendar.jsx
git commit -m "feat: add visual monthly calendar grid with highlighted events"

# Sync cleanly before opening PR
git fetch origin
git rebase origin/main
git push -u origin feat/event-calendar`,
      },
      {
        title: '.github/workflows/ci.yml — Automated PR Guardrail',
        code: `name: CI Build & Lint
on: [pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint
      - run: npm run build`,
      },
    ],
    pitfalls: [
      'Committing .env secrets or API keys (rotate leaked keys immediately and add .env to .gitignore).',
      'Running git push --force on shared main instead of --force-with-lease on your own feature branch.',
      'Opening 2,000-line mega-PRs that nobody can realistically review.',
    ],
    checklist: [
      'Branch protection enabled on main with PR review required',
      'Small, atomic commits with clear feat/fix messages',
      'Automated lint + build check running on every GitHub Pull Request',
    ],
  },
  {
    id: 'applied-ml-pipelines',
    category: 'Machine Learning',
    title: 'Applied Machine Learning: From Jupyter Notebooks to Deterministic Production APIs',
    excerpt:
      'Learn how to eliminate training-serving skew, structure reproducible scikit-learn pipelines, calibrate confidence thresholds, and serve fast ML inference via FastAPI.',
    author: 'Shivani Suryawanshi',
    authorRole: 'AI/ML Team Head • ACM RSCOE',
    authorImage: '/Images/team/shivani.jpeg',
    coverImage: '/Images/blogs/machine-learning.jpg',
    readTime: '10 min read',
    published: '2026',
    tags: ['Machine Learning', 'Scikit-Learn', 'FastAPI', 'MLOps'],
    accent: '#7c3aed',
    intro:
      'Many student ML projects achieve 96% accuracy inside a Jupyter notebook yet fail dramatically when hooked up to a web frontend. The culprit is almost never the algorithm—it is data leakage, mismatched preprocessing between training and inference, and uncalibrated predictions.',
    sections: [
      {
        heading: '1. Stopping Data Leakage Before Training Begins',
        body:
          'Never call fit_transform() on the entire dataset before splitting into train, validation, and test sets. Computing mean/variance or TF-IDF vocabulary across test rows leaks future distribution statistics into training and inflates accuracy artificially. Always perform train_test_split (or StratifiedKFold) first, and fit every scaler, imputer, and encoder exclusively on training folds.',
      },
      {
        heading: '2. Eliminating Training-Serving Skew with Unified Pipelines',
        body:
          'When preprocessing lives in scattered notebook cells and inference logic is re-implemented manually in a backend server, subtle discrepancies (such as missing-value defaults or category ordering) silently corrupt predictions. Encapsulating ColumnTransformer + estimator inside one scikit-learn Pipeline serialized via joblib guarantees identical math during training and live API requests.',
      },
      {
        heading: '3. Choosing Metrics That Match Real-World Impact',
        body:
          'Raw accuracy is deceptive on imbalanced datasets such as medical screening, fraud detection, or crop disease triage. Evaluate Precision-Recall AUC, F1-score, and confusion matrices across class boundaries. Expose calibrated predict_proba() confidence values in your API response so the UI can flag low-confidence predictions for human review rather than acting blindly.',
      },
      {
        heading: '4. Low-Latency Serving with FastAPI & Pydantic Contracts',
        body:
          'Load the serialized pipeline once at FastAPI startup using a lifespan handler rather than reloading from disk on every HTTP request. Validate incoming payloads strictly with Pydantic models, enforce numeric bounds, and return structured JSON containing the predicted label, confidence score, and model version tag.',
      },
    ],
    codeBlocks: [
      {
        title: 'Leak-Free Scikit-Learn ColumnTransformer + Pipeline',
        code: `from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import RandomForestClassifier
import joblib

preprocessor = ColumnTransformer([
  ("num", StandardScaler(), ["moisture", "temp", "humidity"]),
  ("cat", OneHotEncoder(handle_unknown="ignore"), ["soil_type"])
])

model_pipeline = Pipeline([
  ("prep", preprocessor),
  ("clf", RandomForestClassifier(n_estimators=250, random_state=42))
])

model_pipeline.fit(X_train, y_train)
joblib.dump(model_pipeline, "model_v1.joblib")`,
      },
      {
        title: 'FastAPI Inference Endpoint with Confidence Output',
        code: `@app.post("/predict")
def predict(sample: SensorInput):
    df = pd.DataFrame([sample.model_dump()])
    probs = model_pipeline.predict_proba(df)[0]
    idx = int(probs.argmax())
    return {
        "prediction": str(model_pipeline.classes_[idx]),
        "confidence": round(float(probs[idx]), 4),
        "model_version": "v1.0.0"
    }`,
      },
    ],
    pitfalls: [
      'Fitting StandardScaler or SMOTE before train_test_split, causing inflated offline validation scores.',
      'Forgetting handle_unknown="ignore" on OneHotEncoder, crashing production APIs on unseen categories.',
      'Reloading multi-megabyte model weights inside the request handler instead of at server boot.',
    ],
    checklist: [
      'Strict train/validation/test split performed prior to any feature transform',
      'Preprocessing and model bundled in one serialized Pipeline',
      'Pydantic input validation and confidence scores returned by FastAPI',
    ],
  },
  {
    id: 'modern-android-compose',
    category: 'Android Development',
    title: 'Modern Android Engineering: Kotlin, Jetpack Compose, StateFlow & Offline-First Sync',
    excerpt:
      'Architect clean, crash-free Android apps using Unidirectional Data Flow (UDF), declarative Jetpack Compose UIs, Room local persistence, and Hilt dependency injection.',
    author: 'Roshani Patil',
    authorRole: 'Android Team Head • ACM RSCOE',
    authorImage: '/Images/team/roshini.jpeg',
    coverImage: '/Images/blogs/android-compose.jpg',
    readTime: '9 min read',
    published: '2026',
    tags: ['Android', 'Kotlin', 'Jetpack Compose', 'Room DB'],
    accent: '#059669',
    intro:
      'Android development has transformed dramatically from verbose XML layouts and fragile AsyncTasks to concise, reactive Kotlin architectures. By pairing Jetpack Compose with ViewModel StateFlows and Room caching, student teams can build fluid mobile apps that remain fast even on patchy campus Wi-Fi.',
    sections: [
      {
        heading: '1. Declarative UI & State Hoisting in Jetpack Compose',
        body:
          'In Jetpack Compose, UI is a pure function of state: UI = f(state). Keep composable screens stateless by passing immutable UI state objects down and hoisting user events (onClick, onQueryChange) upward as lambda callbacks. This makes components effortless to preview in Android Studio and trivial to unit-test.',
      },
      {
        heading: '2. Unidirectional Data Flow with ViewModel & StateFlow',
        body:
          'Model every screen with a sealed interface representing Loading, Success(data), and Error(message) states inside a ViewModel. Expose a read-only StateFlow collected safely via collectAsStateWithLifecycle(). Because ViewModel survives configuration changes like screen rotation, users never lose scroll position or form progress.',
      },
      {
        heading: '3. Offline-First Architecture with Room & Repository Pattern',
        body:
          'Never tie UI screens directly to Retrofit network responses. Instead, establish a single source of truth using a Room SQLite database. Your Repository observes Room Flows for instant 0ms local rendering while triggering background Retrofit refreshes whenever connectivity is available.',
      },
      {
        heading: '4. Smooth Lists, Keys & Performance Hygiene',
        body:
          'When rendering dynamic feeds in LazyColumn, always pass a stable key = { item.id } so Compose skips redundant recompositions during updates. Offload JSON parsing and database writes onto Dispatchers.IO via structured Kotlin Coroutines so the main UI thread never drops frames below 60fps.',
      },
    ],
    codeBlocks: [
      {
        title: 'Sealed UI State + ViewModel with StateFlow',
        code: `sealed interface EventsUiState {
    data object Loading : EventsUiState
    data class Success(val events: List<ChapterEvent>) : EventsUiState
    data class Error(val message: String) : EventsUiState
}

class EventsViewModel(private val repo: EventsRepository) : ViewModel() {
    val uiState: StateFlow<EventsUiState> = repo.observeEvents()
        .map<List<ChapterEvent>, EventsUiState> { EventsUiState.Success(it) }
        .catch { emit(EventsUiState.Error(it.localizedMessage ?: "Unknown error")) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), EventsUiState.Loading)
}`,
      },
      {
        title: 'Stateless Jetpack Compose Screen',
        code: `@Composable
fun EventsScreen(uiState: EventsUiState, onEventClick: (String) -> Unit) {
    when (uiState) {
        is EventsUiState.Loading -> CircularProgressIndicator()
        is EventsUiState.Error -> Text(text = uiState.message, color = Color.Red)
        is EventsUiState.Success -> LazyColumn {
            items(uiState.events, key = { it.id }) { event ->
                EventCard(event = event, onClick = { onEventClick(event.id) })
            }
        }
    }
}`,
      },
    ],
    pitfalls: [
      'Exposing MutableStateFlow publicly from ViewModels instead of read-only asStateFlow().',
      'Running heavy loops or network calls inside Composable bodies without LaunchedEffect.',
      'Omitting stable item keys in LazyColumn, causing visual flicker and wasted recomposition.',
    ],
    checklist: [
      'collectAsStateWithLifecycle() used for lifecycle-aware flow collection',
      'Room database backing offline-capable Repository layer',
      'Stateless composables previewed across light, dark, and compact screen sizes',
    ],
  },
  {
    id: 'intel-edge-ai',
    category: 'Intel & Edge AI',
    title: 'Intel & Edge AI Optimization: Running Neural Networks Locally with OpenVINO & INT8',
    excerpt:
      'How Intel OpenVINO IR conversion, post-training INT8 quantization, and heterogeneous CPU/iGPU execution bring real-time AI inference directly onto edge devices and laptops.',
    author: 'Shreyas Magar',
    authorRole: 'Team Head • ACM RSCOE',
    authorImage: '/Images/team/shreyashmagar.jpeg',
    coverImage: '/Images/blogs/intel-edge-ai.jpg',
    readTime: '10 min read',
    published: '2026',
    tags: ['Intel', 'OpenVINO', 'Edge AI', 'INT8 Quantization'],
    accent: '#4f46e5',
    intro:
      'Relying exclusively on cloud GPU APIs creates high network latency, recurring bills, and privacy risks—especially in robotics, smart agriculture, and healthcare prototypes. Modern Intel Core processors, integrated Arc GPUs, and NPUs can run vision and language models locally at high FPS when compiled through Intel OpenVINO.',
    sections: [
      {
        heading: '1. Why Edge Inference Beats Cloud Round-Trips',
        body:
          'Uploading 30 HD video frames per second to a remote server saturates bandwidth and introduces unpredictable 200ms+ jitter. By running models directly on edge hardware, latency drops below 15ms, sensitive user imagery never leaves the device, and field deployments continue operating without cellular connectivity.',
      },
      {
        heading: '2. Converting PyTorch / ONNX Models to OpenVINO IR',
        body:
          'OpenVINO optimizes neural networks by converting frameworks like PyTorch, TensorFlow, or ONNX into a compact Intermediate Representation (.xml topology + .bin weights). During conversion, graph passes fuse consecutive Conv + BatchNorm + ReLU layers and eliminate dead operations automatically.',
      },
      {
        heading: '3. Post-Training INT8 Quantization with NNCF',
        body:
          'Standard FP32 weights consume 4 bytes per parameter and underutilize Intel AVX-VNNI vector instructions. Using Intel Neural Network Compression Framework (NNCF) with a small 200-sample calibration set, weights and activations quantize from FP32 to INT8—cutting model size by ~4x and accelerating CPU throughput 2x to 3.5x with under 1% accuracy delta.',
      },
      {
        heading: '4. Targeting CPU, iGPU, or NPU Effortlessly with AUTO',
        body:
          'When compiling a model via core.compile_model(model, "AUTO"), OpenVINO inspects available Intel compute engines (multi-core CPU, integrated GPU, or NPU) and routes inference asynchronously using InferRequest queues so frame capture and neural execution overlap cleanly.',
      },
    ],
    codeBlocks: [
      {
        title: 'Convert & Quantize a Model with OpenVINO + NNCF',
        code: `import openvino as ov
import nncf

# 1. Convert PyTorch or ONNX model to OpenVINO Model
ov_model = ov.convert_model("yolov8n.onnx")

# 2. Apply INT8 Post-Training Quantization
calibration_dataset = nncf.Dataset(calib_loader, transform_fn)
quantized_model = nncf.quantize(ov_model, calibration_dataset)

ov.save_model(quantized_model, "yolov8n_int8.xml")`,
      },
      {
        title: 'Asynchronous Edge Inference with AUTO Device Selection',
        code: `from openvino import Core

core = Core()
compiled = core.compile_model("yolov8n_int8.xml", "AUTO", {"PERFORMANCE_HINT": "LATENCY"})
infer_request = compiled.create_infer_request()

infer_request.infer({0: preprocessed_frame})
detections = infer_request.get_output_tensor(0).data`,
      },
    ],
    pitfalls: [
      'Benchmarking first-frame warm-up latency together with steady-state inference throughput.',
      'Quantizing models without representative calibration images, causing severe accuracy drops.',
      'Running synchronous OpenCV resizing on the main loop instead of pipelined async requests.',
    ],
    checklist: [
      'Model exported to OpenVINO IR (.xml/.bin) with fused layers',
      'INT8 calibration validated against FP32 baseline accuracy',
      'PERFORMANCE_HINT configured for LATENCY (real-time) or THROUGHPUT (batch)',
    ],
  },
  {
    id: 'api-system-design',
    category: 'System Design',
    title: 'Scalable Backend & API Engineering for High-Traffic College Events',
    excerpt:
      'Design resilient REST APIs with idempotency keys, Redis caching, sliding-window rate limiting, and connection pooling so event registration never crashes under traffic spikes.',
    author: 'Vivek Dalimbkar',
    authorRole: 'Treasurer • Core Committee',
    authorImage: '/Images/team/vivek.jpeg',
    coverImage: '/Images/blogs/system-design.jpg',
    readTime: '8 min read',
    published: '2026',
    tags: ['System Design', 'REST APIs', 'Redis', 'PostgreSQL'],
    accent: '#d97706',
    intro:
      'Campus event registrations follow a brutal traffic pattern: near-zero requests all week, followed by 600 students hitting the registration endpoint within 90 seconds of an Instagram announcement. Designing your backend for burst resilience keeps registrations fast, accurate, and duplicate-free.',
    sections: [
      {
        heading: '1. Schema Validation & Idempotent Registration Writes',
        body:
          'When mobile connections lag, users naturally tap "Submit" three times. Without idempotency keys or unique database constraints (such as UNIQUE(event_id, student_email)), your database ends up with duplicate tickets. Validate payloads early using Zod or Joi, and wrap seat-count increments inside atomic database transactions.',
      },
      {
        heading: '2. Read-Through Caching with Redis for Schedules & Leaderboards',
        body:
          'During live events, 95% of API traffic is read-only: checking schedules, leaderboards, or seat availability. Caching JSON responses in Redis with a short 30-second TTL shields PostgreSQL from repetitive queries and slashes p99 response times from 180ms down to under 5ms.',
      },
      {
        heading: '3. Protecting Endpoints with Sliding-Window Rate Limiting',
        body:
          'Misconfigured client retries or scraper scripts can starve legitimate students of server workers. Enforce per-IP and per-user rate limits at the API gateway or middleware layer, returning standard HTTP 429 Too Many Requests with a clear Retry-After header.',
      },
      {
        heading: '4. Observability: Structured Logs, Health Checks & Graceful Shutdown',
        body:
          'Plain console.log strings are impossible to filter during an outage. Emit structured JSON logs with requestId, statusCode, and durationMs, expose a /healthz endpoint verifying database connectivity, and drain in-flight connections cleanly on SIGTERM during zero-downtime deploys.',
      },
    ],
    codeBlocks: [
      {
        title: 'Idempotent Event Registration Inside a DB Transaction',
        code: `app.post("/api/v1/registrations", rateLimiter, async (req, res) => {
  const payload = RegistrationSchema.parse(req.body);
  const ticket = await db.transaction(async (tx) => {
    const existing = await tx.findTicket(payload.eventId, payload.email);
    if (existing) return existing; // Safe idempotent retry

    return tx.insertTicket({
      ...payload,
      idempotencyKey: req.headers["x-idempotency-key"],
    });
  });
  return res.status(201).json({ status: "confirmed", ticket });
});`,
      },
      {
        title: 'Cache-Aside Pattern for Event Leaderboard',
        code: `async function getLeaderboard(eventId) {
  const key = \`leaderboard:\${eventId}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const fresh = await db.queryLeaderboard(eventId);
  await redis.set(key, JSON.stringify(fresh), { EX: 30 });
  return fresh;
}`,
      },
    ],
    pitfalls: [
      'Performing read-then-write seat checks outside transactions, causing race conditions and overbooking.',
      'Opening a fresh database connection per request instead of reusing a bounded connection pool.',
      'Returning vague HTTP 500 errors instead of structured validation feedback.',
    ],
    checklist: [
      'Unique constraints and idempotency handling on write endpoints',
      'Redis cache-aside for read-heavy schedules and leaderboards',
      'Rate limiting + structured request logging + /healthz endpoint',
    ],
  },
  {
    id: 'design-to-code-systems',
    category: 'UI/UX & Frontend',
    title: 'Design-to-Code Systems: Turning Figma Tokens into Accessible React Components',
    excerpt:
      'Bridge the gap between designers and frontend engineers with semantic CSS design tokens, Figma Auto Layout parity, WCAG contrast checks, and GPU-friendly animations.',
    author: 'Nimisha Joshi',
    authorRole: 'Design Team Head • ACM RSCOE',
    authorImage: '/Images/team/nimisha.jpeg',
    coverImage: '/Images/blogs/design-systems.jpg',
    readTime: '8 min read',
    published: '2026',
    tags: ['Figma', 'React', 'Design Systems', 'Accessibility'],
    accent: '#db2777',
    intro:
      'Great websites look cohesive not because someone nudged pixels manually on every page, but because designers and developers share one underlying system of tokens, spacing scales, and reusable components. Here is how our Design and Web teams keep ACM RSCOE interfaces fast, sharp, and accessible.',
    sections: [
      {
        heading: '1. Semantic Design Tokens Over Raw Hex Codes',
        body:
          'Instead of hardcoding #38bdf8 or #ffffff across 40 components, define semantic tokens: --surface-primary, --surface-card, --text-strong, and --accent-brand. When every Figma variable maps 1:1 to a CSS custom property, dark/light contrast adjustments propagate globally in one edit.',
      },
      {
        heading: '2. Mapping Figma Auto Layout Directly to Flexbox & Grid',
        body:
          'Figma Auto Layout frames correspond directly to CSS Flexbox (direction, gap, padding, alignment), while responsive multi-column showcases map to CSS Grid repeat(auto-fit, minmax(280px, 1fr)). Designing with real spacing multiples (4px, 8px, 16px, 24px, 32px) removes guesswork during handoff.',
      },
      {
        heading: '3. Contrast, Focus Rings & Accessible Interactive Controls',
        body:
          'Futuristic glassmorphism can quickly hurt readability if text sits over busy gradients. Always maintain at least a 4.5:1 contrast ratio for body text, use crisp frosted-white or deep-slate surfaces behind dense reading content, preserve visible :focus-visible outlines for keyboard users, and use semantic <button> / <Link> elements.',
      },
      {
        heading: '4. Compositor-Only Animations & Reduced Motion Support',
        body:
          'Animate only transform and opacity so the browser compositor runs transitions smoothly at 60fps without triggering layout recalculations. Always respect @media (prefers-reduced-motion: reduce) so motion-sensitive visitors get an effortless experience.',
      },
    ],
    codeBlocks: [
      {
        title: 'Semantic CSS Variables Paired with Crisp White Contrast',
        code: `:root {
  --acm-bg-deep: #030712;
  --acm-surface-white: rgba(255, 255, 255, 0.97);
  --acm-text-dark: #0f172a;
  --acm-accent: #0284c7;
  --acm-accent-glow: #38bdf8;
  --acm-radius-lg: 20px;
}`,
      },
      {
        title: 'Reusable Accessible Card Primitive in React',
        code: `export function EditorialCard({ badge, title, children }) {
  return (
    <article className="editorial-card">
      <span className="editorial-card__badge">{badge}</span>
      <h3 className="editorial-card__title">{title}</h3>
      <div className="editorial-card__body">{children}</div>
    </article>
  );
}`,
      },
    ],
    pitfalls: [
      'Using clickable <div> elements instead of <button> or <a>, breaking keyboard Tab navigation.',
      'Animating width, top, or box-shadow every frame instead of transform/opacity.',
      'Placing low-opacity gray text over dark translucent backgrounds where contrast fails WCAG AA.',
    ],
    checklist: [
      'Shared token scale between Figma variables and CSS custom properties',
      'WCAG AA contrast verified on both dark and crisp white card surfaces',
      'Keyboard focus rings and prefers-reduced-motion respected',
    ],
  },
];

export default function TechBlogsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeBlog, setActiveBlog] = useState(null);

  const categories = ['All', ...TECH_BLOGS.map((b) => b.category)];
  const visibleBlogs =
    selectedCategory === 'All'
      ? TECH_BLOGS
      : TECH_BLOGS.filter((b) => b.category === selectedCategory);

  return (
    <section id="blogs" aria-label="ACM Technical Blogs by Students" style={{ position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '18px', marginBottom: '28px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 14px', borderRadius: '999px', background: '#ffffff', color: '#030712', marginBottom: '10px' }}>
            <BookOpen size={14} color="#0284c7" />
            <span style={{ fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 800 }}>
              Student Engineering Desk • 6 Deep-Dive Blogs
            </span>
          </div>
          <h2 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.5rem, 3.2vw, 2.25rem)', fontWeight: 900, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff', margin: 0 }}>
            TECHNICAL <span style={{ color: '#38bdf8' }}>BLOGS</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.9rem', marginTop: '8px', maxWidth: '680px', lineHeight: 1.65 }}>
            In-depth engineering articles on Git &amp; GitHub, Machine Learning, Android Compose, Intel Edge AI, System Design, and Figma-to-React systems — written by ACM RSCOE student team members.
          </p>
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '999px',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: active ? '1px solid #ffffff' : '1px solid rgba(56,189,248,0.28)',
                  background: active ? '#ffffff' : 'rgba(255,255,255,0.05)',
                  color: active ? '#030712' : 'rgba(255,255,255,0.78)',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp White Editorial Blog Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        {visibleBlogs.map((blog, idx) => (
          <motion.article
            key={blog.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              background: 'rgba(255, 255, 255, 0.97)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              boxShadow: '0 20px 50px -22px rgba(2, 132, 199, 0.4)',
              color: '#0f172a',
            }}
          >
            {/* AI Cover Image */}
            <div style={{ position: 'relative', height: '200px', overflow: 'hidden', background: '#030712' }}>
              <img
                src={encodeURI(blog.coverImage)}
                alt={blog.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.45s ease' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,7,18,0.72) 0%, transparent 55%)' }} />

              <span
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  background: '#ffffff',
                  color: blog.accent,
                  fontSize: '0.64rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                }}
              >
                {blog.category}
              </span>

              <span
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(3,7,18,0.82)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                }}
              >
                <Clock size={11} color="#38bdf8" />
                {blog.readTime}
              </span>
            </div>

            {/* Body */}
            <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '1rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.4, margin: 0 }}>
                {blog.title}
              </h3>

              <p style={{ color: '#475569', fontSize: '0.84rem', lineHeight: 1.65, margin: 0 }}>
                {blog.excerpt}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {blog.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 9px',
                      borderRadius: '6px',
                      background: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      color: '#334155',
                      fontSize: '0.64rem',
                      fontWeight: 600,
                    }}
                  >
                    <Tag size={10} color={blog.accent} />
                    {t}
                  </span>
                ))}
              </div>

              {/* Author + Read CTA */}
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '14px',
                  borderTop: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img
                    src={encodeURI(blog.authorImage)}
                    alt={blog.author}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      objectPosition: '50% 20%',
                      border: `2px solid ${blog.accent}`,
                    }}
                  />
                  <div>
                    <div style={{ color: '#0f172a', fontSize: '0.8rem', fontWeight: 700 }}>{blog.author}</div>
                    <div style={{ color: '#64748b', fontSize: '0.68rem', fontWeight: 500 }}>{blog.authorRole}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveBlog(blog)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    background: '#0f172a',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span>Read Full Guide</span>
                  <ArrowUpRight size={13} color="#38bdf8" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Detailed Article Reader Modal (Crisp White Paper Surface) */}
      <AnimatePresence>
        {activeBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveBlog(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1200,
              background: 'rgba(3, 7, 18, 0.85)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="blog-modal-card"
              style={{
                width: 'min(860px, 100%)',
                maxHeight: '90dvh',
                overflowY: 'auto',
                borderRadius: '22px',
                background: '#ffffff',
                color: '#0f172a',
                border: '1px solid rgba(56,189,248,0.45)',
                boxShadow: '0 28px 80px rgba(0,0,0,0.75)',
              }}
            >
              {/* Modal Cover */}
              <div className="blog-modal-cover" style={{ position: 'relative', height: '250px', overflow: 'hidden', background: '#030712' }}>
                <img
                  src={encodeURI(activeBlog.coverImage)}
                  alt={activeBlog.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,7,18,0.8) 0%, transparent 65%)' }} />
                <button
                  type="button"
                  onClick={() => setActiveBlog(null)}
                  aria-label="Close blog article"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: '#ffffff',
                    border: 'none',
                    color: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
                  }}
                >
                  <X size={18} />
                </button>
                <div style={{ position: 'absolute', bottom: '18px', left: '26px', right: '26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <span style={{ padding: '4px 12px', borderRadius: '999px', background: '#ffffff', color: activeBlog.accent, fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                    {activeBlog.category} • {activeBlog.readTime}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(3,7,18,0.78)', padding: '6px 12px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <img
                      src={encodeURI(activeBlog.authorImage)}
                      alt={activeBlog.author}
                      style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', objectPosition: '50% 20%' }}
                    />
                    <span style={{ color: '#fff', fontSize: '0.76rem', fontWeight: 600 }}>
                      {activeBlog.author} • {activeBlog.authorRole}
                    </span>
                  </div>
                </div>
              </div>

              {/* Long-form Technical Content */}
              <div className="blog-modal-body" style={{ padding: '28px 32px 36px', display: 'flex', flexDirection: 'column', gap: '22px', minWidth: 0 }}>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)', fontWeight: 900, color: '#0f172a', lineHeight: 1.35, margin: 0 }}>
                  {activeBlog.title}
                </h3>

                <p style={{ color: '#1e293b', fontSize: '0.96rem', lineHeight: 1.78, margin: 0, padding: '14px 18px', borderRadius: '12px', background: '#f0f9ff', borderLeft: `4px solid ${activeBlog.accent}` }}>
                  {activeBlog.intro}
                </p>

                {/* Detailed Technical Sections */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {activeBlog.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>
                        {sec.heading}
                      </h4>
                      <p style={{ color: '#334155', fontSize: '0.92rem', lineHeight: 1.78, margin: 0 }}>
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Multiple Code Snippets */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {activeBlog.codeBlocks.map((blk) => (
                    <div
                      key={blk.title}
                      style={{
                        borderRadius: '14px',
                        background: '#0f172a',
                        border: '1px solid rgba(56,189,248,0.35)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          padding: '9px 14px',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '0.7rem',
                          color: '#38bdf8',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        <Code2 size={14} />
                        <span>{blk.title}</span>
                      </div>
                      <pre
                        style={{
                          margin: 0,
                          padding: '14px 16px',
                          fontSize: '0.8rem',
                          lineHeight: 1.62,
                          color: '#e0f2fe',
                          overflowX: 'auto',
                          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                        }}
                      >
                        <code>{blk.code}</code>
                      </pre>
                    </div>
                  ))}
                </div>

                {/* Pitfalls & Production Checklist */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '16px' }}>
                  <div style={{ padding: '16px 18px', borderRadius: '14px', background: '#fff7ed', border: '1px solid #fed7aa' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#c2410c', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                      <AlertTriangle size={15} />
                      <span>Common Pitfalls to Avoid</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '7px', color: '#431407', fontSize: '0.83rem', lineHeight: 1.55 }}>
                      {activeBlog.pitfalls.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ padding: '16px 18px', borderRadius: '14px', background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#15803d', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                      <CheckCircle2 size={15} />
                      <span>Engineering Checklist</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '7px', color: '#14532d', fontSize: '0.83rem', lineHeight: 1.55 }}>
                      {activeBlog.checklist.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.78rem', borderTop: '1px solid #e2e8f0', paddingTop: '14px' }}>
                  <Sparkles size={14} color={activeBlog.accent} />
                  <span>Authored by {activeBlog.author} ({activeBlog.authorRole}) • ACM RSCOE Technical Desk</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .blog-modal-body pre {
          max-width: 100%;
          box-sizing: border-box;
        }
        @media (max-width: 640px) {
          .blog-modal-cover {
            height: 190px !important;
          }
          .blog-modal-body {
            padding: 18px 16px 24px !important;
            gap: 16px !important;
          }
          .blog-modal-body pre {
            font-size: 0.72rem !important;
            padding: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}
