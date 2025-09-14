import "@/styles/globals.css";
import type { AppProps } from "next/app";
import {ThemeProvider} from "next-themes";
import Head from "next/head";

// export default function App({ Component, pageProps }: AppProps) {
//   return <Component {...pageProps} />;
// }
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Oryva - Democratizing Capital Growth with AI</title>
        <meta
          name="description"
          content="Oryva is a fintech startup focused on democratizing capital growth through AI-driven automated trading systems. We aim to provide an accessible, ethical, and transparent platform for users to grow their capital, with a core mission to generate profits that fund humanitarian causes — starting with children in war zones and developing countries."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
}
