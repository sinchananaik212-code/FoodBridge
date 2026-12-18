# FoodBridge – AI-Powered Food Donation Platform

**Live Application:** https://food-bridge-vert-zeta.vercel.app/

**GitHub Repository:** https://github.com/sinchananaik212-code/FoodBridge

FoodBridge is an AI-powered food donation platform that connects food donors, verified NGOs, receivers, and volunteers. It aims to reduce food wastage by making surplus food redistribution easier, faster, and more efficient.

## Key Features

- **AI Food Recognition:** Uses Google Gemini AI to recognise food from uploaded images.
- **Rescue Priority Score:** Ranks donations based on urgency and other relevant factors.
- **AI Recommendations:** Explains why particular donations are recommended.
- **Donor Dashboard:** Allows donors to post and manage food donations.
- **Receiver Dashboard:** Helps receivers discover and request available food.
- **Volunteer Dashboard:** Supports food pickup and delivery coordination.
- **OTP Verification:** Uses OTP-based verification for pickup and delivery workflows.
- **Admin Dashboard:** Provides user management, donation monitoring, and analytics.
- **Responsive Interface:** Supports desktop and mobile screens.

## Technology Stack

- Next.js App Router
- React
- React Context API
- Tailwind CSS
- Recharts
- Google Gemini API
- JavaScript

## Installation and Setup

### Prerequisites
- Node.js and npm
- Google Gemini API key (optional, required for AI features)

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/sinchananaik212-code/FoodBridge.git
   ```

2. Navigate to the project folder:

   ```bash
   cd FoodBridge
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create the environment file:

   ```cmd
   copy .env.example .env.local
   ```

5. Add your Gemini API key to `.env.local`:

   ```env
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-flash-latest
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000 in your browser.

### Testing

Run the following commands:

```bash
npm run lint
npm run build
```

The application can run without a Gemini API key, but AI-powered features require one.

## Application Workflow

1. A receiver signs in and selects their food requirements.
2. The admin verifies the receiver.
3. A donor posts surplus food.
4. The receiver browses and requests a donation.
5. The donor accepts the request and provides a pickup OTP.
6. A volunteer accepts the task and verifies the pickup OTP.
7. The receiver's delivery OTP is verified.
8. The admin monitors donations and platform analytics.

## Storage and Security

**Current implementation: Demo mode**

- User sign-in and application data are stored in browser localStorage.
- The demo does not implement password-based authentication.
- Users can select the admin role in demo mode.
- The `/api/data/{users|donations}` endpoints use a temporary in-memory data store.
- Data is not guaranteed to persist across serverless deployments or different users.
- `schema.sql` contains the planned Supabase database design.

Do not use the current demo deployment to store private information or manage real food donations.

## Deployment

FoodBridge is deployed using Vercel.

**Live URL:** https://food-bridge-vert-zeta.vercel.app/

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Add the following environment variables:

   ```env
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-flash-latest
   ```

3. Deploy the application.

## Screenshots

Screenshots of the following application sections can be added here:

- Landing page
- Login page
- Donor dashboard with AI food recognition
- Donation list and pickup OTP
- Receiver dashboard with Rescue Priority Scores
- Volunteer dashboard with OTP verification
- Admin dashboard and analytics
- Mobile responsive interface

## Project Requirement Mapping

| Requirement | Implementation |
|---|---|
| Reusable components and props | `components/ui.jsx` |
| React Hooks and Context API | `context/AppContext.jsx` |
| Controlled forms and validation | Login and donation forms |
| Routing | `app/` |
| Styling | Tailwind CSS |
| REST API and Fetch | `app/api/` and AppContext |
| CRUD operations | Donations and users |
| AI integration | `app/api/ai/route.js` |
| Loading, error and empty states | Donor and receiver pages |
| Data visualisation | Recharts |

## Project Information

**Project Name:** FoodBridge  
**Category:** AI-Powered Web Application  
**Deployment:** Vercel  
**Source Code:** GitHub

