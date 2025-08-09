# CBCP Project

## 📌 Overview
The **CBCP Project** is a comprehensive data analytics and visualization platform that integrates multiple dashboards for environmental monitoring, population projections, vehicle data analysis, and health surveillance, enhanced with AI-powered chatbot capabilities.

## 🌐 Live Project Links

### Main Website
- **CBCP Frontend**: [cbc-frontend](https://cbc-frontend-pl06g50q5-kotas-projects-5415db8c.vercel.app/)

### Dashboards
- **Air Quality Index (AQI)**: [aqi dashboard](https://aqi-ivory.vercel.app/dashboard)
- **Entire Dashboard**: [entiredashboard.vercel.app](https://entiredashboard.vercel.app/)
- **IDSP Dashboard**: [idsp.vercel.app](https://idsp.vercel.app/dashboard)
- **Population Projection**: [populationprojection.vercel.app](https://populationprojection.vercel.app/dashboard)
- **Vahan Vehicle Data**: [vahan-mu.vercel.app](https://vahan-mu.vercel.app/dashboard)
- **Chat Bot**: [AI Chat Bot](https://sandeepkotari.streamlit.app/)

## 📊 Reports and Presentations
- **Power BI Report PDF**: [View PDF](https://drive.google.com/file/d/1M43GMTerpxPxxWHI5wnGwofP0Yyf0L7S/view?usp=sharing)
- **Main Project Presentation**: [View in Canva](https://www.canva.com/design/DAGurXiNLg0/ZvJVrWrNJWh41YZpowmW2g/view)
- **Power BI Presentation**: [View in Canva](https://www.canva.com/design/DAGura6Czio/fMP72796ThDKGb3bnGrHog/watch)

## 📂 Project Structure

The project is organized into several key components:

### aqi-public/
Dashboard for Air Quality Index visualization
- `components/` - Reusable UI components including charts and filters
- `hooks/` - Custom React hooks for data management
- `lib/` - Utility functions and data processing
- `app/` - Next.js app router pages and layouts
- `types/` - TypeScript type definitions
- `utils/` - AQI-specific utility functions

### backend/
Server implementation for the CBCP platform
- `src/`
  - `config/` - Server configuration
  - `middleware/` - Express middleware
  - `models/` - Data models
  - `routes/` - API routes
  - `types/` - TypeScript type definitions

### Chat bot/
AI-powered chatbot implementation
- `app.py` - Main chatbot application
- `app_friendly.py` - User-friendly interface version
- `deploy.py` - Deployment script
- Data files: `aqi.csv`, `idsp.csv`, `vahan.csv`, `population_projection.csv`

### entire_dashboard/
Comprehensive dashboard integrating all data sources
- `components/` - Shared UI components
- `hooks/` - Data analysis and processing hooks
- `lib/` - AI insights and data management
- `app/` - Main dashboard application

### frontend/
Main CBCP platform frontend
- `app/` - Next.js pages and layouts
- `components/` - Reusable UI components
- `contexts/` - React context providers
- `hooks/` - Custom React hooks
- `lib/` - Utility functions

### idsp/
Integrated Disease Surveillance Program dashboard
- `app/` - Dashboard application
- `components/` - IDSP-specific components
- `utils/` - Data processing utilities

### population_projection/
Population analytics dashboard
- `app/` - Population projection interface
- `components/` - Visualization components
- `lib/` - Data processing utilities

### vahan/
Vehicle registration data dashboard
- `app/` - Vahan data interface
- `components/` - Vehicle data components
- `store/` - State management
- `utils/` - Data processing utilities

## 🛠 Technology Stack
- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **AI/ML**: Python, Streamlit
- **Data Visualization**: Custom charts, Power BI
- **Styling**: Tailwind CSS, Shadcn UI

## 🚀 Features
- 📊 Multiple interactive dashboards
- 🌍 Real-time data integration
- 🤖 AI-powered chatbot
- 📈 Advanced data visualization
- 🎨 Responsive and modern UI
- 🔄 Real-time updates
- 📱 Mobile-friendly design

## 📜 License
This project is licensed under the MIT License.

## 🙌 Author
Sandeep Kotari
GitHub: [KOTARISANDEEP](https://github.com/KOTARISANDEEP)
