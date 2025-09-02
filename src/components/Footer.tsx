import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer-area pattern-bg dark-blue-bg">
      <div className="container">
        <div className="footer-top pt-75 pb-40">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="footer-logo mb-40 wow fadeInLeft">
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '15px',
                  padding: '20px',
                  display: 'inline-block',
                  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
                }}>
                  <Image 
                    src="/images/logo.png" 
                    alt="Brand Logo" 
                    style={{width: '280px', height: '150px', objectFit: 'contain'}} 
                    width={280} 
                    height={120} 
                  />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="text-wrapper mb-40 wow fadeInRight">
                <h3>
                  Modern Solutions
                  <span className="blue-dark">For Brands</span>
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-widget pt-70 pb-40">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="widget footer-nav-widget mb-40 wow fadeInUp" data-wow-delay=".15s">
                <h4 className="widget-title">Jagran Solutions</h4>
                <ul className="widget-nav">
                  <li><Link href="/about">About Us</Link></li>
                  <li><Link href="/projects">Projects</Link></li>
                  <li><Link href="/clients">Clients</Link></li>
                  <li><Link href="/life">Life@JS</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="widget footer-nav-widget mb-40 wow fadeInUp" data-wow-delay=".20s">
                <h4 className="widget-title">Services</h4>
                <ul className="widget-nav">
                  <li><Link href="/services#brand-activation">Brand Activation</Link></li>
                  <li><Link href="/services#events">Events, Conferences & Exhibitions</Link></li>
                  <li><Link href="/services#retail-marketing">Shopper & Retail Marketing</Link></li>
                  <li><Link href="/services#media-campaigns">Integrated Media Campaigns</Link></li>
                  <li><Link href="/services#rural-marketing">Rural Marketing</Link></li>
                  <li><Link href="/services#creative-services">Creative Services</Link></li>
                  <li><Link href="/services#public-health">Public Health Programs</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-sm-12">
              <div className="widget social-widget mb-40 wow fadeInUp" data-wow-delay=".25s">
                <h4 className="widget-title">Follow</h4>
                <ul className="social-nav">
                  <li>
                    <a href="https://www.instagram.com/jagransolutions_/" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-instagram"></i>Instagram
                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/Jagransolutions" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-facebook-f"></i>Facebook
                    </a>
                  </li>
                  <li>
                    <a href="https://x.com/Jagransolution_" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-x-twitter"></i>Twitter
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/company/jagran-solutions-a-unit-of-jpl-/" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-linkedin-in"></i>LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/@JagranSolution" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-youtube"></i>YouTube
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="widget social-widget mb-40 wow fadeInUp" data-wow-delay=".30s">
                <h3 style={{color: '#fff'}}>Contact Us</h3>
                <div className="information-style-one mb-40 social-nav">
                  <div className="Contact-Email">
                    <div className="icon">
                      <span style={{color: '#fff'}}>
                        <i className="far fa-envelope-open" style={{color: '#fff'}}></i>Email Us
                      </span>
                    </div>
                    <div className="info">
                      <h4>
                        <a href="mailto:contact@jagransolutions.com" target="_blank" rel="noopener noreferrer">
                          contact@jagransolutions.com
                        </a>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <div className="row">
          <div className="col-lg-6">
            <div className="copyright-text" style={{color: '#fff'}}>
              <p>© 2024. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}