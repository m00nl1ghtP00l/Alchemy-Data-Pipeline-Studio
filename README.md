# Alchemy Data Pipeline Studio

A modern web application for building and managing data pipelines that transform data from various sources and load it into ClickHouse.

## Screenshots

### Dashboard Overview
![Dashboard - Overview and Statistics](images/experience-1.png)
*Real-time dashboard showing active pipelines, data processed metrics, and recent activity feed*

### Pipeline Creation Wizard
![Pipeline creation - Step 1](images/experience-2.png)
*Step 1 of Pipeline management showing source, destination, and status*

![Pipeline Creation - Step 2](images/experience-3.png)
*Step 2 - enter an example data record*

![Pipeline Creation - Step 3: Name & Source Selection](images/experience-4.png)
*Step 3 - automatically detect schema, user compares actual with expected*

![Pipeline Creation - Step 4: schema configuration ](images/experience-5.png)
*Step 4: Configuring ClickHouse table settings (engine, ORDER BY, PARTITION BY)*

![Pipeline Creation - Step 5: Transformer Function](images/experience-6.png)
*Step 5: Defining JSONPath transformations with PII masking capabilities*

![Pipeline Creation - Step 6: Batching Configuration](images/experience-7.png)
*Step 6: Configuring batch intervals for optimal write performance*

### Data Sources & Query Editor

![Pipeline Creation - data sources](images/experience-8.png)
*Read existing data sources and configure new data sources*

![Pipeline Creation - data sources](images/experience-8a.png)
*Data sources page showing connected Kafka streams and storage buckets*

![Pipeline Creation - data sources](images/experience-8b.png)
*Configure credentials*

![Pipeline Creation - Configure Pipeline](images/experience-9.png)
*Connect source and destination*

![Query editor](images/experience-10.png)
*Query your data - expose ClickHouse schema to show details like primary key, partitions, and order by*

![Monitoring](images/experience-11.png)
*Monitor your pipeline*

## Tech Stack
- **created by Magic patterns**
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

## License

Private project
