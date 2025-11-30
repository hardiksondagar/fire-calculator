# FIRE Timeline Calculator

A web application that calculates the minimum number of years you need to work before achieving Financial Independence, Retire Early (FIRE).

## Features

- **Smart Solver Algorithm**: Year-by-year simulation to find optimal retirement timeline
- **Two Modes**:
  - Simple mode with single inflation rate
  - Advanced mode with expense categories (Household, Medical, Travel)
- **Interactive Visualizations**:
  - Corpus trajectory chart showing working vs retired phases
  - Year-by-year breakdown table
- **Indian Currency Support**: Formatted in lakhs and crores (₹2.00 Cr)
- **Dark Mode UI**: Modern, accessible interface built with shadcn/ui

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20+ (recommended) or 18+
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/how-long-i-have-to-work.git
cd how-long-i-have-to-work
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deployment

### GitHub Pages

This project is configured for automatic deployment to GitHub Pages:

1. Push your code to the `main` branch
2. Go to your repository Settings → Pages
3. Under "Build and deployment", select "GitHub Actions"
4. The workflow will automatically build and deploy on every push to `main`

Your app will be available at: `https://YOUR_USERNAME.github.io/how-long-i-have-to-work/`

## How It Works

The calculator uses a solver algorithm to find the minimum working years:

1. **Simulation**: For each potential working duration (0-50 years), it simulates year-by-year:
   - During working years: Grows corpus with ROI, adds savings (income - expenses), inflates income
   - During retirement: Grows corpus with ROI, subtracts expenses
   - Inflates expenses each year based on mode (simple or category-wise)

2. **Solution**: Returns the first duration where final corpus at life expectancy > 0

3. **Visualization**: Displays the optimal timeline with detailed breakdown and charts

## Default Assumptions

- Current Age: 35
- Life Expectancy: 85
- Current Corpus: ₹2,00,00,000 (2 Crores)
- Annual Income: ₹80,00,000 (80 Lakhs)
- Monthly Expenses: ₹1,00,000 (1 Lakh)
- ROI: 9%
- Inflation: 6%
- Income Growth: 6%

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
