import './globals.css'

export const metadata = {
  title: 'My 3D Portfolio',
  description: 'A stunning 3D portfolio built with Next.js and Three.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}