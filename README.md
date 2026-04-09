# Refuge — Donations Platform for Displaced People

A complete, production-ready frontend for a humanitarian donations platform. Built with React + Vite + TypeScript + TailwindCSS.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Opens at **http://localhost:5173**

---

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Donor | sarah@example.com | password123 |
| Recipient | omar@example.com | password123 |

---

## 📁 Project Structure

```
src/
├── context/
│   ├── AuthContext.tsx          # Auth state: login, signup, logout
│   └── DonationsContext.tsx     # Donation CRUD + filters
├── layouts/
│   ├── RootLayout.tsx           # Navbar + Footer wrapper
│   └── AuthLayout.tsx           # Bare layout for auth pages
├── pages/
│   ├── LoginPage.tsx            # Sign in with email/password + Google
│   ├── SignupPage.tsx           # 2-step signup: role → details
│   ├── HomePage.tsx             # Hero, categories, featured, testimonials
│   ├── DonorDashboard.tsx       # Manage donations (add/edit/delete)
│   ├── RecipientDashboard.tsx   # Browse & filter all donations
│   ├── DonationForm.tsx         # Add/Edit donation form
│   ├── DonationDetails.tsx      # Full detail + request + contact
│   └── NotFound.tsx             # 404 page
├── components/
│   ├── layout/Navbar.tsx        # Responsive + auth-aware (avatar/logout)
│   ├── layout/Footer.tsx
│   ├── ui/DonationCard.tsx
│   ├── ui/SearchFilter.tsx
│   └── ui/Modal.tsx
├── routes/
│   └── AppRouter.tsx            # React Router v6 config
├── types/index.ts               # All TypeScript types incl. AuthUser
└── data/mockData.ts             # 11 mock donations
```

---

## 🗺️ Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/login` | Login |
| `/signup` | Sign Up (2-step with role select) |
| `/browse` | Browse Aid |
| `/donor` | Donor Dashboard |
| `/add` | Add Donation |
| `/edit/:id` | Edit Donation |
| `/donation/:id` | Donation Details |

---

## 🎨 Design

- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Palette**: Teal primary, stone neutrals, warm accents
- **Auth pages**: Split-screen with decorative sidebar + form panel
- **Signup**: 2-step flow — role card selection → personal details
- **Navbar**: Shows avatar + dropdown when authenticated, Sign in/Get started when not

---

## 🔌 Connect to FastAPI + MongoDB

All auth flows through `AuthContext.tsx`. Replace the mock logic with real API calls:

```ts
const login = async (creds) => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(creds),
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  if (res.ok) setUser(data.user);
  return { success: res.ok, error: data.detail };
};
```
