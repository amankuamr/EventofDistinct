'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PreloaderHandler from '@/components/PreloaderHandler'

export default function Team() {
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
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="page-title text-center">
                <h1>Our Team</h1>
                <ul className="breadcrumbs-link">
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/about">About Us</Link></li>
                  <li className="active">Our Team</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-area team-area-v1 pt-130 pb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="section-title text-center mb-55 wow fadeInUp">
                <span className="sub-title st-one">Meet Our Team</span>
                <h2>Experience Team Members</h2>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="team-item mb-40 wow fadeInUp" data-wow-delay=".2s" style={{textAlign: 'center'}}>
                <div className="img-holder" style={{borderRadius: '50%', width: '250px', height: '250px', margin: '0 auto', overflow: 'hidden'}}>
                  <Image src="/images/PAWAN bansal.jpg" alt="Pawan Bansal" width={250} height={250} style={{objectFit: 'cover', width: '100%', height: '100%'}} />
                </div>
                <div className="text" style={{marginTop: '25px', textAlign: 'center', width: '100%'}}>
                  <h4 className="title" style={{margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', lineHeight: '1.3', color: '#333', textAlign: 'center'}}>
                    <Link href="/team-details" style={{textDecoration: 'none', color: 'inherit'}}>Pawan Bansal</Link>
                  </h4>
                  <p className="position" style={{margin: 0, color: '#666', fontSize: '15px', fontWeight: '400', textAlign: 'center'}}>COO</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="team-item mb-40 wow fadeInUp" data-wow-delay=".3s" style={{textAlign: 'center'}}>
                <div className="img-holder" style={{borderRadius: '50%', width: '250px', height: '250px', margin: '0 auto', overflow: 'hidden'}}>
                  <Image src="/images/AJIT GROVER.png" alt="Ajit Grover" width={250} height={250} style={{objectFit: 'cover', width: '100%', height: '100%'}} />
                </div>
                <div className="text" style={{marginTop: '25px', textAlign: 'center', width: '100%'}}>
                  <h4 className="title" style={{margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', lineHeight: '1.3', color: '#333', textAlign: 'center'}}>
                    <Link href="/team-details" style={{textDecoration: 'none', color: 'inherit'}}>Ajit Grover</Link>
                  </h4>
                  <p className="position" style={{margin: 0, color: '#666', fontSize: '15px', fontWeight: '400', textAlign: 'center'}}>Senior Manager</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="team-item mb-40 wow fadeInUp" data-wow-delay=".4s" style={{textAlign: 'center'}}>
                <div className="img-holder" style={{borderRadius: '50%', width: '250px', height: '250px', margin: '0 auto', overflow: 'hidden'}}>
                  <Image src="/images/ARVIND KHANA.jpg" alt="Arvind Khana" width={250} height={250} style={{objectFit: 'cover', width: '100%', height: '100%'}} />
                </div>
                <div className="text" style={{marginTop: '25px', textAlign: 'center', width: '100%'}}>
                  <h4 className="title" style={{margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', lineHeight: '1.3', color: '#333', textAlign: 'center'}}>
                    <Link href="/team-details" style={{textDecoration: 'none', color: 'inherit'}}>Arvind Khana</Link>
                  </h4>
                  <p className="position" style={{margin: 0, color: '#666', fontSize: '15px', fontWeight: '400', textAlign: 'center'}}>Manager</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="team-item mb-40 wow fadeInUp" data-wow-delay=".5s" style={{textAlign: 'center'}}>
                <div className="img-holder" style={{borderRadius: '50%', width: '250px', height: '250px', margin: '0 auto', overflow: 'hidden'}}>
                  <Image src="/images/binoy mathew.jpg" alt="Binoy Mathew" width={250} height={250} style={{objectFit: 'cover', width: '100%', height: '100%'}} />
                </div>
                <div className="text" style={{marginTop: '25px', textAlign: 'center', width: '100%'}}>
                  <h4 className="title" style={{margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', lineHeight: '1.3', color: '#333', textAlign: 'center'}}>
                    <Link href="/team-details" style={{textDecoration: 'none', color: 'inherit'}}>Binoy Mathew</Link>
                  </h4>
                  <p className="position" style={{margin: 0, color: '#666', fontSize: '15px', fontWeight: '400', textAlign: 'center'}}>Team Lead</p>
                </div>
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