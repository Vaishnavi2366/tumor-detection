# MedDetect Pro - Tumor Detection Medical Application

A comprehensive tumor detection system built with React, TypeScript, and Tailwind CSS for medical professionals.

## Features

- **Patient Management**: Complete patient registration and details management
- **Tumor Detection**: AI-powered tumor stage detection from medical scans
- **Analytics Dashboard**: Interactive charts and graphs for tumor stage distribution
- **Database Integration**: Full Supabase integration for data persistence
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Medical-Grade UI**: Professional interface designed for healthcare workflows

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Build Tool**: Vite
- **Deployment**: Bolt Hosting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account (for database functionality)

### Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd tumor-detection-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Supabase credentials to `.env`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Start the development server:
```bash
npm run dev
```

## Database Setup

The application uses Supabase for data storage. To set up the database:

1. Create a new Supabase project
2. Run the SQL migrations in the `supabase/migrations` folder
3. Update your environment variables with the Supabase credentials

## Deployment

The application is configured for deployment on various platforms:

- **Bolt Hosting**: Automatic deployment from this environment
- **Netlify**: `npm run build` and deploy the `dist` folder
- **Vercel**: Connect your Git repository for automatic deployments

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── PatientForm.tsx # Patient registration form
│   ├── TumorDetection.tsx # Tumor analysis interface
│   └── Analytics.tsx   # Charts and analytics
├── hooks/              # Custom React hooks
│   └── useSupabase.ts  # Supabase integration
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.

---

**Note**: This application includes simulated tumor detection for demonstration purposes. For production medical use, integrate with certified medical imaging analysis systems and ensure compliance with healthcare regulations (HIPAA, FDA, etc.).