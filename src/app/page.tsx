'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PreloaderHandler from '@/components/PreloaderHandler'
import { ArrowRight, ArrowUp } from 'lucide-react'

export default function Home() {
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

      {/* Slideshow Section */}
      <section id="slideshow" className="carousel slide" data-ride="carousel" data-interval="5000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <Image src="/images/RedBull_2.jpg" className="d-block w-100" alt="Slide 1" width={1920} height={800} />
          </div>
          <div className="carousel-item">
            <Image src="/images/Event.jpg" className="d-block w-100" alt="Slide 2" width={1920} height={800} />
          </div>
          <div className="carousel-item">
            <Image src="/images/Fuji2.jpg" className="d-block w-100" alt="Slide 3" width={1920} height={800} />
          </div>
          <div className="carousel-item">
            <Image src="/images/ramayan1.PNG" className="d-block w-100" alt="Slide 4" width={1920} height={800} />
          </div>
        </div>

        <a className="carousel-control-prev" href="#slideshow" role="button" data-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="sr-only">Previous</span>
        </a>
        <a className="carousel-control-next" href="#slideshow" role="button" data-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="sr-only">Next</span>
        </a>
      </section>

      {/* Hero Section */}
      <section className="hero-banner-v1 position-relative" style={{backgroundColor: '#FEEEE5'}}>
        <div className="bg-one"></div>
        <div className="bg-two"></div>
        <div className="hero-img hero-img-two scene" style={{marginTop: '5%'}}>
          <div className="shape shape-icon-one scene">
            <span data-depth="1">
              <Image src="/images/shape-4_orange.png" alt="" width={20} height={20} />
            </span>
          </div>
          <div className="shape shape-icon-two"><span></span></div>
          <span style={{paddingLeft: '30%'}}>
            <Image src="/images/JS_Office_Horizontal_1.png" alt="hero image" width={600} height={400} />
          </span>
        </div>
        <div className="shape shape-one scene">
          <span data-depth="1">
            <Image src="/images/shape-1_o.png" alt="shape" width={100} height={100} />
          </span>
        </div>
        <div className="shape shape-two scene">
          <span data-depth="2">
            <Image src="/images/shape-2_orange.png" alt="shape" width={20} height={20} />
          </span>
        </div>
        <div className="shape shape-three scene">
          <span data-depth="3">
            <Image src="/images/shape-3_orange.png" alt="shape" width={20} height={20} />
          </span>
        </div>
        <div className="container">
          <div className="row m-0">
            <div className="col-7">
              <div className="hero-content">
                <h1 className="wow fadeInUp" data-wow-delay=".5s">
                  INDIA&apos;S YOUNGEST MOST AWARDED BRAND ACTIVATION AGENCY
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-area about-area-v1 position-relative">
        <div className="shape shape-one scene">
          <span data-depth="2">
            <Image src="/images/shape-1_o.png" alt="shape" width={100} height={100} />
          </span>
        </div>
        <div className="shape shape-two scene">
          <span data-depth="3">
            <Image src="/images/shape-2_orange.png" alt="shape" width={20} height={20} />
          </span>
        </div>
        <div className="shape shape-three scene">
          <span data-depth="1">
            <Image src="/images/shape-3_orange.png" alt="shape" width={20} height={20} />
          </span>
        </div>
        <div className="container" style={{paddingRight: 0, paddingLeft: 0}}>
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="img-holder-box mb-50">
                <div className="img-holder wow fadeInLeft">
                  <Image src="/images/reception_JS.jpg" style={{width: '500px'}} alt="Image" width={500} height={400} />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="shape shape-two scene">
                <span data-depth="2" style={{top: '100px', right: '50px'}}>
                  <Image src="/images/shape-2_orange.png" alt="shape" width={20} height={20} />
                </span>
              </div>
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-15">
                  <span className="sub-title st-one">About Us</span>
                  <h2>WE ARE A PART OF JAGRAN PRAKASHAN LTD.</h2>
                </div>

                <p>
                  We offer end to end experiential marketing solutions using an
                  integrated approach involving: on-ground, events, digital, P.R.,
                  print, radio, mobile, outdoor, consumer generated media, word of
                  mouth & so on. We offer duplication free, relevant, scalable &
                  sustainable brand experiences. In short, we are about buzz,
                  experiences, engagement, eye-balls, touch-points,
                  media-multiplication, conversations & above all IDEAS!
                </p>
                <Link href="/about" className="main-btn bordered-btn btn-blue arrow-btn" style={{display: 'inline-flex', alignItems: 'center', gap: '8px'}}>
                  Learn More About Us
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="counter-area counter-area-v1 pt-50 pb-90" style={{backgroundColor: '#FEEEE5'}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="section-title text-center mb-55 wow fadeInUp">
                <Link href="/services">
                  <span className="sub-title st-one">Services We Offer</span>
                  <p>Check The Services We Offer</p>
                </Link>
              </div>
            </div>
          </div>
          <div className="row no-gutters">
            <div className="col-lg-3 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".2s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Brand Activation</h3>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".5s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Rural Marketing</h3>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".5s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Creative Services</h3>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".5s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Public Health Programs</h3>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="row no-gutters justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".3s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Events, Conferences & Exhibitions</h3>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".4s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Shopper & Retail Marketing</h3>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 d-flex">
              <div className="counter-item mb-40 wow fadeInUp w-100" data-wow-delay=".5s">
                <Link href="/services">
                  <div className="text">
                    <h3 className="number">Integrated Media Campaigns</h3>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-area cta-area-v1">
        <div className="container-1450" style={{padding: '0%'}}>
          <div className="cta-wrapper dark-blue-bg">
            <div className="cta-img wow fadeInDown">
              <Image src="/images/352.jpg" alt="" style={{width: '352px', borderRadius: '8px'}} width={352} height={400} />
            </div>
            <div className="row">
              <div className="col-xl-8 col-lg-12">
                <div className="text-wrapper wow fadeInUp">
                  <div className="section-title section-title-white mb-55">
                    <span className="sub-title st-one">Let&apos;s Work</span>
                    <h2>
                      Let&apos;s work{' '}
                      <span className="fill-text">together</span>{' '}to{' '}
                      <span className="fill-text">drive</span>{' '}impactful{' '}
                      <span className="fill-text">solutions</span>
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section className="counter-area counter-area-v1 pt-240 pb-90 position-relative">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="section-title text-center mb-55 wow fadeInUp">
                <h2>Why People Like Us</h2>
              </div>
            </div>
          </div>
          <div className="row no-gutters">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".2s">
                <div className="icon">
                  <i className="flaticon-start-up"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>100</span>+</h2>
                  <p>Employees</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".3s">
                <div className="icon">
                  <i className="flaticon-creativity"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>20</span>+</h2>
                  <p>Years</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".4s">
                <div className="icon">
                  <i className="flaticon-medal"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>5000</span>+</h2>
                  <p>Projects</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".5s">
                <div className="icon">
                  <i className="flaticon-technical-support"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>125</span>+</h2>
                  <p>Awards</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".5s">
                <div className="icon">
                  <i className="flaticon-technical-support"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>10</span></h2>
                  <p>Offices</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".5s">
                <div className="icon">
                  <i className="flaticon-technical-support"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>62</span></h2>
                  <p>Associates</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="counter-item mb-40 wow fadeInUp" data-wow-delay=".5s">
                <div className="icon">
                  <i className="flaticon-technical-support"></i>
                </div>
                <div className="text">
                  <h2 className="number"><span>131</span>+</h2>
                  <p>Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-area team-area-v1 pt-130">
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

      {/* Contact Section */}
      <section className="contact-area contact-area-v1 pt-70 pb-80 position-relative">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="text-wrapper mb-50 wow fadeInLeft">
                <h2>
                  Have Any Project <span className="fill-text">on</span> Mind?
                  <span className="fill-text">Contact</span> Us
                </h2>
                <div className="row">
                  <div className="col-md-6 col-sm-12">
                    <div className="information-style-one mb-40">
                      <div className="icon">
                        <span><i className="far fa-envelope-open"></i>Email Us</span>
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
                  <div className="col-lg-12">
                    <div className="form_group">
                      <button className="main-btn arrow-btn" style={{display: 'inline-flex', alignItems: 'center', gap: '8px'}}>
                        <Link href="/contact#contact-form" style={{display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'inherit'}}>
                          Send Us A Message
                          <ArrowRight size={18} />
                        </Link>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="img-holder mb-50 wow fadeInRight">
                <div className="shape shape-icon-one scene">
                  <span data-depth="1">
                    <Image src="/images/shape-4_orange.png" alt="" width={20} height={20} />
                  </span>
                </div>
                <div className="shape shape-icon-two"><span></span></div>
                <Image src="/images/Office_JS.jpg" style={{width: '500px'}} alt="Contact Image" width={500} height={400} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Back to top */}
      <a href="#" className="back-to-top" style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
        <ArrowUp size={20} />
      </a>
    </>
  )
}