# Expense Tracker — DevOps & Monitoring (3-Tier App)

End-to-end containerized deployment and observability setup for a 3-tier Expense Tracker application (Node.js, PostgreSQL, Nginx/Frontend) running on AWS EC2 with Terraform infrastructure definitions.

## Architecture & Repository Structure
- `backend/`: Node.js REST API (`src/server.js`, `src/db.js`) instrumented with `prom-client` for application metrics.
- `frontend/`: Frontend UI served via Nginx (`nginx.conf`, `index.html`).
- `docker-compose.yml`: Orchestrates the 3-tier app stack (`db`, `backend`, `frontend`) along with `node-exporter`.
- `monitoring/`: Prometheus (`prometheus.yml`) and Grafana (`docker-compose.yml`) monitoring stack connected to the application Docker network.
- `infra/terraform/`: Infrastructure as Code (IaC) files (`providers.tf`, `network.tf`, `compute.tf`, `variables.tf`, `outputs.tf`).

## Observability & Metrics
- **Infrastructure Metrics (`node-exporter`):** Tracks host CPU, RAM, Disk/RootFS usage, uptime, and network throughput.
- **Application Metrics (`prom-client`):** Exposes custom and default metrics including request rate, 5xx error rate, p95 request latency (`http_request_duration_seconds`), `process_*`, and `nodejs_*` event loop lag.
- **Alerting:** Configured a Grafana alert rule (`up{job="node-exporter"} < 1`) routed to a webhook contact point for downtime detection.

## Quick Start (Local / EC2)
1. Start the application stack:
   ```bash
   docker compose up -d --build
   ```
2. Start the monitoring stack:
   ```bash
   cd monitoring && docker compose up -d
   ```
3. Access dashboards (via SSH port forwarding on EC2 if ports are restricted):
   - **Prometheus:** `http://localhost:9090`
   - **Grafana:** `http://localhost:3001`
