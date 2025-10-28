# AIOutfit - AI-Powered Outfit Recommendations

A full-stack monorepo containing both frontend and backend applications for AI-powered outfit recommendations.

## Project Structure

```
ELEC5620-AIoutfit/
├── frontend/                     # Next.js React frontend
│   ├── app/                      # App Router (Next.js 13+)
│   ├── pages/                    # Pages Router (traditional Next.js)
│   ├── components/               # Reusable React components
│   ├── styles/                  # Global styles
│   └── package.json             # Frontend dependencies
├── backend/                      # Python Flask backend
│   ├── app/                     # Main application code
│   │   ├── api/                 # API routes
│   │   ├── models/              # Database models
│   │   ├── services/            # Business logic
│   │   └── schemas/             # Pydantic schemas
└── README.md                    # This file
```

## Quick Start

### Frontend (React/Next.js)

```bash
cd frontend
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the frontend.

### Backend (Python/Flask)

```bash
cd backend

# Install PDM
brew install pdm

# Install dependencies
pdm install

# Create a `.env` file
vim .env

# Add the following environment variables to the .env file
DB_USER=username
DB_PASS=your_password
DB_HOST=localhost # db when using Docker
DB_PORT=5432
DB_NAME=mydatabase

# Run the backend server
pdm run python wsgi.py

# Add new dependencies
pdm add <package-name>
```

The API will start on `http://localhost:5000`.

## Development

Both frontend and backend can be developed independently:

- **Frontend**: React with Next.js, TypeScript, and Tailwind CSS
- **Backend**: Python with Flask, SQLAlchemy, and Docker

See individual README files in each directory for detailed setup instructions.

## Features

- 🎯 **AI-Powered Outfit Recommendations**
- 💬 **Interactive Chat Interface**
- 🎨 **Modern, Accessible UI**
- 📱 **Mobile-First Design**
- 🔄 **Dual Router Support** (App Router + Pages Router)
- 🐍 **Python Backend with Database Integration**
