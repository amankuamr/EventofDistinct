'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PreloaderHandler from '@/components/PreloaderHandler'

export default function About() {
  return (
    <>
      <PreloaderHandler />
      
      {/* Preloader */}
      <div className="preloader">
        <div className="loader">
          <div className="pre-shadow"></div>
          <div className="pre-box"></div>
        </div>
      </div>

      {/* Offcanvas Panel */}
      <div className="offcanvas-panel">
        <div className="panel-overlay"></div>
        <div className="offcanvas-panel-inner">
          <div className="panel-logo">
            <Link href="/">
              <Image src="/images/logo.png" alt="Event Distinction" width={150} height={60} style={{objectFit: 'contain'}} />
            </Link>
          </div>
          <div className="about-us">
            <h5 className="panel-widget-title">About Us</h5>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempore
              ipsam alias quae cupiditate quas, neque eum magni impedit
              asperiores.
            </p>
          </div>
          <div className="contact-us">
            <h5 className="panel-widget-title">Contact Us</h5>
            <ul>
              <li>
                <i className="fal fa-map-marker-alt"></i>
                121 King St, Melbourne VIC 3000, Australia.
              </li>
              <li>
                <i className="fal fa-envelope-open"></i>
                <a href="mailto:hello@barky.com" target="_blank" rel="noopener noreferrer"> hello@barky.com</a>
                <a href="mailto:info@barky.com" target="_blank" rel="noopener noreferrer">info@barky.com</a>
              </li>
              <li>
                <i className="fal fa-phone"></i>
                <a href="tel:(312)-895-9800" target="_blank" rel="noopener noreferrer">(312) 895-9800</a>
                <a href="tel:(312)-895-9888" target="_blank" rel="noopener noreferrer">(312) 895-9888</a>
              </li>
            </ul>
          </div>
          <a href="#" className="panel-close"><i className="fal fa-times"></i></a>
        </div>
      </div>

      {/* Header Section */}
      <Header />

      {/* Social Bar */}
      <div className="social-bar">
        <a href="https://www.instagram.com/jagransolutions_/" target="_blank" className="social-icon instagram" rel="noopener noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://www.facebook.com/Jagransolutions" target="_blank" className="social-icon facebook" rel="noopener noreferrer">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="https://x.com/Jagransolution_" target="_blank" className="social-icon twitter" rel="noopener noreferrer">
          <i className="fab fa-x-twitter"></i>
        </a>
        <a href="https://www.linkedin.com/company/jagran-solutions-a-unit-of-jpl-/" target="_blank" className="social-icon linkedin" rel="noopener noreferrer">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="https://www.youtube.com/@JagranSolution" target="_blank" className="social-icon youtube" rel="noopener noreferrer">
          <i className="fab fa-youtube"></i>
        </a>
      </div>

      {/* Page Banner */}
      <section className="page-banner bg_cover position-relative z-1">
        <div className="shape shape-one scene">
          <span data-depth="1">
            <Image src="/images/shape-1.png" alt="" width={50} height={50} />
          </span>
        </div>
        <div className="shape shape-two scene">
          <span data-depth="2">
            <Image src="/images/shape-2.png" alt="" width={50} height={50} />
          </span>
        </div>
        <div className="shape shape-three scene">
          <span data-depth="3">
            <Image src="/images/shape-3.png" alt="" width={50} height={50} />
          </span>
        </div>
        <div className="shape shape-four scene">
          <span data-depth="4">
            <Image src="/images/shape-2.png" alt="" width={50} height={50} />
          </span>
        </div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="page-title">
                <h1>About Us</h1>
                <ul className="breadcrumbs-link">
                  <li><Link href="/">Home</Link></li>
                  <li className="active">About Us</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="page-banner-img">
                <iframe 
                  width="560" 
                  height="315" 
                  src="https://www.youtube.com/embed/rJ5U4FWEhJs" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-area about-area-v3 pt-150 pb-50">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="img-holder wow fadeInLeft" style={{marginLeft: 0, padding: '20% 0%'}}>
                <Image src="/images/reception_JS.jpg" alt="Jagran Solutions Office" width={500} height={400} style={{width: '500px'}} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">About Us</span>
                </div>
                <p>
                  A part of Jagran Prakashan Ltd., we deliver comprehensive
                  experiential marketing solutions that connect with audiences
                  through an integrated approach. Whether it&apos;s on-ground events,
                  digital campaigns, PR, print, radio, mobile, outdoor, or
                  consumer-generated media, we create impactful and relevant brand
                  experiences. Our offerings are duplication-free, scalable, and
                  sustainable, designed to ignite buzz, drive engagement, capture
                  attention, and spark conversations. At the heart of it all are
                  innovative ideas that resonate across multiple touchpoints,
                  creating memorable and lasting impressions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Group Companies Section */}
      <section className="partners-area">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="section-title text-center mb-55 wow fadeInUp">
                <h2>Group Companies</h2>
              </div>
            </div>
          </div>
          <div className="partners-wrapper wow fadeInUp mb-50">
            <div>
              <div className="img-holder">
                <Link href="#">
                  <Image src="/images/group_companies.jpg" alt="Group Companies" width={1200} height={600} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Back to top */}
      <a href="#" className="back-to-top"><i className="far fa-angle-up"></i></a>
    </>
  )
}