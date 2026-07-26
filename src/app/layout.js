import './globals.css';

export const metadata = {
  title: 'Rishi Padala — Java Developer & Backend Software Engineer',
  description: 'Portfolio of Rishi Padala — Java Developer specializing in Spring Boot, backend systems, and API architecture. Final-year Computer Engineering student with 3 live deployed products and a paper published in IRJET engineering journal.',
  keywords: ['Rishi Padala', 'Java Developer', 'Backend Engineer', 'Spring Boot', 'Spring Security', 'Kafka', 'Redis', 'MongoDB'],
  authors: [{ name: 'Rishi Padala' }],
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Space+Grotesk:wght@300..700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
