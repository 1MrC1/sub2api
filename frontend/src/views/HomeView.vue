<template>
  <!-- Custom Home Content: Full Page Mode -->
  <div v-if="hasHomeContent" class="min-h-screen">
    <!-- iframe mode -->
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <!-- HTML mode - SECURITY: homeContent is admin-only setting, XSS risk is acceptable -->
    <div v-else v-html="homeContent"></div>
  </div>

  <!-- Compact Home Page -->
  <div
    v-else-if="compactHomeEnabled"
    data-testid="compact-home"
    class="flex min-h-screen flex-col bg-gray-50 text-gray-900 dark:bg-dark-950 dark:text-white"
  >
    <header
      class="border-b border-gray-200 px-4 py-4 sm:px-6 dark:border-dark-800"
    >
      <nav
        class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 sm:gap-4"
      >
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <img
            :src="siteLogo || '/logo.svg'"
            alt="Logo"
            class="h-9 w-9 shrink-0 rounded-lg object-contain"
          />
          <span class="min-w-0 truncate text-base font-semibold">{{
            siteName
          }}</span>
        </div>
        <div
          class="flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2"
        >
          <LocaleSwitcher />
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="t('home.viewDocs')"
          >
            <Icon name="book" size="md" />
          </a>
          <router-link
            v-if="showModelPlazaEntry"
            to="/model-plaza"
            class="flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-800 dark:hover:text-white"
            :title="t('nav.modelPlaza')"
          >
            <Icon name="grid" size="md" />
            <span class="hidden sm:inline">{{ t("nav.modelPlaza") }}</span>
          </router-link>
          <button
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {{ isAuthenticated ? t("home.dashboard") : t("home.login") }}
          </router-link>
        </div>
      </nav>
    </header>

    <main
      class="flex min-w-0 flex-1 items-center justify-center px-4 py-16 sm:px-6"
    >
      <div class="min-w-0 max-w-2xl text-center">
        <img
          :src="siteLogo || '/logo.svg'"
          alt="Logo"
          class="mx-auto mb-6 h-20 w-20 rounded-2xl object-contain"
        />
        <h1 class="[overflow-wrap:anywhere] text-3xl font-bold md:text-4xl">
          {{ siteName }}
        </h1>
        <p
          class="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-base text-gray-600 dark:text-dark-300"
        >
          {{ siteSubtitle }}
        </p>
        <router-link
          :to="isAuthenticated ? dashboardPath : '/login'"
          class="mt-8 inline-flex min-h-10 items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          {{ isAuthenticated ? t("home.goToDashboard") : t("home.login") }}
        </router-link>
      </div>
    </main>

    <footer
      class="min-w-0 border-t border-gray-200 px-4 py-5 text-center text-sm text-gray-500 [overflow-wrap:anywhere] sm:px-6 dark:border-dark-800 dark:text-dark-400"
    >
      &copy; {{ currentYear }} {{ siteName }}
    </footer>
  </div>

  <!-- Default Home Page (l.ml design) — always dark so the terrain shows -->
  <div
    v-else
    class="dark relative min-h-screen overflow-x-clip bg-gray-50 text-gray-900 dark:bg-dark-950 dark:text-dark-100"
  >
    <!-- Terrain backdrop -->
    <TerrainBackdrop />
    <!-- Light-mode wash (unused: landing is always dark) -->
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary-50 via-gray-50 to-primary-100/50 dark:hidden"
    ></div>
    <!-- Scrim for hero legibility -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 z-[1] hidden h-[85vh] bg-gradient-to-b from-dark-950/85 via-dark-950/55 to-transparent dark:block"
    ></div>

    <!-- Header -->
    <header
      class="relative z-20 border-b border-gray-200/60 bg-white/70 backdrop-blur-md dark:border-dark-800/60 dark:bg-dark-950/60"
    >
      <nav
        class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4"
      >
        <a href="#top" class="flex items-center gap-2.5">
          <img
            :src="siteLogo || '/logo.svg'"
            alt="Logo"
            class="h-9 w-9 rounded-lg object-contain"
          />
          <span class="font-display text-lg font-semibold tracking-tight">{{
            siteName
          }}</span>
        </a>
        <div
          class="hidden items-center gap-6 text-sm font-medium text-gray-500 md:flex dark:text-dark-400"
        >
          <a
            href="#platform"
            class="transition-colors hover:text-gray-900 dark:hover:text-white"
            >Platform</a
          >
          <a
            href="#flow"
            class="transition-colors hover:text-gray-900 dark:hover:text-white"
            >Flow</a
          >
          <a
            href="#faq"
            class="transition-colors hover:text-gray-900 dark:hover:text-white"
            >FAQ</a
          >
        </div>
        <div class="flex items-center gap-2">
          <LocaleSwitcher />
          <button
            class="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="btn btn-primary btn-sm"
          >
            {{ isAuthenticated ? t("home.dashboard") : t("home.login") }}
          </router-link>
        </div>
      </nav>
    </header>

    <main id="top" class="relative z-10">
      <!-- Hero -->
      <section
        class="hero-copy mx-auto flex min-h-[76vh] max-w-6xl flex-col justify-center px-6 py-20"
      >
        <p
          class="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.24em] text-primary-600 dark:text-primary-400"
        >
          <span
            class="inline-block h-2 w-2 animate-pulse rounded-full bg-primary-500"
          ></span>
          {{ siteName.toUpperCase() }} — AI GATEWAY
        </p>
        <h1
          class="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          YOUR AI STACK.<br />
          <span
            class="bg-gradient-to-r from-primary-500 to-primary-200 bg-clip-text text-transparent"
            >ONE LANDSCAPE.</span
          >
        </h1>
        <p
          class="mt-6 max-w-xl text-base text-gray-600 sm:text-lg dark:text-dark-100"
        >
          Provider accounts, API keys, routing and usage — one landscape of
          accounts, keys and usage, in a single workspace.
        </p>
        <div class="mt-10 flex flex-wrap items-center gap-4">
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="btn btn-primary btn-lg"
          >
            {{
              isAuthenticated ? t("home.goToDashboard") : t("home.getStarted")
            }}
            <span aria-hidden="true">→</span>
          </router-link>
          <a href="#flow" class="btn btn-ghost btn-lg">
            How it flows <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <!-- Content zone: solid surface, terrain stays in the hero -->
      <div class="relative bg-gray-50 dark:bg-dark-950">
        <div
          class="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-transparent to-gray-50 dark:to-dark-950"
        ></div>

      <!-- Marquee -->
      <div
        class="relative overflow-hidden border-y border-gray-200/70 py-3 dark:border-dark-800/70 dark:bg-dark-950/70 dark:backdrop-blur-sm"
      >
        <div
          class="marquee-track font-mono text-xs uppercase tracking-[0.3em] text-gray-400 dark:text-dark-500"
        >
          <span v-for="i in 2" :key="i" class="shrink-0"
            >Connections ✳ API keys ✳ Routing ✳ Usage ✳ One workspace
            ✳&nbsp;</span
          >
        </div>
      </div>

      <!-- Platform rows -->
      <section id="platform" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <p class="section-label">01 — WHAT {{ siteName.toUpperCase() }} DOES</p>
        <h2 class="section-title">The essentials, in one place.</h2>
        <div
          class="mt-12 divide-y divide-gray-200 border-y border-gray-200 dark:divide-dark-800 dark:border-dark-800 dark:bg-dark-950/70 dark:backdrop-blur-md"
        >
          <router-link
            v-for="row in rows"
            :key="row.no"
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="group grid grid-cols-[3rem_1fr_2rem] items-center gap-x-4 gap-y-1 px-2 py-6 transition-colors hover:bg-white/70 sm:grid-cols-[4rem_12rem_1fr_2rem] dark:hover:bg-dark-900/60"
          >
            <span class="font-mono text-sm text-gray-400 dark:text-dark-500">{{
              row.no
            }}</span>
            <span class="font-display text-lg font-semibold sm:text-xl">{{
              row.title
            }}</span>
            <span
              class="col-span-3 text-sm text-gray-500 sm:col-span-1 dark:text-dark-400"
              >{{ row.text }}</span
            >
            <span
              class="justify-self-end text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-primary-500 dark:text-dark-600"
              aria-hidden="true"
              >→</span
            >
          </router-link>
        </div>
      </section>

      <!-- Flow -->
      <section id="flow" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <p class="section-label">02 — HOW IT FLOWS</p>
        <h2 class="section-title">Three steps. Then it’s yours.</h2>
        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <div v-for="step in steps" :key="step.no" class="card p-6">
            <span
              class="font-display text-3xl font-extrabold text-primary-500"
              >{{ step.no }}</span
            >
            <h3 class="mt-4 font-display text-lg font-semibold">
              {{ step.title }}
            </h3>
            <p class="mt-2 text-sm text-gray-500 dark:text-dark-400">
              {{ step.text }}
            </p>
          </div>
        </div>
        <div
          class="card mt-10 flex flex-wrap items-center justify-between gap-4 p-6"
        >
          <div>
            <p
              class="font-mono text-xs tracking-[0.24em] text-gray-400 dark:text-dark-500"
            >
              GATEWAY HOST
            </p>
            <code
              class="mt-1 block font-mono text-lg text-primary-600 dark:text-primary-400"
              >{{ gatewayHost }}</code
            >
          </div>
          <button class="btn btn-secondary" @click="copyHost">
            {{ copied ? "Copied ✓" : "Copy" }}
          </button>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <p class="section-label">03 — GOOD TO KNOW</p>
        <h2 class="section-title">A few details.</h2>
        <div class="mt-12 space-y-3">
          <details v-for="f in faqs" :key="f.q" class="card group p-5">
            <summary
              class="flex cursor-pointer list-none items-center justify-between font-medium"
            >
              {{ f.q }}
              <span
                class="text-gray-400 transition-transform group-open:rotate-45 dark:text-dark-500"
                aria-hidden="true"
                >+</span
              >
            </summary>
            <p class="mt-3 text-sm text-gray-500 dark:text-dark-400">
              {{ f.a }}
            </p>
          </details>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-copy mx-auto max-w-6xl px-6 py-28 text-center">
        <p class="section-label">THE NEXT THING STARTS HERE</p>
        <h2
          class="font-display text-3xl font-extrabold tracking-tight sm:text-5xl"
        >
          Make room for<br />
          <span
            class="bg-gradient-to-r from-primary-500 to-primary-200 bg-clip-text text-transparent"
            >what’s next.</span
          >
        </h2>
        <router-link
          :to="isAuthenticated ? dashboardPath : '/login'"
          class="btn btn-primary btn-lg mt-10 inline-flex"
        >
          {{ isAuthenticated ? t("home.goToDashboard") : t("home.getStarted") }}
          <span aria-hidden="true">→</span>
        </router-link>
      </section>
      </div>
    </main>

    <!-- Footer -->
    <footer
      class="relative z-10 border-t border-gray-200/70 bg-gray-50 py-8 dark:border-dark-800/70 dark:bg-dark-950"
    >
      <div
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 text-sm text-gray-400 dark:text-dark-500"
      >
        <span>© {{ currentYear }} {{ siteName }}</span>
        <span>Powered by Sub2API</span>
        <div class="flex items-center gap-5">
          <a
            href="#platform"
            class="transition-colors hover:text-gray-700 dark:hover:text-dark-300"
            >Platform</a
          >
          <a
            href="#flow"
            class="transition-colors hover:text-gray-700 dark:hover:text-dark-300"
            >Flow</a
          >
          <a
            v-if="docUrl"
            :href="docUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-gray-700 dark:hover:text-dark-300"
            >{{ t("home.docs") }}</a
          >
          <a
            :href="githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-gray-700 dark:hover:text-dark-300"
            >GitHub</a
          >
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useAuthStore, useAppStore } from "@/stores";
import LocaleSwitcher from "@/components/common/LocaleSwitcher.vue";
import Icon from "@/components/icons/Icon.vue";
import TerrainBackdrop from "@/components/TerrainBackdrop.vue";
import { sanitizeUrl } from "@/utils/url";
import { FeatureFlags, isFeatureFlagEnabled } from "@/utils/featureFlags";

const { t } = useI18n();

const authStore = useAuthStore();
const appStore = useAppStore();

// Site settings - directly from appStore (already initialized from injected config)
const siteName = computed(
  () =>
    appStore.cachedPublicSettings?.site_name || appStore.siteName || "Sub2API",
);
const siteLogo = computed(() =>
  sanitizeUrl(
    appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || "",
    { allowRelative: true, allowDataUrl: true },
  ),
);
const siteSubtitle = computed(
  () =>
    appStore.cachedPublicSettings?.site_subtitle || "AI API Gateway Platform",
);
const docUrl = computed(() =>
  sanitizeUrl(appStore.cachedPublicSettings?.doc_url || appStore.docUrl || ""),
);
const homeContent = computed(
  () => appStore.cachedPublicSettings?.home_content || "",
);
const hasHomeContent = computed(() => homeContent.value.trim().length > 0);
const compactHomeEnabled = computed(
  () => appStore.cachedPublicSettings?.compact_home_enabled === true,
);
const modelPlazaEnabled = computed(() =>
  isFeatureFlagEnabled(FeatureFlags.modelPlaza),
);

// Check if homeContent is a URL (for iframe display)
const isHomeContentUrl = computed(() => {
  const content = homeContent.value.trim();
  return content.startsWith("http://") || content.startsWith("https://");
});

// Theme
const isDark = ref(document.documentElement.classList.contains("dark"));

// GitHub URL
const githubUrl = "https://github.com/Wei-Shaw/sub2api";

// Auth state
const isAuthenticated = computed(() => authStore.isAuthenticated);
const modelPlazaRequiresAuth = computed(
  () => appStore.cachedPublicSettings?.model_plaza_require_auth === true,
);
const showModelPlazaEntry = computed(
  () =>
    modelPlazaEnabled.value &&
    (isAuthenticated.value || !modelPlazaRequiresAuth.value),
);
const isAdmin = computed(() => authStore.isAdmin);
const dashboardPath = computed(() =>
  isAdmin.value ? "/admin/dashboard" : "/dashboard",
);
// Current year for footer
const currentYear = computed(() => new Date().getFullYear());

// Landing content (l.ml design)
const rows = [
  {
    no: "01",
    title: "Connections",
    text: "Bring supported upstream AI accounts into one gateway. Your applications connect to the gateway — the gateway connects to them.",
  },
  {
    no: "02",
    title: "API access",
    text: "Create platform API keys in the console and manage how your tools reach configured services.",
  },
  {
    no: "03",
    title: "Usage",
    text: "Follow requests, tokens and costs from the dashboard. The details, without the digging.",
  },
];
const steps = [
  {
    no: "1",
    title: "Connect a provider",
    text: "An administrator adds a supported upstream account in the console.",
  },
  {
    no: "2",
    title: "Mint a key",
    text: "Create a platform API key for the applications you're building.",
  },
  {
    no: "3",
    title: "Build",
    text: "Point your tools at the gateway and follow usage as you go.",
  },
];
const faqs = [
  {
    q: "What is Sub2API?",
    a: "Sub2API is the front door to your AI stack — a gateway workspace for managing provider accounts, platform API keys, request routing and usage.",
  },
  {
    q: "Where do I sign in?",
    a: "Use the login button above. Accounts, keys and usage live in the console behind the sign-in.",
  },
  {
    q: "Which models can I use?",
    a: "Model availability depends on the upstream accounts and routing configured by the administrator. An upstream account must be connected before requests can be sent.",
  },
  {
    q: "Is this page the console?",
    a: "No — this page introduces the platform. The console is one click away, behind the login.",
  },
];
const gatewayHost = window.location.origin;
const copied = ref(false);
async function copyHost() {
  try {
    await navigator.clipboard.writeText(gatewayHost);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    /* clipboard unavailable */
  }
}

// Toggle theme
function toggleTheme() {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
}

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (
    savedTheme === "dark" ||
    (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    isDark.value = true;
    document.documentElement.classList.add("dark");
  }
}

onMounted(() => {
  initTheme();

  // Check auth state
  authStore.checkAuth();

  // Ensure public settings are loaded (will use cache if already loaded from injected config)
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings();
  }
});
</script>

<style scoped>
/* Terminal Container */
.terminal-container {
  position: relative;
  display: inline-block;
}

/* Terminal Window */
.terminal-window {
  width: 420px;
  background: linear-gradient(145deg, #241811 0%, #1a110b 100%);
  border-radius: 14px;
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  overflow: hidden;
  transform: perspective(1000px) rotateX(2deg) rotateY(-2deg);
  transition: transform 0.3s ease;
}

.terminal-window:hover {
  transform: perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(-4px);
}

/* Terminal Header */
.terminal-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: rgba(30, 41, 59, 0.8);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.terminal-buttons {
  display: flex;
  gap: 8px;
}

.terminal-buttons span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.btn-close {
  background: #ef4444;
}
.btn-minimize {
  background: #eab308;
}
.btn-maximize {
  background: #22c55e;
}

.terminal-title {
  flex: 1;
  text-align: center;
  font-size: 12px;
  font-family: ui-monospace, monospace;
  color: #64748b;
  margin-right: 52px;
}

/* Terminal Body */
.terminal-body {
  padding: 20px 24px;
  font-family: ui-monospace, "Fira Code", monospace;
  font-size: 14px;
  line-height: 2;
}

.code-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  opacity: 0;
  animation: line-appear 0.5s ease forwards;
}

.line-1 {
  animation-delay: 0.3s;
}
.line-2 {
  animation-delay: 1s;
}
.line-3 {
  animation-delay: 1.8s;
}
.line-4 {
  animation-delay: 2.5s;
}

@keyframes line-appear {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.code-prompt {
  color: #22c55e;
  font-weight: bold;
}
.code-cmd {
  color: #38bdf8;
}
.code-flag {
  color: #a78bfa;
}
.code-url {
  color: #ff6b4a;
}
.code-comment {
  color: #64748b;
  font-style: italic;
}
.code-success {
  color: #22c55e;
  background: rgba(34, 197, 94, 0.15);
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}
.code-response {
  color: #fbbf24;
}

/* Blinking Cursor */
.cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background: #22c55e;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%,
  50% {
    opacity: 1;
  }
  51%,
  100% {
    opacity: 0;
  }
}

/* Dark mode adjustments */
:deep(.dark) .terminal-window {
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(20, 184, 166, 0.2),
    0 0 40px rgba(20, 184, 166, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

/* l.ml landing: section rhythm */
.section-label {
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.24em;
  margin-bottom: 1rem;
  color: #8c7568;
}
:global(.dark) .section-label {
  color: #a89384;
}
.section-title {
  font-family: "Unbounded", "Inter", system-ui, sans-serif;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-size: 1.875rem;
  line-height: 1.15;
}
@media (min-width: 640px) {
  .section-title {
    font-size: 2.5rem;
  }
}

/* l.ml landing: marquee */
.marquee-track {
  display: inline-flex;
  width: max-content;
  white-space: nowrap;
  animation: marquee 28s linear infinite;
}
@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

/* l.ml landing: hero entrance */
.hero-copy > * {
  animation: hero-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.hero-copy > *:nth-child(2) {
  animation-delay: 0.08s;
}
.hero-copy > *:nth-child(3) {
  animation-delay: 0.16s;
}
.hero-copy > *:nth-child(4) {
  animation-delay: 0.24s;
}
@keyframes hero-in {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
/* l.ml landing: readability over the terrain */
:global(.dark) .hero-copy h1 {
  filter: drop-shadow(0 6px 26px rgba(11, 6, 5, 0.9));
}
:global(.dark) .hero-copy p {
  text-shadow:
    0 1px 14px rgba(11, 6, 5, 0.95),
    0 0 4px rgba(11, 6, 5, 0.8);
}
:global(.dark) .section-title {
  text-shadow: 0 2px 18px rgba(11, 6, 5, 0.85);
}
:global(.dark) .section-label {
  text-shadow: 0 1px 10px rgba(11, 6, 5, 0.9);
}
:global(.dark) .cta-copy h2 {
  filter: drop-shadow(0 6px 26px rgba(11, 6, 5, 0.9));
}
:global(.dark) main .card {
  background-color: rgb(26 17 11 / 0.85);
  backdrop-filter: blur(10px);
}

@media (prefers-reduced-motion: reduce) {
  .hero-copy > * {
    animation: none;
  }
  .marquee-track {
    animation: none;
  }
}
</style>
