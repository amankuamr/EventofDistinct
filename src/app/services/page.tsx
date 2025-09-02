import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PreloaderHandler from '@/components/PreloaderHandler'

export default function Services() {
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

      {/* Page Banner Section */}
      <section className="page-banner bg_cover position-relative z-1">
        <div className="shape shape-one scene">
          <span data-depth="1">
            <Image src="/images/shape-1.png" alt="" width={100} height={100} />
          </span>
        </div>
        <div className="shape shape-two scene">
          <span data-depth="2">
            <Image src="/images/shape-2.png" alt="" width={100} height={100} />
          </span>
        </div>
        <div className="shape shape-three scene">
          <span data-depth="3">
            <Image src="/images/shape-3.png" alt="" width={100} height={100} />
          </span>
        </div>
        <div className="shape shape-four scene">
          <span data-depth="4">
            <Image src="/images/shape-2.png" alt="" width={100} height={100} />
          </span>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="page-title">
                <h1>Services</h1>
                <ul className="breadcrumbs-link">
                  <li><Link href="/">Home</Link></li>
                  <li className="active">Services</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="page-banner-img">
                <Image src="/images/SERVICES PAGE.png" alt="" width={600} height={400} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="about-area about-area-v3 pt-150 pb-50">
        {/* Brand Activation */}
        <div className="container" id="brand-activation" style={{scrollMarginTop: '250px'}}>
          <div className="row" style={{marginBottom: '5%'}}>
            <div className="col-lg-6">
              <section id="slideshow" className="carousel slide" data-ride="carousel" data-interval="5000">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <Image src="/images/DSC06316.JPG" className="d-block w-100" alt="Slide 1" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/IMG_6262.JPG" className="d-block w-100" alt="Slide 2" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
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
            </div>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Brand Activation</span>
                </div>
                <p>
                  We specialize in creating impactful brand activations that connect with consumers at the right touchpoints—be it malls, campuses, markets, or digital platforms. From roadshows to sampling activities, our campaigns are designed to drive engagement, cut through media clutter, and deliver high ROI. With a pan-India reach, we ensure brands are experienced where it matters most.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Events, Conferences and Exhibitions */}
        <div className="container" id="events" style={{scrollMarginTop: '250px'}}>
          <div className="row" style={{marginBottom: '5%'}}>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Events, Conferences and Exhibitions</span>
                </div>
                <p>
                  We curate world-class corporate events, trade shows, product launches, and conferences that bring brands to life and build lasting connections with audiences. From MICE to public and sporting events, our expertise lies in crafting seamless, high-impact experiences powered by creative storytelling and flawless execution. With a strong pan-India presence and 4000+ successful projects, we deliver events that truly reflect a brand&apos;s promise and purpose.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <section id="slideshow1" className="carousel slide" data-ride="carousel" data-interval="5000">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <Image src="/images/NPHO3700.JPG" className="d-block w-100" alt="Slide 1" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/NPHO3703.JPG" className="d-block w-100" alt="Slide 2" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/NPHO3704.JPG" className="d-block w-100" alt="Slide 3" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/NPHO3744.JPG" className="d-block w-100" alt="Slide 4" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                </div>
                <a className="carousel-control-prev" href="#slideshow1" role="button" data-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#slideshow1" role="button" data-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="sr-only">Next</span>
                </a>
              </section>
            </div>
          </div>
        </div>

        {/* Shopper & Retail Marketing */}
        <div className="container" id="retail-marketing" style={{scrollMarginTop: '250px'}}>
          <div className="row" style={{marginBottom: '5%'}}>
            <div className="col-lg-6">
              <section id="slideshow2" className="carousel slide" data-ride="carousel" data-interval="5000">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <Image src="/images/Retail Marketing 2.JPG" className="d-block w-100" alt="Slide 1" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/Retail Marketing.JPG" className="d-block w-100" alt="Slide 2" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                </div>
                <a className="carousel-control-prev" href="#slideshow2" role="button" data-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#slideshow2" role="button" data-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                </a>
              </section>
            </div>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Shopper & Retail Marketing</span>
                </div>
                <p>
                  We design impactful shopper and retail marketing programs that influence purchase decisions right at the point of sale. From in-shop displays to retail activations and trade campaigns, our solutions help brands stand out, drive footfalls, and boost conversions across modern and traditional retail formats. With deep market understanding and pan-India reach, we ensure brands connect with consumers where it matters most.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Media Campaigns */}
        <div className="container" id="media-campaigns" style={{scrollMarginTop: '250px'}}>
          <div className="row" style={{marginBottom: '5%'}}>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Integrated Media Campaigns</span>
                </div>
                <p>
                  We craft integrated media campaigns that deliver a unified brand experience across multiple touchpoints—be it On Ground, Sales Promotion, Public Relations, Direct Marketing, Personal Selling, Online Marketing, Social Media Marketing, Print or Radio. By aligning tone, style, and messaging, our campaigns ensure consistent brand storytelling that connects, engages, and drives results across every channel.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <section id="slideshow3" className="carousel slide" data-ride="carousel" data-interval="5000">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <Image src="/images/IC208155.JPG" className="d-block w-100" alt="Slide 1" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/NPHO3706.JPG" className="d-block w-100" alt="Slide 2" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                </div>
                <a className="carousel-control-prev" href="#slideshow3" role="button" data-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#slideshow3" role="button" data-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="sr-only">Next</span>
                </a>
              </section>
            </div>
          </div>
        </div>

        {/* Rural Marketing */}
        <div className="container" id="rural-marketing" style={{scrollMarginTop: '250px'}}>
          <div className="row" style={{marginBottom: '0.5%'}}>
            <div className="col-lg-6">
              <div className="img-holder wow fadeInLeft" style={{marginLeft: 0, padding: '15% 0%'}}>
                <Image src="/images/Rural Marketing.png" alt="" width={500} height={400} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Rural Marketing</span>
                </div>
                <p>
                  We create high-impact rural marketing campaigns that help brands connect with India&apos;s vast and diverse rural population. From haat activations and van operations to street plays and mela promotions, our solutions are tailored to local insights and on-ground realities. With deep reach, cultural understanding, and scalable execution, we turn rural challenges into powerful opportunities for brand growth.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Creative Services */}
        <div className="container" id="creative-services" style={{scrollMarginTop: '250px'}}>
          <div className="row">
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Creative Services</span>
                </div>
                <p>
                  As an idea-led brand activation agency, we offer creative services including ideation, design, branding, and logo development. Our concept-first approach ensures every output is innovative, impactful, and aligned with the brand&apos;s core identity.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="img-holder wow fadeInLeft" style={{marginLeft: 0, padding: '20% 0%'}}>
                <Image src="/images/0R6_1588.JPG" alt="" width={300} height={300} style={{paddingLeft: '40%', height: '300px'}} />
              </div>
            </div>
          </div>
        </div>

        {/* Public Health Programs */}
        <div className="container" id="public-health" style={{scrollMarginTop: '250px'}}>
          <div className="row">
            <div className="col-lg-6">
              <section id="slideshow6" className="carousel slide" data-ride="carousel" data-interval="5000">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <Image src="/images/Public Health_1.jpg" className="d-block w-100" alt="Slide 1" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                  <div className="carousel-item">
                    <Image src="/images/Public Health_2.jpg" className="d-block w-100" alt="Slide 2" width={600} height={400} style={{height: '400px', objectFit: 'contain'}} />
                  </div>
                </div>
                <a className="carousel-control-prev" href="#slideshow6" role="button" data-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#slideshow6" role="button" data-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="sr-only">Next</span>
                </a>
              </section>
            </div>
            <div className="col-lg-6">
              <div className="text-wrapper mb-50 wow fadeInRight">
                <div className="section-title mb-25">
                  <span className="sub-title st-one">Public Health Programs</span>
                </div>
                <p>
                  Healthcare access remains a challenge in remote regions, and our Mobile Health Units are designed to bridge that gap. With expertise in planning and executing mobile healthcare programs, we&apos;ve partnered with the Government of India to deliver essential medical services to underserved communities across Madhya Pradesh, Uttar Pradesh, and Bihar—ensuring care reaches even the most remote corners.
                </p>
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