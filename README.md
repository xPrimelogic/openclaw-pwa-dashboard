# OpenClaw PWA Dashboard

Real-time monitoring dashboard for OpenClaw with KPI tracking, cost monitoring, and system health metrics.

## Features

- **Dashboard KPI**: Active Users, Revenue, Sessions, Conversion Rate, CPA, Deploy Success %, Uptime
- **Real-time Cost Tracker**: Live cost data from `/costs-live.json`
- **Task Monitor**: Track orphan tasks and stalled processes
- **Recent Deploys Log**: Last 10 deployments with status
- **Agent Health**: Active sessions, token burn, response time, CPU usage
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-first, optimized for all screen sizes

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Lucide icons
- **Export**: Static export (no server required)
- **Deployment**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production (static export)
npm run build

# Start production server
npm start
```

## Building

The project uses Next.js static export (`output: 'export'`), which means:
- No server components needed
- Pure static HTML/CSS/JS
- Can be deployed anywhere

```bash
npm run build
# Output is in /out directory
```

## Deployment to Vercel

```bash
# Connect to Vercel
vercel link

# Deploy
vercel
```

Or push to GitHub and enable Vercel auto-deploy.

## Environment Variables

None required for static export. Cost data is loaded from `public/api-data.json`.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main dashboard page
│   ├── globals.css      # Global styles & animations
│   └── api/
│       └── costs/       # Mock cost API endpoint
├── components/
│   ├── DarkModeToggle.tsx     # Theme switcher
│   ├── KPICard.tsx            # KPI display card
│   ├── CostTracker.tsx        # Real-time cost display
│   ├── TaskMonitor.tsx        # Task status monitor
│   ├── DeploysLog.tsx         # Deployment history
│   └── AgentHealth.tsx        # System health metrics
└── lib/                       # Utility functions (if needed)
```

## Customization

### Data Sources

- **Costs**: Fetch from `/api/costs` endpoint or modify `src/components/CostTracker.tsx`
- **KPIs**: Edit mock values in `src/app/page.tsx`
- **Tasks**: Connect to your task monitoring system
- **Deploys**: Update `src/components/DeploysLog.tsx` with real deploy data
- **Health**: Update `src/components/AgentHealth.tsx` with real metrics

### Styling

All styles use Tailwind CSS. Customize the theme in `tailwind.config.ts`.

## License

MIT
