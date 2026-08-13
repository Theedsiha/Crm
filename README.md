# BrightPath Institute CRM

BrightPath Institute CRM is a modern, responsive, and feature-rich single-page application (SPA) designed to manage day-to-day training operations. It features dashboard insights, student records, course catalogs, trainers, batches, billing, and attendance tracking with a premium dark mode toggle and real-time database sync compatibility.

## 🚀 Key Features

- **Interactive Dashboard**:
  - Key performance indicators (KPIs) showing total students, courses, trainers, and revenue.
  - Dynamic monthly revenue charts and course enrollment breakdowns rendered directly on Canvas.
  - Real-time activity feed.
- **Student Management**: Full CRUD capabilities, instant search filters, and header-based sorting.
- **Course Catalog**: Add and modify course offerings, custom fees, durations, and active statuses.
- **Trainer Profiles**: Dedicated view cards for trainers displaying specializations, contact details, and assigned courses.
- **Batch Management & Allocation**: Group scheduling and capacity limits with an allocation tool to assign students to specific training cohorts.
- **Billing & Fee Tracker**:
  - Payment recorder with receipts and multiple payment methods (UPI, Card, Cash, Bank Transfer).
  - Auto-calculated pending fees balance list for outstanding student accounts.
- **Attendance Registry**: Batch-based attendance marking for any date, accompanied by a percentage-based presence report.
- **Premium Aesthetics**: Adaptive typography, smooth animations, glassmorphism headers, and full **Dark Mode** toggle using modern CSS variables.
- **Hybrid Storage**: LocalStorage support with ready-to-run Supabase remote database synchronization capabilities.

---

## 🛠️ Technology Stack

- **Core**: Vanilla HTML5, CSS3 Variables, JavaScript (ES6+).
- **Icons**: Font Awesome v6.5.2 (CDN).
- **Charts**: Custom canvas chart renderings (zero-dependency).
- **Backend Sync**: Supabase JS SDK (CDN).

---

## ⚙️ Getting Started

### Prerequisites
To run this application locally, you just need a web browser and a simple local web server (to prevent CORS restrictions when loading modules).

### How to Run Locally

1. **Clone/Download** the repository to your local system.
2. Open your terminal in the directory and run a local web server:

   **Using Python:**
   ```bash
   python -m http.server 8080
   ```

   **Using Node.js (`http-server`):**
   ```bash
   npx http-server -p 8080
   ```

3. Open your browser and navigate to:
   👉 **[http://localhost:8080](http://localhost:8080)**

### Login Credentials
To access the administration portal:
- **Email**: `admin@institute.com`
- **Password**: `demo123`

---

## 🔗 Syncing with Supabase (Optional)
To persist data to a Supabase database instead of LocalStorage:
1. Create a table named `crm_data` in your Supabase project.
2. Set up the schema with two columns: `key` (text, primary key) and `value` (jsonb).
3. In `script.js`, replace the `SUPABASE_URL` and `SUPABASE_ANON_KEY` variables with your project credentials:
   ```javascript
   const SUPABASE_URL = 'YOUR_SUPABASE_PROJECT_URL';
   const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
   ```
   The application will automatically switch from local storage to syncing database updates in real-time.
