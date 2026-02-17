# 🌿 Smart Waste Governance System - Madurai

An AI-Powered Civic Intelligence Platform for Smart Waste Governance built with React, TypeScript, Tailwind CSS, and Supabase.

![Platform](https://img.shields.io/badge/Platform-Web-00C896)
![Framework](https://img.shields.io/badge/Framework-React_18-0F3D2E)
![AI](https://img.shields.io/badge/AI-Powered-7DDCBD)
![Status](https://img.shields.io/badge/Status-Production_Ready-00C896)

## 🚀 Features

### Citizen Portal
- 📸 **Image Upload** - Capture and upload waste incidents
- 📍 **GPS Detection** - Auto-detect location in Madurai
- 🤖 **AI Classification** - Automatic waste type detection
- 📊 **Progress Tracking** - Real-time status updates with AI analysis
- ✅ **Citizen Confirmation** - Verify cleanup completion

### Municipal Dashboard
- 📈 **Overview** - Real-time statistics and analytics
- ✓ **Task Management** - Assign and track cleanup tasks
- 🗺️ **Map View** - Live incident locations on Madurai map
- 📊 **Analytics** - Charts, trends, and AI insights
- 🔍 **Verification** - AI-powered cleanup verification (SSIM)

### AI Features
- **Waste Classification** - Deep learning models for type detection
- **Priority Scoring** - Smart urgency calculation
- **Vehicle Suggestion** - Optimal vehicle recommendations
- **Cleanup Verification** - SSIM-based before/after comparison
- **Hotspot Prediction** - Predictive analytics for waste accumulation

## 🛠️ Tech Stack

**Frontend:**
- ⚛️ React 18 with TypeScript
- 🎨 Tailwind CSS v4
- 🗺️ Leaflet.js for maps
- 📊 Recharts for analytics
- 🎯 Lucide React for icons

**Backend:**
- 🔥 Supabase Edge Functions (Deno runtime)
- 💾 Supabase KV Store
- 🗄️ Supabase Storage
- 🔐 Row Level Security (RLS)

**AI/ML:**
- Custom AI classification engine
- SSIM algorithm for image comparison
- Priority scoring algorithm
- Hotspot prediction model

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Local Development

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd smart-waste-governance
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The app will run on `http://localhost:5173`

## 🚀 Deploy to Vercel

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **smart-waste-governance-madurai**
- Directory? **.**
- Override settings? **N**

4. **Deploy to Production**
```bash
vercel --prod
```

### Method 2: Vercel Dashboard

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

2. **Import to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "Add New Project"
- Import your GitHub repository
- Vercel will auto-detect the framework (Vite/React)
- Click "Deploy"

### Method 3: Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

## ⚙️ Environment Setup

The Supabase credentials are already configured in `/utils/supabase/info.tsx`. 

**Important:** The backend (Edge Functions) runs on Supabase, so make sure your Supabase project is deployed:

```bash
cd supabase/functions/server
supabase functions deploy make-server-d6036b4e
```

## 🎨 Color Scheme

The platform uses a premium eco-friendly color palette:

- **Deep Emerald**: `#0F3D2E` - Primary brand color
- **Vibrant Mint**: `#00C896` - Accent and interactive elements
- **Mint Light**: `#7DDCBD` - Secondary accents
- **Emerald Medium**: `#1A5441` - Backgrounds and depth

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1920px+)

## 🗂️ Project Structure

```
├── components/
│   ├── citizen/          # Citizen portal components
│   ├── dashboard/        # Municipal dashboard components
│   ├── shared/          # Reusable components
│   └── ui/              # UI primitives
├── styles/
│   └── globals.css      # Global styles & Tailwind config
├── supabase/
│   └── functions/       # Backend Edge Functions (Deno)
├── utils/
│   └── supabase/        # Supabase client config
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.html           # HTML template
```

## 🔧 Build & Production

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

**Type checking:**
```bash
npm run type-check
```

## 📊 API Endpoints

All API endpoints are served through Supabase Edge Functions:

**Reports:**
- `POST /reports` - Submit new waste report
- `GET /reports/:id` - Get report by ID
- `GET /reports` - Get all reports (with filters)
- `POST /reports/:id/confirm` - Citizen confirmation

**Tasks:**
- `POST /tasks/assign` - Assign task to worker
- `PATCH /tasks/:id/status` - Update task status
- `POST /tasks/:id/verify` - Submit cleanup verification

**Analytics:**
- `GET /analytics/stats` - Dashboard statistics
- `GET /analytics/waste-distribution` - Waste type distribution
- `GET /analytics/trends` - Monthly trends
- `GET /analytics/predictions` - AI hotspot predictions

## 🌟 Key Features Explained

### AI Classification
When a citizen uploads a waste image, the AI engine:
1. Analyzes image content
2. Classifies waste type (Plastic, Organic, E-waste, etc.)
3. Estimates quantity (Small, Medium, Large, Very Large)
4. Calculates confidence score
5. Suggests appropriate vehicle

### Priority Scoring
Dynamic priority calculation based on:
- Waste type severity
- Quantity
- Location proximity to sensitive areas
- Time since reported
- Historical data

### Cleanup Verification
AI-powered verification using:
- SSIM (Structural Similarity Index) algorithm
- Before/after image comparison
- Confidence scoring
- Automatic status update

## 🔒 Security

- ✅ Supabase Row Level Security (RLS)
- ✅ API key authentication
- ✅ Content Security Policy headers
- ✅ XSS protection
- ✅ Frame protection

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

Built for Madurai Municipal Corporation's Smart City Initiative.

## 🙏 Acknowledgments

- Leaflet.js for mapping functionality
- Recharts for beautiful charts
- Lucide for premium icons
- Supabase for backend infrastructure

---

**For support or questions, please open an issue on GitHub.**

🌿 **Making Madurai Cleaner, One Report at a Time** 🌿
