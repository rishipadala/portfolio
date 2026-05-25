import './globals.css';

export const metadata = {
  title: 'Rishi Padala — Java Developer & Full-Stack Engineer',
  description: 'Portfolio of Rishi Padala — Java Full-Stack Developer, published researcher, and final-year Computer Engineering student. Building systems that scale.',
  keywords: ['Rishi Padala', 'Java Developer', 'Full-Stack Engineer', 'Spring Boot', 'React', 'Next.js'],
  authors: [{ name: 'Rishi Padala' }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Space+Grotesk:wght@300..700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
