# 🏙️ NagarMitra — Civic Portal

**NagarMitra** (meaning *City Friend* in Hindi) is a modern, responsive civic engagement web application that empowers citizens to interact with their local municipal administration.

## ✨ Features

- 🏠 **Home Page** — Animated hero section, city statistics, and key service highlights
- 📝 **Report an Issue** — Citizens can report civic issues (potholes, water leaks, broken lights, etc.) with geo-location support via an interactive Leaflet map
- 🌐 **Community Feed** — Browse and upvote community-reported issues in real time
- 👤 **User Auth** — Login & Registration pages with validation
- 📋 **Profile Page** — View and manage your reported issues and account details
- 🛡️ **Admin Dashboard** — Admin panel to view, filter, and manage all reported issues
- ❓ **FAQs Page** — Frequently asked questions for citizen support
- ℹ️ **About Page** — Overview of the portal's mission and team

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 7 | Build tool & dev server |
| React Leaflet | Interactive maps |
| GSAP | Scroll animations |
| AOS | Animate-on-scroll effects |
| React Hot Toast | Toast notifications |
| Vanilla CSS | Styling (no UI framework) |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/NagarMitra.git

# Navigate into the project
cd NagarMitra

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
NagarMitra/
├── public/             # Static assets
├── src/
│   ├── assets/         # Images and media
│   ├── App.jsx         # Root component & routing
│   ├── main.jsx        # Entry point
│   ├── HomePage.jsx    # Landing page
│   ├── ReportIssue.jsx # Issue reporting form + map
│   ├── CommunityFeed.jsx # Issue feed & voting
│   ├── Admin.jsx       # Admin dashboard
│   ├── LoginPage.jsx   # Authentication
│   ├── RegisterPage.jsx
│   ├── ProfilePage.jsx
│   ├── AboutPage.jsx
│   ├── FAQsPage.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── index.html
├── vite.config.js
└── package.json
```

## 📄 License

MIT License — feel free to fork and build upon it.
