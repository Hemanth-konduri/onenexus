import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { InquiryProvider } from "@/context/InquiryContext";
import FloatingInquiryBar from "@/components/FloatingInquiryBar";
import FloatingActionHub from "@/components/FloatingActionHub";
import SmoothScroll from "@/components/SmoothScroll";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <InquiryProvider>
      <SmoothScroll />
      <Component {...pageProps} />
      <FloatingInquiryBar />
      <FloatingActionHub />
    </InquiryProvider>
  );
}


