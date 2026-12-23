import type { Metadata } from 'next';
import StyledComponentsRegistry from '../lib/registry';
import GlobalStyles from './components/GlobalStyles';

import '@fontsource/open-sans';
import '@fontsource/montserrat/700.css';
import 'normalize.css';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | Coca-Cola Coliseum',
    default: 'Coca-Cola Coliseum Online Menu',
  },
  description: 'Coca-Cola Coliseum concession menu',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <GlobalStyles />
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
