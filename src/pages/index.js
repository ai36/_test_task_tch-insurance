import Head from "next/head";
import { Footer, Hero, Reviews } from "@/components";

export default function Home() {
  return (
    <>
      <Head>
        <title>Save your money | Civil Car Policy</title>
      </Head>
      <main>
        <Hero />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
