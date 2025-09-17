import Head from "next/head"
import "@/styles/globals.css"
import localFont from "next/font/local"

const helvetica = localFont({
  src: [
    {
      path: "../assets/fonts/helvetica_regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/helvetica_bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-helvetica",
  display: "swap",
})

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
      </Head>
      <div style={helvetica.style}>
        <Component {...pageProps} />
      </div>
    </>
  )
}