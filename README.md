# 🚀 IdeaForge — Student Innovation & Talent Discovery Platform

IdeaForge is a premium, full-stack student innovation and talent discovery platform built using modern web standards. It enables students to showcase their projects, publish collaborative ideas, and build teams, while giving recruiters powerful search, filter, shortlisting, and outreach capabilities.

---

## 🛠️ Technology Stack
* **Framework:** Next.js 16 (App Router, TypeScript)
* **Styling:** Tailwind CSS v4, Lucide React
* **Database:** PostgreSQL (Optimized for Neon Serverless Postgres)
* **ORM:** Prisma Client
* **Authentication:** NextAuth.js v5 (Auth.js) with Credentials & OAuth Support
* **File Uploads:** Uploadthing (with robust local fallbacks)
* **Form Validation:** React Hook Form & Zod
* **UI Components:** Shadcn UI + Framer Motion (micro-animations)

---

## 📋 Prerequisites
Before running the application, make sure you have the following installed on your machine:
1. **Node.js:** Version 18.0.0 or higher.
   * *Verify by running in terminal:* `node -v`
   * *Download if needed:* [nodejs.org](https://nodejs.org/)
2. **Git** (optional, for code management).

---

## ⚡ Step-by-Step Installation & Setup

### Step 1: Open the Project in your Terminal
Open your terminal (PowerShell on Windows, terminal on macOS/Linux) and navigate to the project directory:
```bash
cd "c:\Users\nanep\OneDrive\Documents\IdeaForge App\ideaforge"
```

### Step 2: Configure Environment Variables
You need an environment file to store secrets, database URLs, and API tokens.
1. Copy the `.env.example` file and name it `.env` in the root of the project:
   * **Windows (PowerShell):** `copy .env.example .env`
   * **Windows (Command Prompt):** `copy .env.example .env`
   * **macOS/Linux:** `cp .env.example .env`
2. Open the newly created `.env` file in your text editor (VS Code, Notepad, etc.).
3. Configure the following variables:

#### A. Database Setup (Supabase)
We use **Supabase** (a powerful open-source Firebase alternative) for our PostgreSQL database:
1. Go to [https://supabase.com/](https://supabase.com/) and sign in/sign up.
2. Click **New Project** and choose an organization and name (e.g. `ideaforge`). Create a secure database password and save it securely.
3. Once the project is provisioned, go to **Project Settings -> Database**.
4. Scroll down to **Connection String** and select **URI**. You will need two strings:
   * **Transaction Pooler (Port 6543):** Check the "Use connection pooling" box (if available) to get the pooled URL.
   * **Session URL (Port 5432):** Uncheck the pooling box to get the direct URL.
5. In your `.env` file, replace the placeholders with your actual connection strings, replacing `[YOUR-PASSWORD]` with the password you created:
   ```env
   DATABASE_URL="postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres"
   ```

#### B. Authentication Secret (`AUTH_SECRET`)
NextAuth uses this string to encrypt secure sessions and cookies:
1. Generate a secure secret key by running:
   ```bash
   npx auth secret
   ```
2. Copy the outputted token and paste it into your `.env`:
   ```env
   AUTH_SECRET="your-generated-secret"
   ```
   *(If you are offline, you can use any secure 32-character string, e.g., `secret_key_ideaforge_2026_super_secure_random`)*

#### C. NextAuth URL (`NEXTAUTH_URL`)
Set this to your local development address:
```env
NEXTAUTH_URL="http://localhost:3000"
```

#### D. Uploadthing Credentials (`UPLOADTHING_SECRET` & `UPLOADTHING_APP_ID`)
Used for project screenshot uploads. You can sign up at [https://uploadthing.com/](https://uploadthing.com/) and grab your API keys.
* *Note:* You can leave these blank during initial testing; the application will fall back to beautiful, randomly generated placeholder illustrations for projects!

---

### Step 3: Install Dependencies
Run the following command in your terminal to install all required libraries:
```bash
npm install
```
*This installs React 19, Next.js 16, Prisma Client, Tailwind CSS v4, Lucide icons, and chart utilities. It will take 1-2 minutes depending on connection speeds.*

---

### Step 4: Initialize and Seed the Database
IdeaForge comes equipped with a comprehensive **seeding script** that generates 1 Admin, 5 Recruiters, 20 Students, 15 Projects, 10 Ideas, and multiple interactions (shortlists, messages, notifications) to populate your dashboards.

1. **Generate the Prisma client:**
   ```bash
   npx prisma generate
   ```
2. **Push the database tables (creates your Postgres schema instantly):**
   ```bash
   npx prisma db push
   ```
3. **Populate the database with the seed data:**
   ```bash
   npx prisma db seed
   ```
   *You should see:*
   ```text
   🌱 Starting seed...
   ✅ Seed completed!
      👤 1 Admin, 5 Recruiters, 20 Students
      📁 15 Projects, 💡 10 Ideas
      🔔 9 Notifications, 📨 3 Outreach messages
   ```

---

### Step 5: Start the Development Server
You are now ready to run the app locally!
```bash
npm run dev
```
Open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🕹️ Testing the App (Scenario-by-Scenario Guide)

All seeded accounts share the default password: **`password123`**

### Scenario A: The Student (Arjun Mehta)
1. Open [http://localhost:3000](http://localhost:3000) and click **Sign In**.
2. Log in with:
   * **Email:** `arjun@student.iitb.ac.in`
   * **Password:** `password123`
3. **Explore Dashboard:** Observe profile completeness (IIT Bombay, Year 3, ML/AI focus), profile views, and quick action tiles.
4. **Manage Projects & Ideas:**
   * Go to **Projects** on the sidebar. View your primary project "EduSync — AI-Powered Learning Platform", with impact metrics (2400 users, 12 universities) and contribution splits.
   * Click **New Project** to add a new project and make it public.
   * Go to **Ideas**. See your "AI-Powered Mental Health Companion" proposal.
5. **Team Collaboration:**
   * Go to **Teams**. You will see a pending request from **Sneha Reddy** to join "EduSync" with a custom message. Click **Accept** to dynamically add her to your team roster!
6. **View Notifications:**
   * Click **Notifications** in the sidebar. See notifications for recruiters shortlisting your profile and viewing your projects.

---

### Scenario B: The Recruiter (Sarah Chen from Google)
1. Sign out of Arjun's account.
2. Sign in with:
   * **Email:** `sarah@google.com`
   * **Password:** `password123`
3. **Analyze Dashboard:** See overall hiring metrics, student domain distributions (Full Stack, Backend, ML/AI, Web3), and shortlisted list.
4. **Talent Discovery:**
   * Click **Discover** or browse students.
   * Use filters on the left: Select **College: IIT Bombay**, **Domain: ML/AI**, or search for **React** in skills.
   * Click **View Profile** on **Arjun Mehta**. Review his projects, GitHub link, looking-for terms, and availability badge.
5. **Shortlist and outreach:**
   * Click **Shortlist** on Arjun's profile. Add custom recruiter notes: `Excellent candidate. Strong Next.js + ML skillset. Setup technical interview.`
   * Click **Send Outreach**. Compose a message offering a Software Engineering Internship role at Google and send it!

---

### Scenario C: The Admin (Alex Admin)
1. Sign out of Sarah's account.
2. Sign in with:
   * **Email:** `admin@ideaforge.dev`
   * **Password:** `password123`
3. **System Analytics:** View system metrics (Total Students, Recruiters, Projects, Ideas, Flagged items) and interactive charts showing project structures and user roles.
4. **Content Moderation:**
   * Go to **Moderation**. Inspect uploaded projects and ideas. Approve, flag, or reject submissions to keep the platform professional.
5. **Handle Reports:**
   * Go to **Reports**. See a pending report filed against "DeFi Lending Protocol" alleging false metrics.
   * Click **Resolve** or **Dismiss** and enter an administrative note describing the investigation.

---

### Scenario D: Create a Brand New Account
1. Log out.
2. Click **Get Started** on the Landing Page.
3. Fill out the registration form. Select your role as either **Student** or **Recruiter**.
4. Log in and initialize your profile:
   * **Student:** Set your bio, university, add tags, and upload your project.
   * **Recruiter:** Input your company details, job description tags, and explore student projects!

---

## 🛡️ Troubleshooting
* **Database Connection Issues:** Make sure your Neon PostgreSQL database has IP restriction disabled (by default, free Neon DB is open to all IPs, but check if you are on a restricted VPN). Make sure the connection string in your `.env` contains `?sslmode=require`.
* **Prisma Client Missing:** If you see a prisma client import error, run `npx prisma generate` in your terminal.
* **Authentication Failures:** NextAuth requires a secure key. Make sure `AUTH_SECRET` is defined in `.env` and is not empty. If NextAuth redirects incorrectly, double check that `NEXTAUTH_URL` is set to `http://localhost:3000`.

---
*Created with ❤️ for IdeaForge Developers.*
