/* ---------- Data ---------- */

const SKILL_GROUPS = [
  { title: "AI & LLM", items: ["LangChain", "RAG Pipelines", "MCP", "Prompt Engineering", "OpenAI API", "Claude API", "GitHub Copilot", "Claude Code"] },
  { title: "Linguagens", items: ["Java (7–21)", "Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Back-end", items: ["Spring Boot", "Spring MVC", "Spring Framework", "Quarkus", "Node.js", "REST API", "Microsserviços", "Event-Driven Architecture", "TDD"] },
  { title: "Message Brokers", items: ["Apache Kafka", "RabbitMQ", "ActiveMQ"] },
  { title: "Bancos de Dados", items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"] },
  { title: "Front-end", items: ["React", "React Native", "Angular", "Next.js", "TypeScript", "JavaScript"] },
  { title: "Infra & DevOps", items: ["Docker", "Podman", "Kubernetes", "AWS", "Linux", "GitLab CI", "Jenkins", "CI/CD"] },
  { title: "Observabilidade", items: ["Elasticsearch", "Kibana (ELK)", "Datadog"] },
  { title: "Segurança", items: ["OAuth2", "JWT"] },
  { title: "Testes", items: ["JUnit", "Mockito", "TDD"] },
  { title: "Migrações de BD", items: ["Liquibase"] },
  { title: "Versionamento", items: ["Git", "GitLab", "GitHub"] },
];

const SOFT_SKILLS = [
  "Colaboração cross-team", "Ownership & autonomia", "Comunicação com stakeholders",
  "Resolução de problemas", "Adaptabilidade", "Aprendizado contínuo", "Atenção a SLAs em produção",
];

const EXPERIENCE = [
  {
    period: "Fev 2025 – Mar 2026",
    role: "Software Engineer",
    org: "ANYMARKET (DB1 Group)",
    context: "High-scale Marketplace Hub · Maringá, PR · 250+ integrações disponíveis no hub, 14+ lideradas pelo meu time: Amazon, Mercado Livre, Shopee, Magazine Luiza, Casas Bahia, Netshoes e mais",
    bullets: [
      "Contribuiu para um sistema distribuído com 42 microsserviços processando 15M+ eventos de log/dia usando Java (7–21), Spring Boot e Quarkus, garantindo alta disponibilidade e tolerância a falhas em escala.",
      "Foi responsável, junto ao time, por 14+ integrações de marketplaces, incluindo Magazine Luiza, Casas Bahia/Cnova, ViaVarejo, Netshoes, Centauro, Estante Virtual e B2W, cobrindo sincronização de catálogo, processamento de pedidos e precificação.",
      "Construiu e manteve integrações logísticas com Correios e Intelipost no time de Logística, tratando rastreamento de remessas, cálculo de frete e sincronização de status de entrega.",
      "Projetou pipelines orientados a eventos com Kafka, RabbitMQ e ActiveMQ para sincronização de pedidos e catálogo em tempo real, suportando alto throughput nas 250+ integrações do hub.",
      "Otimizou persistência de dados entre PostgreSQL, MongoDB e Redis, aplicando estratégias de cache e padrões pub/sub para reduzir latência em cenários de alto throughput.",
      "Manteve infraestrutura de observabilidade com Elasticsearch e Kibana (ELK Stack), permitindo análise de logs em tempo real, alertas e acompanhamento de SLA em produção.",
      "Implantou e orquestrou serviços containerizados com Docker, Podman e Kubernetes na AWS, suportando deploys sem downtime em ambientes de produção distribuídos.",
      "Implementou OAuth2 e JWT em APIs REST multi-tenant, protegendo integrações de clientes de marketplace.",
      "Conduziu migrações de banco de dados em produção via Liquibase dentro de pipelines GitLab CI e Jenkins.",
      "Manteve cobertura de testes com JUnit e Mockito sob práticas de TDD, reduzindo riscos de regressão.",
      "Contribuiu para a migração de Angular para React/TypeScript e entregou funcionalidades de front-end para interfaces de gestão de marketplace.",
    ],
  },
  {
    period: "Mar 2024 – Fev 2025",
    role: "Software Engineer",
    org: "DB1 Global Software (DB1 Group)",
    context: "Banking Platform · Remoto · Internet Banking & Financiamento para instituição financeira de São Paulo",
    bullets: [
      "Desenvolveu e manteve serviços back-end em Java/Spring Boot para uma plataforma de internet banking e financiamento de alta conformidade, sob rigorosos requisitos regulatórios do setor financeiro.",
      "Construiu funcionalidades front-end em Angular/TypeScript para interfaces de internet banking, entregando experiências acessíveis e responsivas alinhadas a padrões regulatórios.",
      "Monitorou saúde da aplicação e métricas de SLA com Datadog, permitindo detecção e resposta proativa a incidentes em ambiente de produção regulado.",
      "Manteve pipelines de CI/CD em Jenkins e GitLab, melhorando a consistência de releases via testes automatizados, code review e processos de deploy estruturados.",
      "Aplicou padrões Spring MVC e SQL para camadas de serviço estruturadas e sustentáveis em módulos de banking e financiamento.",
    ],
  },
];

/* ---------- Theme toggle ---------- */

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const iconSun = document.getElementById("iconSun");
const iconMoon = document.getElementById("iconMoon");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  const isDark = theme === "dark";
  iconSun.style.display = isDark ? "none" : "block";
  iconMoon.style.display = isDark ? "block" : "none";
}

const savedTheme = localStorage.getItem("theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(current);
});

/* ---------- Mobile nav ---------- */

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ---------- Typed role animation ---------- */

const ROLES = ["AI Engineer", "Software Engineer", "LangChain · RAG · LLM · MCP", "Java · Python · TypeScript"];
const typedEl = document.getElementById("typedRole");
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = ROLES[roleIndex];
  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 70);
}
typeLoop();

/* ---------- Render skills ---------- */

const skillsGroupsEl = document.getElementById("skillsGroups");
skillsGroupsEl.innerHTML = SKILL_GROUPS.map(group => `
  <div class="skill-group">
    <h4>${group.title}</h4>
    <div class="pill-row">
      ${group.items.map(i => `<span class="pill">${i}</span>`).join("")}
    </div>
  </div>
`).join("");

const softSkillsEl = document.getElementById("softSkills");
softSkillsEl.innerHTML = SOFT_SKILLS.map(s => `<span class="soft-pill">${s}</span>`).join("");

/* ---------- Render timeline ---------- */

const timelineEl = document.getElementById("timeline");
timelineEl.innerHTML = EXPERIENCE.map(job => `
  <div class="tl-item">
    <span class="tl-dot"></span>
    <p class="tl-period">${job.period}</p>
    <p class="tl-role">${job.role}</p>
    <p class="tl-org"><strong>${job.org}</strong><br>${job.context}</p>
    <ul class="tl-bullets">
      ${job.bullets.map(b => `<li>${b}</li>`).join("")}
    </ul>
  </div>
`).join("");

/* ---------- Footer year ---------- */

document.getElementById("year").textContent = new Date().getFullYear();
