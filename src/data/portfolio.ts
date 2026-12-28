// =============================================================================
// Single Source of Truth — Portfolio Configuration
// Edit your email, social links, availability text, or projects here.
// =============================================================================

export interface SocialLink {
  id: 'github' | 'twitter';
  label: string;
  handle: string;
  url: string;
}

export interface TerminalTab {
  id: 'status' | 'webserver' | 'tgbot';
  label: string;
  command: string;
  lines: Array<{
    key?: string;
    value: string;
    tone?: 'default' | 'accent' | 'muted' | 'teal';
  }>;
}

export interface ArchitectureLayer {
  tier: string;
  nodes: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  language: string;
  tagline: string;
  summary: string;
  repoUrl: string;
  featured?: boolean;
  stats: Array<{ label: string; value: string }>;
  stack: string[];
  problem: string;
  approach: string;
  highlights: string[];
  reliability: string[];
  architecture: ArchitectureLayer[];
  snippetTitle: string;
  snippetLines: string[];
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface FocusArea {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const SITE_CONFIG = {
  name: 'Kogulan',
  handle: '@kogulan',
  role: 'Software & Automation Engineer',
  headline: 'Engineering reliable automation, Linux systems, and self-hosted software.',
  intro:
    'I design reproducible Ubuntu and cloud infrastructure, async Python services, and practical web tools built for straightforward day-2 operations.',
  location: 'Sri Lanka',
  timezone: 'UTC+5:30',
  availability: 'Open to Software & Automation Engineering roles (full-time & remote)',

  // TODO: Replace with your real email address before sharing publicly.
  email: 'hello@kogulan.dev',
  emailIsPlaceholder: true,

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/kogulan',
      url: 'https://github.com/kogulan',
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      handle: '@kogulan',
      url: 'https://twitter.com/kogulan',
    },
  ] satisfies SocialLink[],

  heroHighlights: [
    { label: 'Featured systems', value: '3 production repos' },
    { label: 'Core runtime', value: 'Python · Bash · Docker' },
    { label: 'Target platform', value: 'Ubuntu 24.04 · OCI' },
  ],

  navLinks: [
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'focus', label: 'Focus' },
    { id: 'contact', label: 'Contact' },
  ],

  aboutParagraphs: [
    'I am a software and automation engineer based in Sri Lanka focused on turning repetitive server setup and manual workflows into repeatable, well-tested tooling.',
    'Most of my recent work centers on Ubuntu 24.04 and Oracle Cloud Infrastructure (OCI): building one-command Docker Compose orchestrators, async Python Telegram services backed by SQLite WAL, and automated workstation scripts.',
    'Alongside infrastructure and automation, I have a background in web development — including PHP frameworks like CakePHP and CodeIgniter — and care deeply about clear documentation, sensible defaults, and maintainable operations.',
  ],

  principles: [
    {
      title: 'Reproducible by default',
      detail: 'Pinned image versions, interactive idempotent setup scripts, and clean environment separation.',
    },
    {
      title: 'Day-2 ops included',
      detail: 'Automated backups, restore paths, password rotation, SSL renewal hooks, and health smoke tests.',
    },
    {
      title: 'Tested automation',
      detail: 'Shell and Python test suites validating backup age, migrations, sanitization, and rate limits.',
    },
    {
      title: 'Low-overhead simplicity',
      detail: 'Tuned for lean ARM64 and 1GB+ VPS instances with swap guards and minimal runtime bloat.',
    },
  ],

  stackGroups: [
    {
      category: 'Languages',
      items: ['Python', 'Bash / Shell', 'PHP 8.3', 'TypeScript', 'SQL'],
    },
    {
      category: 'Infrastructure & Ops',
      items: ['Ubuntu 24.04', 'Oracle Cloud (OCI)', 'Docker Compose', 'Nginx', 'Certbot / SSL', 'systemd', 'UFW'],
    },
    {
      category: 'Automation & Self-Hosting',
      items: ['n8n', 'Activepieces', 'Huginn', 'Adminer', 'SFTP', 'Automated Backups'],
    },
    {
      category: 'Data & Web',
      items: ['SQLite (WAL)', 'PostgreSQL 18', 'MariaDB', 'Redis', 'React', 'Tailwind CSS', 'CakePHP', 'CodeIgniter'],
    },
  ] satisfies StackGroup[],

  focusAreas: [
    {
      index: '01',
      title: 'Workflow & Ops Automation',
      description:
        'Eliminating manual toil with scripted provisioning, webhook pipelines, and self-hosted automation stacks that teams can actually inspect and maintain.',
      deliverables: ['Idempotent Bash installers', 'n8n & Activepieces stacks', 'Scheduled backups & alerts'],
    },
    {
      index: '02',
      title: 'Linux & Cloud Infrastructure',
      description:
        'Deploying lean, hardened Ubuntu 24.04 servers on OCI and standard VPS providers with reverse proxies, automatic TLS, and firewall discipline.',
      deliverables: ['Docker Compose orchestration', 'Nginx subdomain & port routing', 'ARM64 & low-RAM optimization'],
    },
    {
      index: '03',
      title: 'Python Services & Internal Tools',
      description:
        'Building responsive async Python services, concurrent SQLite storage layers, and clean admin control panels backed by automated regression checks.',
      deliverables: ['Async bots & webhook services', 'Safe JSON-to-SQLite migrations', 'Tail-reading log dashboards'],
    },
  ] satisfies FocusArea[],
};

export const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'status',
    label: 'status',
    command: 'kogulan --status',
    lines: [
      { key: 'role', value: 'Software & Automation Engineer', tone: 'default' },
      { key: 'location', value: 'Sri Lanka (UTC+5:30 · remote ready)', tone: 'muted' },
      { key: 'stack', value: 'Python · Bash · Docker · Nginx · PHP', tone: 'teal' },
      { key: 'focus', value: 'Automation, Linux/OCI, self-hosting', tone: 'default' },
      { key: 'status', value: 'Open to full-time & remote roles', tone: 'accent' },
    ],
  },
  {
    id: 'webserver',
    label: 'webserver-vm',
    command: 'cat versions.env | head -n 6',
    lines: [
      { key: 'N8N_IMAGE', value: 'n8nio/n8n:3.6.8', tone: 'teal' },
      { key: 'ACTIVEPIECES_IMAGE', value: 'activepieces:0.95.0', tone: 'teal' },
      { key: 'POSTGRES_IMAGE', value: 'postgres:18-alpine', tone: 'default' },
      { key: 'PHP_IMAGE', value: 'php:8.3-fpm-alpine', tone: 'default' },
      { key: 'tests', value: '6 shell suites · backup/restore/migration', tone: 'accent' },
    ],
  },
  {
    id: 'tgbot',
    label: 'tgbot-video',
    command: 'ls -1 tgbot-video/',
    lines: [
      { key: 'bot.py', value: 'Async webhook + asyncio.to_thread()', tone: 'default' },
      { key: 'db.py', value: 'SQLite WAL + legacy JSON migration', tone: 'teal' },
      { key: 'dashboard.py', value: 'Session tokens + tail log viewer', tone: 'default' },
      { key: 'setup.sh', value: 'Nginx, systemd & Certbot hook setup', tone: 'muted' },
      { key: 'tests/', value: 'test_bugs · test_features · login_limit', tone: 'accent' },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'webserver-vm',
    slug: 'webserver-vm',
    title: 'webserver-vm',
    category: 'Infrastructure & Self-Hosting',
    year: '2026',
    language: 'Shell · Docker',
    featured: true,
    tagline: 'One-click Ubuntu 24.04 orchestrator for OCI automation and web hosting.',
    summary:
      'Turns a fresh Oracle Cloud Infrastructure or VPS instance into a hardened, self-hosted hub running n8n, Activepieces, Huginn, PHP 8.3, Adminer, and SFTP — with pinned image versions, dual routing modes, automatic SSL, and tested day-2 operations.',
    repoUrl: 'https://github.com/kogulan/webserver-vm',
    stats: [
      { label: 'Services', value: '6 integrated' },
      { label: 'Test suites', value: '6 shell scripts' },
      { label: 'Ops docs', value: 'EN + Tamil' },
    ],
    stack: [
      'Bash',
      'Ubuntu 24.04',
      'Oracle Cloud (OCI)',
      'Docker Compose',
      'Nginx',
      'PostgreSQL 18',
      'MariaDB',
      'Redis',
      'PHP 8.3',
      'n8n',
      'Activepieces',
      'Huginn',
    ],
    problem:
      'Standing up a multi-service automation and PHP hosting server on Oracle Cloud usually requires stitching together Docker networks, reverse proxy templates, TLS renewal, swap tuning for small VMs, backups, and credential rotation by hand.',
    approach:
      'Built an interactive orchestrator (`setup.sh` + `update.sh`) paired with pinned container tags in `versions.env`. It supports both wildcard subdomain routing and explicit port mode, handles low-RAM instances by auto-provisioning swap, and separates day-2 tasks into dedicated operational scripts.',
    highlights: [
      'Deploys n8n, Activepieces, Huginn, PHP 8.3-FPM, Adminer, and SFTP storage on isolated Docker networks behind Nginx.',
      'Pins exact image versions in versions.env (n8nio/n8n:3.6.8, activepieces:0.95.0, postgres:18-alpine, php:8.3-fpm-alpine, nginx:stable-alpine) so upgrades are explicit and repeatable.',
      'Supports Let\'s Encrypt automatic HTTPS, self-signed TLS for IP access, or plain HTTP across subdomain and port access modes.',
      'Includes full day-2 scripts: backup.sh, restore.sh, check_backup_age.sh, rotate_passwords.sh, show_credentials.sh, smoke_test.sh, and ssl_setup.sh.',
      'Bilingual documentation with both English (README.md) and Tamil (README_Tamil.md) setup and troubleshooting guides.',
    ],
    reliability: [
      'test_backup.sh & test_backup_check.sh validate backup creation and staleness detection.',
      'test_domain_sanitization.sh guards Nginx/SSL config inputs against malformed domains.',
      'test_postgres_migration.sh, test_setup_functions.sh, and test_update.sh verify upgrade and orchestration paths via run_tests.sh.',
      'Restricted 700 directory permissions, security headers, and automated Sunday 2 AM backup schedules.',
    ],
    architecture: [
      {
        tier: 'Edge / TLS',
        nodes: ['Nginx Reverse Proxy', 'Let\'s Encrypt SSL', 'UFW + OCI VCN'],
      },
      {
        tier: 'Workloads',
        nodes: ['n8n 3.6.8', 'Activepieces 0.95', 'Huginn', 'PHP 8.3-FPM', 'Adminer', 'SFTP :2222'],
      },
      {
        tier: 'Data Layer',
        nodes: ['PostgreSQL 18', 'MariaDB LTS', 'Redis Alpine'],
      },
    ],
    snippetTitle: 'versions.env (pinned stack)',
    snippetLines: [
      'N8N_IMAGE=n8nio/n8n:3.6.8',
      'ACTIVEPIECES_IMAGE=activepieces/activepieces:0.95.0',
      'POSTGRES_IMAGE=postgres:18-alpine',
      'MARIADB_IMAGE=mariadb:lts',
      'PHP_IMAGE=php:8.3-fpm-alpine',
      'NGINX_IMAGE=nginx:stable-alpine',
    ],
  },
  {
    id: 'tgbot-video',
    slug: 'tgbot-video',
    title: 'tgbot-video',
    category: 'Async Python & Web Panel',
    year: '2026',
    language: 'Python · SQLite',
    tagline: 'Async Telegram video downloader bot with SQLite WAL storage and admin dashboard.',
    summary:
      'High-performance Telegram webhook bot engineered for Ubuntu 24.04 free-tier servers. Features non-blocking SQLite WAL persistence, zero-friction legacy JSON migration, a dark-mode admin panel with OOM-safe log streaming, and automated Nginx/systemd/Certbot setup.',
    repoUrl: 'https://github.com/kogulan/tgbot-video',
    stats: [
      { label: 'Storage', value: 'SQLite WAL' },
      { label: 'Concurrency', value: 'asyncio thread pool' },
      { label: 'Tests', value: '3 pytest modules' },
    ],
    stack: ['Python', 'SQLite (WAL)', 'asyncio', 'Nginx', 'systemd', 'Certbot', 'Bash'],
    problem:
      'File-backed JSON state caused race conditions and blocked the bot loop under concurrent usage, while inspecting large runtime logs from an admin interface risked exhausting memory on small cloud VMs.',
    approach:
      'Centralized state in a unified SQLite database (`db.py`) running in WAL mode with automatic startup migration from legacy JSON files. Offloaded database I/O off the event loop via `asyncio.to_thread`, cached hot settings in memory, and rebuilt the admin panel (`dashboard.py`) with tail-reading AJAX log polling and secure session tokens.',
    highlights: [
      'Unified SQLite WAL schema (videobot.db) ensuring safe concurrent reads/writes between the bot service and web dashboard.',
      'Automatic migration detects legacy stats.json and history.json files, imports records into SQLite, and archives originals as .bak.',
      'Non-blocking async bot (bot.py) using asyncio.to_thread() and in-memory caching for user languages and admin lists.',
      'Hardened admin control panel (dashboard.py) on local port 8081 proxied by Nginx, using secrets.token_hex session tokens and login rate limiting.',
      'Tail-reading log terminal reads from the end of bot.log to prevent OOM crashes on long-running servers, plus 1-hour TTL cleanup on downloads/.',
      'Interactive setup.sh reloads existing bot.env values on reruns and wires Nginx, firewall rules, systemd services, and Certbot deploy hooks.',
    ],
    reliability: [
      'test_bugs.py covers regression fixes across core bot workflows.',
      'test_features.py verifies user/admin feature paths and persistence logic.',
      'test_login_limit.py validates brute-force rate limiting on the admin control panel.',
    ],
    architecture: [
      {
        tier: 'Ingress',
        nodes: ['Telegram Webhook', 'Nginx + Certbot TLS', 'Admin Panel :8081'],
      },
      {
        tier: 'Services',
        nodes: ['bot.py (asyncio)', 'dashboard.py (session auth)', '1h download TTL'],
      },
      {
        tier: 'Storage',
        nodes: ['SQLite WAL (videobot.db)', 'In-memory cache', 'bot.log tail reader'],
      },
    ],
    snippetTitle: 'architecture flow',
    snippetLines: [
      'bot.py        → asyncio.to_thread() → db.py (WAL)',
      'legacy *.json → auto-migrate on boot → *.bak',
      'dashboard.py  → secrets.token_hex + tail(bot.log)',
      'setup.sh      → Nginx + systemd + Certbot hook',
    ],
  },
  {
    id: 'ubuntu-xrdp-setup',
    slug: 'ubuntu-xrdp-setup',
    title: 'ubuntu-xrdp-setup',
    category: 'Linux Automation Scripts',
    year: '2026',
    language: 'Shell · Ubuntu 24.04',
    tagline: 'One-command Ubuntu 24.04 remote desktop provisioning for cloud servers.',
    summary:
      'Clean, interactive shell scripts that transform headless Ubuntu 24.04 LTS servers into lightweight XFCE + XRDP workstations — offering both a minimal profile and an ARM64-ready developer desktop bundle with automatic UFW configuration.',
    repoUrl: 'https://github.com/kogulan/ubuntu-xrdp-setup',
    stats: [
      { label: 'Profiles', value: 'Basic + Full VPS' },
      { label: 'Arch', value: 'x86_64 & ARM64' },
      { label: 'Desktop', value: 'XFCE + XRDP' },
    ],
    stack: ['Bash', 'Ubuntu 24.04 LTS', 'XFCE', 'XRDP', 'UFW', 'ARM64', 'VS Code'],
    problem:
      'Turning a fresh headless cloud VM into a responsive GUI workstation often breaks on conflicting desktop packages, missing fonts, unconfigured RDP users, or forgotten firewall rules.',
    approach:
      'Split provisioning into two clean, focused scripts: `setup-xrdp-xfce.sh` for minimal server desktops and `vps.sh` for full ARM64-friendly development workstations (such as Oracle Cloud Ampere or AWS Graviton), each handling user setup, firewall configuration, and clean RDP handoff.',
    highlights: [
      'Minimal profile (setup-xrdp-xfce.sh) installs XFCE + XRDP with interactive user creation, optional sudo privileges, and cleanup of conflicting desktop environments.',
      'Full VPS profile (vps.sh) adds Firefox, Chromium, VLC, LibreOffice, VS Code (ARM64), and comprehensive font/emoji packages.',
      'Automatically configures UFW firewall rules and outputs ready-to-use connection details for Windows RDP, macOS, and Remmina clients.',
      'Includes practical security guidance covering strong passwords and IP allow-listing on port 3389.',
    ],
    reliability: [
      'Automated conflict cleanup prevents broken desktop sessions on pre-configured cloud images.',
      'Explicit UFW rules avoid opening unnecessary ports alongside RDP (3389).',
      'Tested on Ubuntu 24.04 LTS including ARM64 cloud shapes.',
    ],
    architecture: [
      {
        tier: 'Client',
        nodes: ['Windows RDP', 'macOS Remote Desktop', 'Remmina (Linux)'],
      },
      {
        tier: 'Security & Session',
        nodes: ['UFW :3389', 'XRDP Server', 'Interactive sudo user'],
      },
      {
        tier: 'Workstation',
        nodes: ['XFCE Desktop', 'VS Code ARM64', 'Firefox · Chromium'],
      },
    ],
    snippetTitle: 'quick start',
    snippetLines: [
      'chmod +x setup-xrdp-xfce.sh vps.sh',
      'sudo ./setup-xrdp-xfce.sh   # Minimal XFCE + XRDP',
      'sudo ./vps.sh               # Full ARM64 dev setup',
      '# Prints IP, port 3389, and user login summary',
    ],
  },
];
