import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'ScrollMagic ♥ Demo',
  description: 'ScrollMagic - The javascript library for magical scroll interactions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="shortcut icon" href="/assets/img/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon-precomposed.png" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,700,400italic|Roboto+Condensed:400,300,700" />
        <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.3.0/css/font-awesome.min.css" />
        <link rel="stylesheet" href="/assets/css/normalize.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/demo.css" />
        
        {/* Classic Scripts */}
        <Script src="/assets/js/lib/greensock/TweenMax.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/lib/greensock/plugins/ScrollToPlugin.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/lib/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/lib/modernizr.custom.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/lib/iscroll-probe.js" strategy="beforeInteractive" />
        <Script src="/scrollmagic/minified/ScrollMagic.min.js" strategy="beforeInteractive" />
        <Script src="/scrollmagic/minified/plugins/animation.gsap.min.js" strategy="beforeInteractive" />
        <Script src="/scrollmagic/minified/plugins/debug.addIndicators.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/demo.js" strategy="beforeInteractive" />
      </head>
      <body>
        {children}
        <Script src="/assets/js/tracking.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
