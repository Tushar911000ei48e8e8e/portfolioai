import './globals.css'

export const metadata = {
  title: 'PortfolioAI — Build Your Portfolio in Minutes',
  description: 'AI-powered portfolio builder for freelancers and creators',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="noise">{children}</body>
    </html>
  )
}
