import type { Metadata } from "next";
import ThemeProvider from "@/theme";
import NextTopLoader from 'nextjs-toploader';

import MainLayout from "@/components/MainLayout";
import './global.css';
import 'react-toastify/dist/ReactToastify.css';
// import 
export const metadata: Metadata = {
  title: "BlitzDay.Ai",
  description: "BlitzDay.AI gives live recommendations based on Customer’s questions, enabling reps to tailor their pitch dynamically and close more deals",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/config/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/config/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/config/favicon-16x16.png" />
        <link rel="manifest" href="/config/site.webmanifest" />
        <link rel="mask-icon" href="/config/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#5D22FE" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body>
        <NextTopLoader
          showSpinner={true}
          // color="#5D22FE"
          zIndex={999999}
        />
        <ThemeProvider>
          <MainLayout>
            {children}
          </MainLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
