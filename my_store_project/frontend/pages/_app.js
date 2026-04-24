import Head from 'next/head';
import { Cormorant_Garamond, Inter } from 'next/font/google';

import Layout from '../components/Layout';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['500', '600', '700'],
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${inter.variable} ${cormorant.variable}`}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
