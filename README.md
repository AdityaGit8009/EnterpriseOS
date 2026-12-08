# EnterpriseOS

EnterpriseOS is a multi-tenant business operations application with a React and TypeScript web client, a Java 25 / Spring Boot API, and MySQL persistence. The repository includes application source, database migrations, deployment examples, and verification evidence.

<p>
  <a href="https://github.com/AdityaGit8009/EnterpriseOS/actions/workflows/verify.yml"><img src="https://github.com/AdityaGit8009/EnterpriseOS/actions/workflows/verify.yml/badge.svg?branch=main" alt="Verification workflow status"></a>
  <img src="https://img.shields.io/badge/Java-25-ED8B00?logo=openjdk&logoColor=white" alt="Java 25">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?logo=springboot&logoColor=white" alt="Spring Boot 3.5">
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/MySQL-8.4-4479A1?logo=mysql&logoColor=white" alt="MySQL 8.4">
</p>

> **Project status:** This is an actively developed project, not a claim of production readiness. The current feature inventory records 226 capabilities as implemented, 87 as partial, and 3 as requiring external configuration. Production deployment, customer acceptance, and regulatory certification have not been completed.

## What it covers

The application organizes functionality into five business areas:

1. **Organization and access** — tenant setup, membership, roles, invitations, audit history, MFA, and account security.
2. **People and work** — employee lifecycle, attendance, leave, projects, tasks, approvals, and time tracking.
3. **Business operations** — CRM, purchasing, inventory, invoicing, expenses, and payroll workflows.
4. **Automation and records** — configurable workflows, documents, reports, integrations, and webhooks.
5. **Administration and recovery** — subscriptions, operational controls, encrypted backups, and restore verification.

Feature-level status is tracked in the [implementation matrix](docs/FEATURE_IMPLEMENTATION_MATRIX.csv), [Phase 3 coverage](docs/phase3-coverage.csv), and [Phase 4–5 coverage](docs/phase4-5-coverage.csv).

## Technology

| Component | Technology |
| --- | --- |
| Web client | React, TypeScript, esbuild |
| API | Java 25, Spring Boot 3.5 |
| Database | MySQL 8.4 |
| Schema management | Flyway |
| API contract | [OpenAPI](docs/api/openapi.json) |

## Source map

| To work on | Start here |
| --- | --- |
| Browser views and navigation | [React entry point](apps/web/src/main.tsx) and [application shell](apps/web/src/App.tsx) |
| Browser requests and the local API proxy | [Client transport](apps/web/src/data.ts) and [Node preview server](scripts/dev-server.cjs) |
| API handlers and startup | [Spring Boot entry point](services/api/src/main/java/com/enterpriseos/EnterpriseOsApplication.java) and [controllers and services](services/api/src/main/java/com/enterpriseos/) |
| Database changes | [Flyway migrations](services/api/src/main/resources/db/migration/) and [API configuration](services/api/src/main/resources/application.yml) |
| Windows startup and shutdown | [Start script](Start-EnterpriseOS.ps1), [local service management](scripts/LocalRuntime.ps1) and [stop script](Stop-EnterpriseOS.ps1) |
| Builds and verification | [Web build script](scripts/build-web.cjs), [frontend and HTTP tests](tests/), [Java tests](services/api/src/test/java/com/enterpriseos/) and [CI workflow](.github/workflows/verify.yml) |

## Run locally

### Project planning browser demo

The standalone timeline uses fictional tasks and milestones. From `apps/web`, run `npm install` and `npm run build:demo`, then serve `dist-demo/` with a static web server. Select a task to inspect its status or switch between the timeline zoom levels.

The full application needs the Java API, durable MySQL storage and environment-specific secrets. Vercel container instances are stateless, so MySQL and durable application data must run in separately configured services. [Vercel container deployments](https://vercel.com/kb/guide/does-vercel-support-docker-deployments)

### Requirements

- Node.js 22 or later for the launcher. CI uses Node.js 24 for frontend builds and tests.
- Java 25 or later
- MySQL 8.4
- Maven 3.9 or later for backend builds

### Windows launcher

A fresh checkout includes the built web client. Build the API JAR before the first launch and again after changing the Java sources. Run both commands from the repository root.

```powershell
mvn -f services/api/pom.xml package -DskipTests
.\Start-EnterpriseOS.ps1
```

You can also double-click `Start-EnterpriseOS.cmd` after the build. The launcher starts the API on port `8080` and a private MySQL instance on port `3309`, with its data under `var/runtime/mysql`. Set `MYSQL_BIN` to the directory containing `mysqld.exe` if the launcher cannot find MySQL. Open the frontend at [http://localhost:5173](http://localhost:5173).

For the first run, create the organization owner and platform administrator through the setup screen using new, private passwords. No default business accounts or sample business records are created.

To stop the local services while keeping their data, run `.\Stop-EnterpriseOS.ps1`.

### Docker

Copy `.env.example` to `.env`, set unique local credentials and a persistent encryption key, and run the following command from the repository root.

```powershell
docker compose up --build
```

Compose builds the API and web images and serves the app at [http://localhost:5173](http://localhost:5173). For the first installation, the example enables `APP_SETUP_ENABLED` so you can create both accounts. After setup, set it to `false` and run `docker compose up -d` to apply the change.

Keep `.env` and all generated runtime data private. Never commit real passwords, keys, or production configuration.

## Build and test

Use the following commands in `apps/web` to check the TypeScript sources, run the frontend tests and regenerate the browser assets.

```powershell
npm install
npm run typecheck
npm test
npm run build
```

The build writes `apps/web/dist/` and the standalone `erp-home (1).html`. After a source edit, rerun the build. For a frontend-only preview, `npm run dev` serves the existing build on port `5173` and forwards `/api/` requests to the API on port `8080` by default.

Run the backend checks from `services/api` using Java 25.

```powershell
mvn verify
```

Backend integration tests use Testcontainers with Docker or an explicitly configured **isolated test database**. Do not point tests at a working company or production database.

With the full application running, execute `node tests/http-readiness.cjs` from the repository root to check the served assets, setup endpoint and API responses.

The latest checked-in [verification summary](IMPLEMENTATION_STATUS.txt) reports 86 backend tests and 47 frontend tests passing, along with local HTTP and recovery checks. Browser-based visual/E2E testing and Docker deployment were not verified in that report. See the [machine-readable evidence](docs/VERIFICATION.json) for details and scope.

## Configuration and operational notes

- Without SMTP configuration, invitation and password-reset messages are written to a local outbox and are not delivered to recipients.
- Payroll and tax workflows require organization-specific policies and expert review; the application does not file returns or execute bank transfers.
- Document scanning requires ClamAV or an independent review process. Unscanned documents remain quarantined.
- Production use requires environment-specific HTTPS, secret management, backups, monitoring, integration credentials, and deployment validation.
- The application has not been certified for regulatory compliance or customer production use.

See the [operations guide](docs/OPERATIONS.md) for setup, security, and recovery guidance, and the [API guide](services/api/README.md) for backend configuration.

## Security

Do not disclose vulnerabilities publicly. If private vulnerability reporting is enabled for this repository, use GitHub's private reporting flow; otherwise, contact the maintainers through their GitHub account.
