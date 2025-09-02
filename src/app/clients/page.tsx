'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PreloaderHandler from '@/components/PreloaderHandler'

export default function Clients() {
  // Client logos with just names
  const clientLogos = [
    { 
      src: "/images/logo.png", 
      name: "Jagran Prakashan Ltd"
    },
    { 
      src: "/images/RedBull_2.jpg", 
      name: "Red Bull"
    },
    { 
      src: "/images/Fuji2.jpg", 
      name: "Fuji"
    },
    { 
      src: "/images/Event.jpg", 
      name: "Event Solutions"
    },
    { 
      src: "/images/Public Health_1.jpg", 
      name: "Health Initiative"
    },
    { 
      src: "/images/Public Health_2.jpg", 
      name: "Wellness Program"
    },
    { 
      src: "/images/Retail Marketing.JPG", 
      name: "Retail Partner"
    },
    { 
      src: "/images/Retail Marketing 2.JPG", 
      name: "Shopping Solutions"
    },
    { 
      src: "/images/Rural Marketing.png", 
      name: "Rural Connect"
    }
  ];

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
                <h1>Our Clients</h1>
                <ul className="breadcrumbs-link">
                  <li><Link href="/">Home</Link></li>
                  <li className="active">Clients</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="partners-area pt-130 pb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="section-title text-center mb-55 wow fadeInUp">
                <span className="sub-title st-one">Our Partners</span>
                <h2>Trusted by Leading Brands</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {clientLogos.map((client, index) => (
              <div key={index} className="col-lg-3 col-md-4 col-sm-6">
                <div className="client-logo-item mb-40 wow fadeInUp" data-wow-delay={`.${index + 1}s`}>
                  <div className="logo-wrapper">
                    <Image 
                      src={client.src} 
                      alt={client.name} 
                      width={200} 
                      height={120} 
                      style={{objectFit: 'contain', width: '100%', height: '120px'}}
                    />
                  </div>
                  <h5 className="client-name">{client.name}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Back to top */}
      <a href="#" className="back-to-top"><i className="far fa-angle-up"></i></a>

      <style jsx>{`
        .client-logo-item {
          text-align: center;
          padding: 20px;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0px 5px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }
        
        .client-logo-item:hover {
          transform: translateY(-3px);
          box-shadow: 0px 10px 30px rgba(0, 0, 0, 0.12);
        }
        
        .logo-wrapper {
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 120px;
        }
        
        .client-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin: 0;
          line-height: 1.3;
        }
        
        @media (max-width: 768px) {
          .client-logo-item {
            margin-bottom: 30px;
            padding: 15px;
          }
          
          .client-name {
            font-size: 14px;
          }
          
          .logo-wrapper {
            height: 100px;
          }
        }
      `}</style>
    </>
  )
}