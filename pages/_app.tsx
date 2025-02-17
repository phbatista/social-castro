import type { AppProps } from "next/app";
import "../styles/globals.css"; // Se não existir essa pasta, podemos criar depois

export default function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}