# Alchemy Data Pipeline Studio

A modern web application for building and managing data pipelines that transform data from various sources and load it into ClickHouse.

## Screenshots

### Dashboard Overview
![Dashboard - Overview and Statistics](images/experience-1.png)
*Real-time dashboard showing active pipelines, data processed metrics, and recent activity feed*

### Pipeline Management
![Pipelines - List View](images/experience-2.png)
*Pipeline management interface with expandable cards showing source, destination, and status*

![Pipeline Details](images/experience-3.png)
*Detailed pipeline view with configuration, transformation rules, and performance metrics*

### Pipeline Creation Wizard
![Pipeline Creation - Step 1: Name & Source Selection](images/experience-4.png)
*Step 1 of the pipeline creation wizard: naming and selecting data source*

![Pipeline Creation - Step 2: Source Configuration](images/experience-5.png)
*Step 2: Configuring connection details for new data sources*

![Pipeline Creation - Step 3: Record Schema Detection](images/experience-6.png)
*Step 3: Schema detection from example JSON records*

![Pipeline Creation - Step 4: Schema Configuration](images/experience-7.png)
*Step 4: Configuring ClickHouse table settings (engine, ORDER BY, PARTITION BY)*

![Pipeline Creation - Step 5: Transformer Function](images/experience-8.png)
*Step 5: Defining JSONPath transformations with PII masking capabilities*

![Pipeline Creation - Step 6: Batching Configuration](images/experience-9.png)
*Step 6: Configuring batch intervals for optimal write performance*

### Data Sources & Query Editor
![Data Sources Management](images/experience-10.png)
*Data sources page showing connected Kafka streams and storage buckets*

![Query Editor](images/experience-11.png)
*SQL query editor with interactive table schema browser and query results*

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Core Features

### Dashboard (`/`)
- Real-time statistics: active pipelines, data processed, query times, success rates
- Active pipelines list with status indicators (running/paused/error)
- Recent activity feed showing pipeline events

### Data Sources (`/sources`)
- Connect and manage data sources including:
  - **Streaming**: Kafka, Redpanda, Confluent Cloud, Amazon MSK
  - **Storage**: Amazon S3, Google Cloud Storage
- View connection status and last sync times
- Configure source connections

### Pipelines (`/pipelines`)
- Create and manage transformation pipelines
- View detailed pipeline information: source, destination, status, throughput
- Expandable pipeline cards with full configuration details
- Configure batch intervals, table engines, ORDER BY, and PARTITION BY settings

### Query Editor (`/query`)
- SQL query editor for ClickHouse databases
- Interactive table schema browser
- Execute queries with real-time results display
- Query performance metrics (execution time, row counts)

### Monitoring (`/monitoring`)
- Comprehensive pipeline monitoring and observability

### Settings (`/settings`)
- Application configuration and preferences

## Pipeline Creation Flow

The pipeline creation wizard guides users through a comprehensive setup process:

1. **Name & Source**: Choose an existing data source or connect a new one
2. **Source Configuration**: Configure connection details for new sources
3. **Record Schema**: Paste example JSON records for automatic schema detection
4. **Schema Configuration**: Configure ClickHouse table settings including:
   - Table engine (MergeTree, ReplacingMergeTree, SummingMergeTree)
   - ORDER BY columns for optimal query performance
   - PARTITION BY strategy for data lifecycle management
   - PRIMARY KEY configuration
5. **Transformer**: Define JSONPath-based transformations with built-in PII masking and hashing functions
6. **Batching**: Configure batch intervals (1-10 minutes) for optimal write performance

## UI/UX Highlights

- **Modern Dark Theme**: Sleek slate-950 background with carefully chosen accent colors
- **Color Scheme**: 
  - Emerald (primary actions and success states)
  - Cyan (secondary information and highlights)
  - Amber (warnings and important notices)
- **Smooth Animations**: Framer Motion powered transitions and hover effects
- **Responsive Design**: Sidebar navigation with intuitive layout

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview production build:
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Sidebar, PageHeader
│   ├── modals/          # ConnectSourceModal, NewPipelineModal
│   └── ui/              # Reusable UI components (Button, Card, Badge, etc.)
├── pages/               # Main application pages
├── hooks/               # Custom React hooks
└── App.tsx              # Main application component
```

## License

Private project
