# N8N Monitor Dashboard

A beautiful, production-ready Next.js 14 dashboard for monitoring N8N workflows and executions with real-time updates and dark mode support.

## Features

- **Real-time Monitoring**: Track workflow executions in real-time with WebSocket updates
- **Dark Mode**: Beautiful dark theme enabled by default with light mode toggle
- **Workflow Management**: View all workflows with active/inactive status indicators
- **Execution History**: Detailed table showing recent executions with status colors
- **Alert System**: Prominent alert panel for errors and warnings with acknowledgment
- **Analytics**: Visual charts showing execution statistics (success/error/running counts)
- **Auto-refresh**: Automatic data refresh every 30 seconds
- **Responsive Design**: Mobile-first design that works on all screen sizes

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Supabase** for backend and real-time data
- **Recharts** for data visualization
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- N8N instance (optional for full functionality)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd n8n-monitor-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Edit `.env` and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Database Setup

You'll need to create the following tables in your Supabase project:

**workflows table:**
```sql
CREATE TABLE workflows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  active BOOLEAN DEFAULT false,
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**executions table:**
```sql
CREATE TABLE executions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workflow_id UUID REFERENCES workflows(id),
  workflow_name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('success', 'error', 'running', 'waiting')),
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  finished_at TIMESTAMP WITH TIME ZONE,
  mode TEXT NOT NULL CHECK (mode IN ('manual', 'trigger', 'webhook')),
  error_message TEXT
);
```

**alerts table:**
```sql
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workflow_id UUID REFERENCES workflows(id),
  workflow_name TEXT NOT NULL,
  execution_id UUID REFERENCES executions(id),
  severity TEXT NOT NULL CHECK (severity IN ('error', 'warning', 'info')),
  message TEXT NOT NULL,
  error_details TEXT,
  acknowledged BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
n8n-monitor-dashboard/
├── app/
│   ├── page.tsx          # Main dashboard page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── AlertCard.tsx     # Individual alert component
│   ├── AlertsPanel.tsx   # Alerts section
│   ├── DashboardHeader.tsx
│   ├── ExecutionHistory.tsx
│   ├── StatusChart.tsx
│   ├── ThemeToggle.tsx
│   └── WorkflowList.tsx
├── lib/
│   └── supabase.ts       # Supabase client and functions
├── public/               # Static assets
└── styles/               # Additional styles
```

## Features in Detail

### Auto-refresh
Data automatically refreshes every 30 seconds. You can also manually refresh using the button in the header.

### Real-time Updates
Uses Supabase real-time subscriptions to instantly show new executions and alerts.

### Dark Mode
Dark mode is enabled by default. Users can toggle between light and dark themes using the button in the header. The preference is saved to localStorage.

### Alert Management
Alerts are prominently displayed at the top of the dashboard. Users can acknowledge alerts to remove them from the active list.

## Customization

### Color Scheme
Edit `tailwind.config.ts` to customize colors:
```typescript
colors: {
  dark: {
    bg: '#0f172a',      // Background
    card: '#1e293b',    // Card background
    border: '#334155',  // Border color
    text: '#e2e8f0',    // Text color
    muted: '#64748b',   // Muted text
  },
  // ... more colors
}
```

### Refresh Interval
Edit `app/page.tsx` to change the auto-refresh interval (default: 30000ms = 30s):
```typescript
const refreshInterval = setInterval(fetchAllData, 30000);
```

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
