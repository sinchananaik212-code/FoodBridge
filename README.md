# FoodBridge
Connects food donors, verified NGOs and volunteers. Gemini AI recognises food photos and explains recommendations; a Rescue Priority Score ranks urgent donations.
Stack: Next.js App Router, React Context, Tailwind CSS, Recharts, Gemini.

## Run
    npm install
    copy .env.example .env.local     (paste your Gemini key)
    npm run dev                      (http://localhost:3000)
Check with `npm run lint` and `npm run build`. The app works without a key; only the AI buttons need it.

## Try the flow (use 4 sign-ins: sign out between them)
1. Sign in as a receiver, tick needs. 2. Sign in as admin, verify the receiver. 3. Donor posts food. 4. Receiver requests it. 5. Donor accepts and reads the pickup OTP. 6. Volunteer accepts and enters pickup OTP, then the receiver's delivery OTP. 7. Admin sees analytics.

## Storage and security
Demo mode: data and sign-in live in your browser (localStorage); there are no passwords, and anyone can choose the admin role. `/api/data/{users|donations}` has GET, POST, PATCH and DELETE over a shared temporary in-memory copy, so do not enter private information on a public deployment. `schema.sql` is the planned Supabase design.

## GitHub
    git init
    git add .
    git commit -m "FoodBridge"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/foodbridge.git
    git push -u origin main
Create the empty repository on github.com first. `.env.local` is git-ignored.

## Vercel
vercel.com, Add New Project, import the repo, add GEMINI_API_KEY and GEMINI_MODEL under Environment Variables, Deploy.

## Screenshots
Landing, login, donor form after AI photo fill, donor list with OTP, receiver list with rescue scores, volunteer OTP step, admin charts, mobile view.

## Requirement map
Components and props: components/ui.jsx. Hooks and Context: context/AppContext.jsx (createContext, Provider, useContext). Controlled forms and validation: Form, login. Routing: app/. Tailwind: all pages. REST and Fetch: app/api and AppContext. CRUD: donations and users. AI: app/api/ai/route.js. Loading, error and empty states: donor, receiver.
