import './globals.css';

export const metadata = {
  title: 'Voxly | AI Voice Agents That Never Sleep',
  description: 'Voxly answers, qualifies, books, and follows up on every call with human-like AI voice agents, in 40+ languages, around the clock.',
  openGraph: { title: 'Voxly | AI Voice Agents That Never Sleep', description: 'Voxly answers, qualifies, books, and follows up on every call with human-like AI voice agents, in 40+ languages, around the clock.', type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href='https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Outfit:wght@300;400;500;600;700&display=swap' rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
