# 💔 Heartbreaker

A modern dark-themed React app that provides brutally honest relationship insights and flirting advice using AI.

## Features

- 🌙 **Dark Theme with Neon Effects**: Modern dark interface with glowing neon accents
- 🌹 **Animated Rose Background**: Floating roses with glow effects for that romantic-but-edgy vibe
- 📝 **Comprehensive Form**: Collects detailed relationship information including:
  - Current relationship status
  - Last heartbreak timing
  - Number of best friends
  - Biggest red flags (text input)
  - Longest relationship duration
- 🤖 **AI-Powered Analysis**: Uses OpenRouter API with Trinity model for personalized roasts
- 🔥 **Pulsing Roast Button**: Eye-catching animated button to trigger the analysis
- 💘 **Flirting Skills Advice**: Actionable suggestions to improve dating prospects

## Tech Stack

- **React 18** with Vite for fast development
- **Modern CSS** with custom animations and gradients
- **OpenRouter API** integration with arcee-ai/trinity-large-preview model
- **Responsive Design** that works on all devices

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd heartbreaker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Usage

1. Fill out the relationship questionnaire honestly
2. Click the "🔥 ROAST ME 🔥" button
3. Receive your brutal roast and flirting advice
4. Use the insights to improve your dating game!

## API Configuration

The app uses OpenRouter API with the following configuration:
- **Model**: arcee-ai/trinity-large-preview (free tier)
- **API Key**: Integrated in the application
- **Endpoint**: https://openrouter.ai/api/v1/chat/completions

## Styling Features

- **Neon Color Palette**: Pink, purple, blue, and cyan accents
- **Glassmorphism Effects**: Frosted glass card designs
- **Smooth Animations**: Fade-ins, slides, and pulsing effects
- **Responsive Layout**: Mobile-first design approach
- **Custom Typography**: Orbitron and Space Grotesk fonts

## Build & Deploy

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

---

💔 *Get roasted, get better, get dating!* 💔
