# Breakthrough EcoTransit IQ 🚚⚡
> **Enterprise Global Freight Decarbonization, GraphQL Supply Chain Analytics & Fuel Intelligence Platform**

🔗 **Live Demo Application:** [https://examplesofmywork.com/breakthrough-ecotransit-iq/](https://examplesofmywork.com/breakthrough-ecotransit-iq/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Application-10B981?style=for-the-badge&logo=rocket&logoColor=white)](https://examplesofmywork.com/breakthrough-ecotransit-iq/)
[![GCP Cloud Run](https://img.shields.io/badge/GCP-Cloud_Run-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)](https://cloud.google.com/run)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GraphQL](https://img.shields.io/badge/GraphQL-API-E10098?style=for-the-badge&logo=graphql&logoColor=white)](https://graphql.org/)
[![Gemini 3.6 Flash](https://img.shields.io/badge/Gemini_AI-3.6_Flash-8E44AD?style=for-the-badge&logo=googlegemini&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 📌 Project Overview

**Breakthrough EcoTransit IQ** is a full-stack enterprise platform engineered for supply chain operators, logistics directors, and sustainability managers. It enables real-time measurement, modeling, and reduction of **Scope 1, Scope 2, and Scope 3 freight transport carbon emissions** while optimizing fuel surcharge recovery and transport modal allocation across global supply networks.

Executing live within a **GCP Cloud Run container**, the application combines interactive freight lane optimization, daily PADD fuel index calculations, a GraphQL analytics query engine, dbt BigQuery data pipeline specifications, and server-side **Google Gemini AI 3.6 Flash** copilot capabilities.

---

## 🏗️ System Architecture

The diagram below illustrates the end-to-end data flow between the React SPA client, Express backend runtime, server-side Gemini AI engine, GraphQL API, Python REST endpoints, and GCP data pipelines:

```mermaid
flowchart TD
    subgraph Client ["Client Layer (React 19 + Vite + Tailwind CSS)"]
        UI["Breakthrough EcoTransit IQ Dashboard"]
        LaneOpt["Freight Lane Optimizer"]
        PADD["Fuel Intelligence & PADD Calculator"]
        GQL_Console["GraphQL API Console"]
        Copilot_UI["AI Decarbonization Copilot"]
    end

    subgraph Server ["Server Layer (Express.js on GCP Cloud Run Container)"]
        NodeServer["Express Application Server (Port 3000)"]
        
        subgraph Endpoints ["Backend Services & Routing"]
            GQLEngine["GraphQL Engine (/api/graphql)"]
            FastAPI["Python FastAPI Simulation (/api/v1/*)"]
            GeminiProxy["Server-Side Gemini AI Controller (/api/ai/*)"]
            HealthCheck["Health Check & Telemetry (/api/health)"]
        end
    end

    subgraph External ["External & Cloud Infrastructure"]
        GeminiAPI["Google GenAI API (gemini-3.6-flash)"]
        BigQuery["Google BigQuery / dbt Warehouse Specs"]
        CloudSQL["Cloud SQL PostgreSQL 15 Database"]
        CloudOperations["GCP Cloud Operations & Monitoring"]
    end

    UI -->|HTTP / JSON| NodeServer
    GQL_Console -->|GraphQL Queries & Mutations| GQLEngine
    PADD -->|POST /api/v1/padd/calculate-surcharge| FastAPI
    LaneOpt -->|POST /api/v1/emissions/scope123| FastAPI
    Copilot_UI -->|POST /api/ai/decarbonize-recommendation| GeminiProxy

    GeminiProxy -->|Secure API Key Call| GeminiAPI
    FastAPI -->|Async DB Metrics| CloudSQL
    GQLEngine -->|Dimensional Data Models| BigQuery
    NodeServer -->|Container Telemetry| CloudOperations
```

---

## ✨ Key Features

### 1. 🚚 Interactive Freight Lane & Modal Shift Optimizer
- **Multi-Mode Freight Modeling**: Shift loads between **Truckload**, **Intermodal**, **Rail**, and **EV Truck** options.
- **GLEC & EPA GREET Carbon Metrics**: Real-time calculation of $g CO_2 / ton\text{-}mile$ intensity across 1,000+ active freight lanes.
- **GraphQL Mutations**: Execute live `optimizeLaneMode` mutations to recalculate annual $CO_2$ reductions and cost savings instantly.

### 2. ⛽ Fuel Intelligence & PADD Surcharge Engine
- **Breakthrough Daily Fair Fuel Recovery**: Compare daily market fuel prices against traditional DOE indexes across **Midwest (PADD-2)**, **Gulf Coast (PADD-3)**, and **West Coast (PADD-5)**.
- **Fair Fuel Recovery Algorithm**: Eliminates surcharge overpayment by calculating exact market-based fuel consumption.

### 3. 📊 Scope 1, 2, & 3 Carbon Ledger & Scenario Planner
- **Granular GHG Emissions Accounting**: Categorizes Scope 1 (Direct Fleet), Scope 2 (EV Grid Charging), and Scope 3 (Subcontracted Carriers).
- **Cost vs. Carbon Trade-Off Matrix**: Scenario builder helping shippers evaluate financial investment vs. $CO_2e$ tonnage eliminated.

### 4. ⚡ Live GraphQL API Explorer
- **Interactive Console**: Run custom GraphQL queries and mutations with live syntax highlighting and JSON response validation.
- **Execution Telemetry**: Measure GraphQL query execution time ($ms$), trace IDs, and schema node counts in real time.

### 5. 🐍 Python FastAPI Service Simulator
- **Microservice Simulation**: REST endpoints for `/api/v1/padd/calculate-surcharge` and `/api/v1/emissions/scope123`.
- **Database Health**: Live connection status check for Cloud SQL PostgreSQL 15 (`asyncpg` driver).

### 6. 🤖 Server-Side Gemini 3.6 AI Copilot
- **Executive Decarbonization Action Plans**: Powered by Google GenAI's `gemini-3.6-flash` model.
- **Secure Architecture**: API keys are handled strictly server-side within `server.ts` to prevent key exposure.

### 7. 🛠️ DevOps, Infrastructure & Telemetry Hubs
- **dbt Core & BigQuery Hub**: Architectural visualization for dimensional data models (`fct_shipment_emissions`, `dim_padd_regions`, `stg_fuel_prices`).
- **GCP Monitoring Dashboard**: Live container health, throughput stats, and p99 latency metrics.
- **Terraform & Docker Specs**: Declarative HCL scripts, Docker multi-stage builds, and VPC network definitions.

---

## 🛠️ Tech Stack & Technologies

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 19, TypeScript, Vite 6 |
| **Styling & UI** | Tailwind CSS v4, Motion (Framer Motion), Lucide React |
| **Server Runtime** | Express.js, Node.js (`tsx` in dev, `esbuild` CJS bundle in production) |
| **Artificial Intelligence** | Google GenAI SDK (`@google/genai`), `gemini-3.6-flash` |
| **API Protocols** | GraphQL, REST (Express & Python FastAPI route simulations) |
| **Analytics Architecture Specs** | dbt Core, Google BigQuery, Cloud SQL PostgreSQL 15 (`asyncpg`) |
| **Infrastructure Specs** | GCP Cloud Run, Docker Multi-Stage Containerization, Terraform HCL |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Gemini API Key** *(Optional for AI Copilot features)*: Set in your `.env` file

### Installation & Local Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/glenshadow/Breakthrough-EcoTransit-IQ.git
   cd Breakthrough-EcoTransit-IQ
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   *Edit `.env`*:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Build & Deployment Commands

- **Development Server**: `npm run dev` (Runs `tsx server.ts` on port 3000)
- **Production Build**: `npm run build` (Builds Vite bundle and compiles `server.ts` with `esbuild` to `dist/server.cjs`)
- **Production Start**: `npm start` (Runs `node dist/server.cjs`)
- **Type Checking & Linting**: `npm run lint` (Runs `tsc --noEmit`)

---

## 🔗 Repository & Links

- **Live Demo Application**: [https://examplesofmywork.com/breakthrough-ecotransit-iq/](https://examplesofmywork.com/breakthrough-ecotransit-iq/)
- **GitHub Repository**: [https://github.com/glenshadow/Breakthrough-EcoTransit-IQ](https://github.com/glenshadow/Breakthrough-EcoTransit-IQ)
- **Deployment Platform**: Google Cloud Run Container

---

*Built with precision for enterprise freight decarbonization and supply chain intelligence.*
