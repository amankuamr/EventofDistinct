import type { Metadata } from "next";
import Script from 'next/script'
import '../styles/all.min.css'
import '../styles/default.css'
import '../styles/style.css'
import '../styles/responsive.css'
import '../styles/animate.css'
import '../styles/bootstrap.min.css'
import '../styles/flaticon.css'
import '../styles/magnific-popup.css'
import '../styles/nice-select.css'
import '../styles/slick.css'

export const metadata: Metadata = {
  title: 'Jagran Solutions',
  description: "India's youngest, most awarded brand activation agency delivering end-to-end expert marketing solutions across events, media, retail & rural sectors.",
  keywords: 'Brand Activation, Marketing Agency, Events, Conferences, Exhibitions, Shopper Marketing, Retail Marketing, Integrated Campaigns, Rural Marketing, Creative Services, Public Health Programs, Below the line marketing',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/images/logo.png" type="image/png" />
      </head>
      <body>
        {children}
        
        {/* JavaScript files */}
        <Script src="/js/jquery-3.6.0.min.js" strategy="beforeInteractive" />
        <Script src="/js/popper.min.js" strategy="afterInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />
        <Script src="/js/slick.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/js/isotope.min.js" strategy="afterInteractive" />
        <Script src="/js/imagesloaded.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.counterup.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.waypoints.js" strategy="afterInteractive" />
        <Script src="/js/jquery.nice-select.min.js" strategy="afterInteractive" />
        <Script src="/js/wow.min.js" strategy="afterInteractive" />
        <Script src="/js/parallax.min.js" strategy="afterInteractive" />
        <Script src="/js/theme.js" strategy="afterInteractive" />
        
        <Script id="preloader-handler" strategy="afterInteractive">
          {`
            // Hide preloader after page loads
            window.addEventListener('load', function() {
              const preloader = document.querySelector('.preloader');
              if (preloader) {
                preloader.style.display = 'none';
              }
            });
            
            // Fallback: Hide preloader after 3 seconds
            setTimeout(function() {
              const preloader = document.querySelector('.preloader');
              if (preloader) {
                preloader.style.display = 'none';
              }
            }, 3000);
          `}
        </Script>
        
        <Script id="external-links" strategy="afterInteractive">
          {`
            // Run this after the page loads
            document.addEventListener("DOMContentLoaded", function () {
                // Get current domain
                const currentHost = location.hostname;
            
                // Loop through all anchor tags
                document.querySelectorAll('a[href]').forEach(function (link) {
                const linkHost = new URL(link.href).hostname;
            
                // Check if it's an external link
                if (linkHost !== currentHost) {
                    link.setAttribute('target', '_blank');
                    link.setAttribute('rel', 'noopener noreferrer'); // recommended for security
                }
                });
            });
          `}
        </Script>
      </body>
    </html>
  );
}
