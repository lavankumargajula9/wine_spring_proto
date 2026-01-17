export const metadata = {
  title: 'Wine Spring | Fine Wines & Spirits | Tribeca NYC',
  description: 'Premium wines and spirits at 80 Varick Street, Tribeca',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, padding: 0, background: '#0a0a0a', color: '#fff' }}>{children}</body>
    </html>
  )
}
