# SysWatch – Linux Server Monitoring & Auto-Healing Platform

**SysWatch** is a Linux server monitoring and auto-healing platform designed to monitor system health, track resource utilization, detect service failures, and automatically recover failed services.

It combines Linux system utilities, Bash automation, Spring Boot, React, MySQL, and Docker to provide centralized server monitoring through a real-time dashboard.

## 🚀 Features

### System Monitoring
- Monitors CPU utilization, RAM usage, disk usage, and system uptime.
- Tracks Nginx service health.
- Monitors active network connections.
- Periodically collects and records system metrics.

### Automated Health Checks & Recovery
- Detects Nginx service failures.
- Performs service health checks.
- Automatically restarts failed Nginx services.
- Records recovery events and incidents for monitoring.

### Centralized Dashboard
- Displays system resource utilization.
- Visualizes historical performance metrics.
- Shows recent alerts and incidents.
- Provides visibility into Nginx service status.

### Backend & Data Management
- Spring Boot REST APIs for monitoring data.
- MySQL database for persistent metric storage.
- Scheduled metric ingestion from monitoring logs.
- Centralized incident log access.

### Dockerization
- Separate Docker images for frontend and backend.
- Docker Compose for multi-container orchestration.
- Persistent access to monitoring logs through volume mounting.
- Environment-based database configuration.

## 🏗️ System Architecture

```text
                 LINUX SERVER (WSL)
              ┌──────────────────────┐
              │   Bash Monitoring   │
              │       Agent         │
              └──────────┬───────────┘
                         │
              ┌──────────▼───────────┐
              │ System Metrics &    │
              │ Health Checks       │
              └──────────┬───────────┘
                         │
              ┌──────────▼───────────┐
              │ Auto-Healing Engine  │
              │  (Nginx Recovery)    │
              └──────────┬───────────┘
                         │
                  Monitoring Logs
                         │
              ┌──────────▼───────────┐
              │   Spring Boot       │
              │   Backend API       │
              │   (Docker)          │
              └──────────┬───────────┘
                         │
              ┌──────────▼───────────┐
              │      MySQL          │
              │   Metric Storage    │
              └──────────┬───────────┘
                         │
              ┌──────────▼───────────┐
              │    React Dashboard  │
              │      (Docker)       │
              └─────────────────────┘
```

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Java, Spring Boot, Spring Data JPA |
| Database | MySQL |
| Monitoring | Linux, Bash Scripting, `/proc`, `systemctl`, `df`, `ss` |
| Containerization | Docker, Docker Compose |
| Development Environment | WSL2, Ubuntu |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
SysWatch/
│
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── pom.xml
│
├── client/
│   ├── src/
│   ├── Dockerfile
│   └── .dockerignore
│
├── server-monitor/
│   ├── monitor_metrics.sh
│   ├── health_check.sh
│   ├── check_nginx_logs.sh
│   ├── auto_heal.sh
│   ├── incident_logger.sh
│   ├── backup_logs.sh
│   ├── cleanup.sh
│   └── start_syswatch.sh
│
├── logs/
│   ├── metrics.log
│   ├── nginx_alerts.log
│   └── scaling.log
│
├── docker-compose.yml
├── .env
└── README.md
```

## ⚙️ Prerequisites

Make sure the following tools are installed:

- Java 21
- Maven
- Node.js and npm
- MySQL Server
- Docker Desktop
- WSL2 with Ubuntu
- Nginx installed in the Linux environment

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/pavithranscs25/SysWatch-Linux-server-monitoring
cd SysWatch
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

Update the MySQL database configuration according to your local environment.

Create the database:

```sql
CREATE DATABASE SysWatch;
```

**Note:** Never commit your `.env` file or expose database credentials.

### 3. Start the Linux Monitoring Agent

Navigate to the monitoring directory:

```bash
cd server-monitor
```

Make the scripts executable:

```bash
chmod +x *.sh
```

Start the monitoring process:

```bash
./start_syswatch.sh
```

The monitoring agent periodically collects system metrics, checks Nginx health, and performs automatic recovery when necessary.

### 4. Start the Application Using Docker Compose

Open another terminal in the project root:

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

### 5. Access the Dashboard

| Component | URL |
|---|---|
| React Dashboard | http://localhost:5173 |
| Spring Boot Backend | http://localhost:8080 |

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/monitoring/metrics` | Retrieves historical system metrics |
| GET | `/api/monitoring/alerts` | Retrieves recent monitoring alerts |

## 🐳 Docker Commands

```bash
# Build and start containers
docker compose up -d --build

# View running containers
docker compose ps

# View container logs
docker compose logs -f

# Stop containers
docker compose stop

# Restart stopped containers
docker compose start

# Stop and remove containers
docker compose down
```

## 🔄 Auto-Healing Workflow

1. The monitoring agent periodically checks Nginx service health.
2. If Nginx becomes unavailable, the health checker detects the failure.
3. The auto-healing script attempts to restart the service.
4. The service health is checked again.
5. Recovery events are recorded in the incident log.
6. The backend reads monitoring alerts and makes them available to the dashboard.

## 🔮 Future Enhancements

- Remote Linux server monitoring.
- Email and notification-based alerting.
- Configurable monitoring thresholds.
- Multiple server management.
- Historical performance analytics.
- Cloud deployment using AWS EC2.
- Role-based access control.

## 👨‍💻 Author

**YOUR NAME**

Computer Science & Engineering Student

Interested in Backend Development, Linux Systems, Cloud Computing, and DevOps.

---

⭐ If you find this project interesting, consider giving it a star!

**SysWatch – Monitor. Detect. Recover.**