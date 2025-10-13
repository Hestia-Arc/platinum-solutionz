import MainLayout from "@/app/(main)/_components/main-layout";
import SimpleLayout from "@/app/(portfolio)/_components/no-nav-layout";
import "@/styles/globals.css";
import "@/styles/layout.css";
import "@/pages/projects/style.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const path = router.pathname;

  const simpleLayoutPaths = ["/projects", "/experience"];

  const mainLayoutPaths = ["/", "/about", "/resources"];
  interface LayoutProps {
    children: React.ReactNode;
  }

  type LayoutComponent = React.ComponentType<LayoutProps>;

  const getLayout = (path: string): LayoutComponent => {
    if (simpleLayoutPaths.includes(path)) {
      return SimpleLayout;
    }
    if (mainLayoutPaths.includes(path)) {
      return MainLayout;
    }
    return MainLayout;
  };

  const Layout = getLayout(path);

  return (
    <>
      {/* <Head>
        <title>Esther&apos;s Portfolio </title>
        <meta name="description" content="Your description" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Script id="gtm" strategy="afterInteractive">
        {`
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-W2JL8NJS');
      `}
      </Script> */}
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
