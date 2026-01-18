# 🛡️ AetherGuard Labs

<div align="center">

**Defending Web3 in the Age of AI — One Contract, One Scan, One Insight at a Time**

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19.2-61dafb?style=for-the-badge&logo=react)](https://reactjs.org/)

[Live Demo](#) • [Documentation](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 🌟 Overview

AetherGuard Labs is a complete, immersive cyberpunk-themed website for a Web3 cybersecurity company. Built with cutting-edge technologies, this site features stunning holographic effects, liquid glass animations, and interactive 3D backgrounds that create an unforgettable user experience.

### ✨ Key Features

- 🎨 **Cyberpunk Design** - Holographic panels, liquid glass effects, neon glows, and glitch animations
- 🎬 **Interactive Animations** - Three.js backgrounds, particle networks, and Framer Motion animations
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop devices
- ⚡ **Performance Optimized** - Fast loading times and smooth animations
- 🔒 **Type-Safe** - Built with TypeScript for reliability
- 🎯 **SEO Ready** - Optimized metadata and structure

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/web3sec.git

# Navigate to the project directory
cd web3sec

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
# Create an optimized production build
npm run build

# Start the production server
npm start
```

---

## 📄 Pages

| Page | Description |
|------|-------------|
| 🏠 **Home** | Hero section, value propositions, research spotlight, live scan demo, statistics dashboard |
| ℹ️ **About** | Company story, mission, values, and team information |
| 🔬 **Research** | Deep dive into AI threat modeling, infiltration operations, research projects |
| 🛠️ **Products** | Consumer scanner and developer tools with detailed features |
| 🎓 **Training** | Free training academy with modules and live practice domains |
| 👨‍💻 **Developers** | API documentation, CI/CD integration, IDE plugins |
| 🏗️ **Architecture** | Technical architecture, system design, security & privacy |
| 🗺️ **Roadmap** | Past achievements, short-term, mid-term, and long-term goals |
| 💰 **Pricing** | Free, Developer, and Enterprise plans |
| 📝 **Blog** | Latest research, insights, and security updates |
| 📊 **Case Studies** | Real-world examples of security successes |
| 📧 **Contact** | Contact form and company information |

---

## 🛠️ Tech Stack

### Core Technologies

- **[Next.js 14+](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[React 19](https://reactjs.org/)** - UI library

### 3D & Animations

- **[Three.js](https://threejs.org/)** - 3D graphics library
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber)** - React renderer for Three.js
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[GSAP](https://greensock.com/gsap/)** - Advanced animations

### UI & Forms

- **[Lucide React](https://lucide.dev/)** - Icon library
- **[React Hook Form](https://react-hook-form.com/)** - Form management
- **[Zod](https://zod.dev/)** - Schema validation

### State Management

- **[Zustand](https://zustand-demo.pmnd.rs/)** - Lightweight state management

---

## 🎨 Design System

### Color Palette

```css
Primary:    #00F0FF  /* Electric Blue */
Secondary:  #FF00FF  /* Neon Magenta */
Accent:     #00FF41  /* Acid Green */
Background: #000000  /* Deep Black */
Surface:    #0A0E27  /* Dark Navy */
```

### Typography

- **Headings**: [Orbitron](https://fonts.google.com/specimen/Orbitron) - Modern sans-serif
- **Subheadings**: [Exo 2](https://fonts.google.com/specimen/Exo+2) - Futuristic font
- **Body**: [Inter](https://fonts.google.com/specimen/Inter) - Clean and readable

### Visual Effects

- **Holographic Panels** - Translucent panels with depth and mouse tracking
- **Liquid Glass** - Refractive glass surfaces with blur effects
- **Glitch Text** - Animated glitch text effects
- **Neon Glow** - Neon border and glow effects
- **Particle Networks** - Interactive particle network canvas
- **Circuit Grids** - Three.js powered circuit grid backgrounds

---

## 📁 Project Structure

```
web3sec/
├── app/                      # Next.js app router pages
│   ├── about/               # About page
│   ├── architecture/         # Technical architecture
│   ├── blog/                 # Blog listing
│   ├── case-studies/         # Case studies
│   ├── contact/              # Contact page
│   ├── developers/           # Developer resources
│   ├── pricing/              # Pricing plans
│   ├── products/             # Products & tools
│   ├── research/             # Research department
│   ├── roadmap/              # Company roadmap
│   ├── training/             # Training academy
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/               # React components
│   ├── ui/                   # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Container.tsx
│   ├── effects/              # Visual effect components
│   │   ├── GlitchText.tsx
│   │   ├── HolographicPanel.tsx
│   │   ├── LiquidGlass.tsx
│   │   └── NeonGlow.tsx
│   ├── backgrounds/          # Background animations
│   │   ├── CyberpunkBackground.tsx
│   │   └── ParticleNetwork.tsx
│   ├── animations/           # Animation components
│   │   └── ScanBeam.tsx
│   └── navigation/          # Navigation components
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/                      # Utilities and constants
│   ├── constants.ts          # App constants
│   └── utils.ts              # Utility functions
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## 🧩 Key Components

### Base Components

- **Button** - Customizable button with variants (primary, secondary, accent, ghost)
- **Card** - Glass-morphism card with holographic effects
- **Container** - Responsive container with max-width constraints

### Effect Components

- **HolographicPanel** - Interactive panels with mouse-tracking holographic effects
- **LiquidGlass** - Refractive glass surfaces with customizable blur
- **GlitchText** - Animated glitch text with intensity controls
- **NeonGlow** - Neon glow effects with pulse animations

### Background Components

- **CyberpunkBackground** - Three.js powered circuit grid with floating particles
- **ParticleNetwork** - Interactive particle network with connection lines

---

## 🚢 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/web3sec)

1. Push your code to GitHub
2. Import your repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

### Other Platforms

This Next.js app can be deployed on any platform that supports Node.js:

- **Netlify** - Configure build command: `npm run build` and publish directory: `.next`
- **AWS Amplify** - Connect your repository and auto-deploy
- **Railway** - One-click deployment from GitHub
- **Docker** - Build and deploy using the included Dockerfile

---

## 📝 Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Create production build
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is private and proprietary. All rights reserved.

---

## 👥 Team

Built with ❤️ by the AetherGuard Labs team

- **Security Researchers** - AI threat modeling and infiltration operations
- **Developers** - Building the tools that make Web3 safer
- **Designers** - Creating immersive cyberpunk experiences

---

## 🔗 Links

- **Website**: [aetherguardlabs.com](#)
- **Twitter**: [@aetherguardlabs](#)
- **LinkedIn**: [AetherGuard Labs](#)
- **GitHub**: [@aetherguardlabs](#)
- **Discord**: [Join our community](#)

---

<div align="center">

**Made with ⚡ by AetherGuard Labs**

[⬆ Back to Top](#-aetherguard-labs)

</div>
