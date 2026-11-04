StartupIQ — AI-Powered Business Planning Platform
StartupIQ is a full-stack platform designed to help aspiring entrepreneurs explore startup ideas, compare business models, and estimate startup costs using machine-learning functionality.

GitHub: https://github.com/Ramm9/StartupIQ
Add a live-demo URL here only after a public deployment is available and tested.

Overview
Choosing a business idea involves evaluating different business models and estimating the resources needed to launch. StartupIQ brings these workflows together in one application, combining a web interface, REST APIs, database-backed services, and machine-learning libraries.
Core Capabilities
- Startup idea discovery: Explore business ideas through the platform's startup-discovery workflow.
- Business-model comparison: Compare available business-model options.
- Startup cost estimation: Use the project's machine-learning functionality to estimate startup costs.
- API-driven architecture: Access backend functionality through Django REST Framework APIs.
- Data visualization: Present supported analysis and results through the frontend interface.
Only describe additional capabilities—such as market analysis, risk scoring, or financial forecasting—as implemented after confirming that they are present and working in the current codebase.
Technology Stack
Layer	Technologies
Frontend	Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui
Visualization and UI	Recharts, Framer Motion
Backend	Python, Django, Django REST Framework, SimpleJWT
Database	PostgreSQL (configurable), SQLite fallback
Machine Learning / Data	Scikit-learn, Pandas, NumPy, Joblib


Architecture
The project separates the frontend, backend API, persistence layer, and machine-learning components.
```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B -->|REST API requests| C[Django REST Framework]
    C --> D[Application Services]
    D --> E[(PostgreSQL / SQLite)]
    D --> F[ML and Data Processing]
    F --> G[Scikit-learn / Pandas / NumPy]
    G --> D
    D --> C
    C --> B
```
Run Locally
Prerequisites
- Python 3.x
- Node.js and npm
- PostgreSQL (optional when using the configured SQLite fallback)
- Git
1. Clone the repository
git clone https://github.com/Ramm9/StartupIQ.git
cd StartupIQ
2. Configure the backend
Create and activate a virtual environment:
cd backend
python -m venv venv
macOS / Linux
source venv/bin/activate
Windows PowerShell
venv\Scripts\Activate.ps1
Install backend dependencies and configure the environment variables used by the project:
pip install -r requirements.txt
The deployment configuration documented by this repository uses:
Variable	Purpose
DATABASE_URL	PostgreSQL connection string when using PostgreSQL
SECRET_KEY	Django secret key
DEBUG	Django debug setting; use False in production


Keep real credentials in local environment files or hosting-provider settings. Never commit secrets to GitHub.

Run database migrations and start the backend:
cd server
python manage.py migrate
python manage.py runserver
3. Configure and start the frontend
Open a second terminal from the repository root:
cd frontend
npm install
Set NEXT_PUBLIC_API_URL to the base URL of the running backend API, using the format expected by the frontend configuration. Then run:
npm run dev
Open the local URL printed by Next.js in your terminal.
Deployment
The repository documents the following deployment approach:
Backend — Render or Railway
1. Create a web service connected to this GitHub repository.
2. Set the root directory to backend/.
3. Install dependencies and apply migrations:
   pip install -r requirements.txt && cd server && python manage.py migrate
4. Use the Django application start command:
   cd server && gunicorn startupiq.wsgi:application
5. Configure DATABASE_URL, SECRET_KEY, and DEBUG=False in the hosting provider.
Frontend — Vercel
1. Import the repository into Vercel.
2. Set the root directory to frontend/.
3. Select the Next.js framework preset.
4. Configure NEXT_PUBLIC_API_URL with the deployed backend API URL.
5. Deploy and verify the application flows against the production backend.
Testing Checklist
Before publishing a release, verify the following in the deployed environment:
- Frontend loads without console or build errors.
- Backend API is reachable from the frontend.
- Authentication works as expected.
- Startup idea discovery and business-model comparison return valid results.
- Cost-estimation inputs are validated and produce the expected output.
- Database configuration works in the target environment.
- No secrets or private configuration files are committed.
Add automated test commands and coverage information here once they are configured in the repository.
Project Structure
The repository is organized into separate frontend and backend applications:
StartupIQ/
├── backend/
│   └── server/
│       └── manage.py
├── frontend/
└── README.md
Update this tree if the repository's actual structure changes.
Future Improvements
Potential areas for further development include expanded model evaluation, richer business analytics, stronger automated test coverage, and improved production monitoring. Mark an item as completed only after it has been implemented and verified.
Contributing
1. Fork the repository.
2. Create a feature branch.
3. Implement and test your change.
4. Open a pull request with a clear description.
License
No license is currently specified. Add a LICENSE file if you intend to distribute the project under an open-source license.
