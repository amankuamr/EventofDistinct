'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PreloaderHandler from '@/components/PreloaderHandler';
import { 
  MapPin, 
  Mail, 
  Phone, 
  X, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube,
  ChevronUp
} from 'lucide-react';

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Shrimad Ramayan",
      client: "Sony Entertainment Television",
      image: "/images/ramayan1.PNG",
      link: "/projects/shrimad-ramayan"
    },
    {
      id: 2,
      title: "Brand Activation Campaign",
      client: "Total Energies",
      image: "/images/DSC06316.JPG",
      link: "/projects/brand-activation"
    },
    {
      id: 3,
      title: "Instax Mini SE",
      client: "Fujifilm",
      image: "/images/Fuji2.jpg",
      link: "/projects/instax-mini"
    },
    {
      id: 4,
      title: "Corporate Event Management",
      client: "Aditya Birla",
      image: "/images/NPHO3700.JPG",
      link: "/projects/corporate-events"
    },
    {
      id: 5,
      title: "Campus Cricket",
      client: "Red Bull",
      image: "/images/RedBull_2.jpg",
      link: "/projects/campus-cricket"
    },
    {
      id: 6,
      title: "Retail Marketing Campaign",
      client: "Bajaj",
      image: "/images/Retail Marketing.JPG",
      link: "/projects/retail-marketing"
    },
    {
      id: 7,
      title: "Digital Campaign",
      client: "Jio Cinema",
      image: "/images/IC208155.JPG",
      link: "/projects/digital-campaign"
    },
    {
      id: 8,
      title: "Performance Marketing",
      client: "Motul",
      image: "/images/NPHO3703.JPG",
      link: "/projects/performance-marketing"
    },
    {
      id: 9,
      title: "Event Activation",
      client: "BigFM",
      image: "/images/NPHO3704.JPG",
      link: "/projects/event-activation"
    },
    {
      id: 10,
      title: "Brand Experience",
      client: "Jio Cinema",
      image: "/images/NPHO3706.JPG",
      link: "/projects/brand-experience"
    },
    {
      id: 11,
      title: "Rural Marketing",
      client: "Total Energies",
      image: "/images/Rural Marketing.png",
      link: "/projects/rural-marketing"
    },
    {
      id: 12,
      title: "Public Health Program",
      client: "Zee Media",
      image: "/images/Public Health_1.jpg",
      link: "/projects/public-health"
    },
    {
      id: 13,
      title: "Retail Activation",
      client: "Sleepwell",
      image: "/images/Retail Marketing 2.JPG",
      link: "/projects/retail-activation"
    },
    {
      id: 14,
      title: "E-Sports Campaign",
      client: "E-Football",
      image: "/images/Event.jpg",
      link: "/projects/esports"
    },
    {
      id: 15,
      title: "Energy Campaign",
      client: "Nayara Energies",
      image: "/images/NPHO3744.JPG",
      link: "/projects/energy-campaign"
    },
    {
      id: 16,
      title: "Government Initiative",
      client: "JEEVIKA",
      image: "/images/Public Health_2.jpg",
      link: "/projects/government-initiative"
    },
    {
      id: 17,
      title: "Awards Ceremony",
      client: "Inquilab",
      image: "/images/0R6_1588.JPG",
      link: "/projects/awards-ceremony"
    },
    {
      id: 18,
      title: "College Activation",
      client: "TVS",
      image: "/images/IMG_6262.JPG",
      link: "/projects/college-activation"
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
              We are a leading event management and brand activation company, 
              specializing in creating memorable experiences that connect brands with their audiences.
            </p>
          </div>
          <div className="contact-us">
            <h5 className="panel-widget-title">Contact Us</h5>
            <ul>
              <li>
                <MapPin size={16} />
                20th Floor, World Trade Tower, Tower-B, Block C1, Sector -16, Noida - 201301
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:contact@eventdistinction.com" target="_blank" rel="noopener noreferrer">contact@eventdistinction.com</a>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+91-9999999999" target="_blank" rel="noopener noreferrer">+91-9999999999</a>
              </li>
            </ul>
          </div>
          <a href="#" className="panel-close"><X size={20} /></a>
        </div>
      </div>

      {/* Header Section */}
      <Header />

      {/* Social Bar */}
      <div className="social-bar">
        <a href="https://www.instagram.com/jagransolutions_/" target="_blank" className="social-icon instagram" rel="noopener noreferrer">
          <Instagram size={20} />
        </a>
        <a href="https://www.facebook.com/Jagransolutions" target="_blank" className="social-icon facebook" rel="noopener noreferrer">
          <Facebook size={20} />
        </a>
        <a href="https://x.com/Jagransolution_" target="_blank" className="social-icon twitter" rel="noopener noreferrer">
          <Twitter size={20} />
        </a>
        <a href="https://www.linkedin.com/company/jagran-solutions-a-unit-of-jpl-/" target="_blank" className="social-icon linkedin" rel="noopener noreferrer">
          <Linkedin size={20} />
        </a>
        <a href="https://www.youtube.com/@JagranSolution" target="_blank" className="social-icon youtube" rel="noopener noreferrer">
          <Youtube size={20} />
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
          <div className="row">
            <div className="col-lg-6">
              <div className="page-title">
                <h1>Projects</h1>
                <ul className="breadcrumbs-link">
                  <li><Link href="/">Home</Link></li>
                  <li className="active">Projects</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="page-banner-img">
                <Image src="/images/SERVICES PAGE.png" alt="Projects" width={600} height={400} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio-area portfolio-area-v1 light-gray-bg pt-210 pb-130">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="section-title mb-45 text-center wow fadeInUp">
                <span className="sub-title st-one">Latest Work</span>
                <h2>Our Portfolio</h2>
                <p>Discover our impactful campaigns and successful brand activations across various industries</p>
              </div>
            </div>
          </div>
          
          <div className="row portfolio-grid">
            {projects.map((project, index) => (
              <div key={project.id} className="col-lg-4 col-md-6 col-sm-12 portfolio-column">
                <div className="portfolio-item portfolio-style-one mb-50 wow fadeInUp" data-wow-delay={`.${(index % 3 + 1) * 10}s`}>
                  <div className="img-holder">
                    <Link href={project.link}>
                      <Image 
                        className="tile" 
                        src={project.image} 
                        alt={project.title}
                        width={400}
                        height={300}
                        style={{ 
                          width: '100%', 
                          height: '250px', 
                          objectFit: 'cover',
                          borderRadius: '8px'
                        }}
                      />
                    </Link>
                  </div>
                  <div className="text">
                    <h3 className="title">
                      <Link href={project.link}>{project.title}</Link>
                    </h3>
                    <Link href={project.link} className="cat-link">{project.client}</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Load More Button */}
          <div className="row">
            <div className="col-lg-12">
              <div className="button-box text-center wow fadeInUp">
                <button className="main-btn arrow-btn">Load More Projects</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-area cta-area-v1 pt-130 pb-130">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="section-title mb-30 wow fadeInLeft">
                <span className="sub-title st-one">Ready to Start?</span>
                <h2>Let&apos;s Create Something Amazing Together</h2>
                <p>Have a project in mind? We&apos;d love to hear about it and discuss how we can bring your vision to life.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="button-box text-lg-right wow fadeInRight">
                <Link href="/contact" className="main-btn">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .portfolio-item {
          background: #fff;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0px 10px 30px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        
        .portfolio-item:hover {
          transform: translateY(-10px);
          box-shadow: 0px 20px 40px rgba(0,0,0,0.15);
        }
        
        .portfolio-item .img-holder {
          position: relative;
          overflow: hidden;
        }
        
        .portfolio-item .img-holder::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(241, 0, 0, 0.8), rgba(89, 86, 233, 0.8));
          opacity: 0;
          transition: all 0.3s ease;
        }
        
        .portfolio-item:hover .img-holder::after {
          opacity: 1;
        }
        
        .portfolio-item .text {
          padding: 25px;
        }
        
        .portfolio-item .text .title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
          color: var(--heading);
        }
        
        .portfolio-item .text .title a {
          color: inherit;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .portfolio-item .text .title a:hover {
          color: var(--blue-dark);
        }
        
        .portfolio-item .text .cat-link {
          color: var(--text-color);
          font-size: 16px;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .portfolio-item .text .cat-link:hover {
          color: var(--blue-dark);
        }
        
        .cta-area {
          background: linear-gradient(135deg, var(--blue-dark) 0%, #5956e9 100%);
          color: #fff;
        }
        
        .cta-area .section-title h2,
        .cta-area .section-title p {
          color: #fff;
        }
        
        .main-btn.arrow-btn::after {
          content: '→';
          margin-left: 10px;
          transition: all 0.3s ease;
        }
        
        .main-btn.arrow-btn:hover::after {
          transform: translateX(5px);
        }
      `}</style>

      {/* Footer */}
      <Footer />

      {/* Back to top */}
      <a href="#" className="back-to-top"><ChevronUp size={20} /></a>
    </>
  );
};

export default ProjectsPage;