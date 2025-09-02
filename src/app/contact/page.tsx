'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PreloaderHandler from '@/components/PreloaderHandler';
import '../../styles/contact.css';

interface FormData {
  name: string;
  company: string;
  designation: string;
  email: string;
  phone: string;
  services: string[];
  message: string;
}

interface FormErrors {
  name?: string;
  company?: string;
  designation?: string;
  email?: string;
  phone?: string;
  services?: string;
  message?: string;
}

const ContactPage = () => {
  const [selectedCity, setSelectedCity] = useState('Select A City');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    designation: '',
    email: '',
    phone: '',
    services: [],
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const addresses = {
    "Noida": "20th Floor, World Trade Tower, Tower-B, Block C1, Sector -16, Noida - 201301",
    "Mumbai": "6th Floor, RNA Corporate Park, Bandra East, Mumbai - 400051",
    "Bangalore": "Phoenix Pinnacle, 2nd Floor, Ulsoor Road, Bangalore - 560042",
    "Hyderabad": "Above Axis Bank, Masabtank, Hyderabad - 500028",
    "Chennai": "City Tower, T. Nagar, Chennai - 600 017",
    "Ahmedabad": "Anand Mangal -2, C.G. Road, Navrangpura, Ahmedabad - 380009",
    "Kolkata": "367, Prantik Pally, Rajdanga Road, Kasba, Kolkata - 700107",
    "Patiala": "1st Floor, Gagandeep Complex, Near Thind Homeo Clinic, Sherawala Gate, Patiala - 147001",
    "Kanpur": "2, Sarvodaya Nagar, Kanpur - 208005",
    "Bhubaneshwar": "Satyabadi Residency, D-302, 3rd Floor, Patia Stn. Road, Bhubaneshwar - 751024",
    "Indore": "5th Floor, Vikram Urbane, Indore - 452010",
    "Mysore": "Railway Layout, Bogadi, Mysore - 570026",
    "Lucknow": "57 A-3, Meerabai Marg, Lucknow - 226001",
    "Agra": "Near Best Price Mall, Sikandra, Agra - 282007",
    "Allahabad": "7, P.D. Tandon Road, Prayagraj - 211001",
    "Haldwani": "Rampur Road, Haldwani - 263139",
    "Bareilly": "130, Civil Lines, Bareilly - 243001",
    "Varanasi": "Old G.T. Road, Nadesar, Varanasi - 221005",
    "Goa": "Souza Complex, Betim-Goa 403101",
    "Raebareli": "Nirala Nagar, Raebareli, UP 229001"
  };

  const cities = Object.keys(addresses);

  const services = [
    "Brand Activation",
    "Events, Conferences & Exhibitions",
    "Shopper & Retail Marketing",
    "Integrated Media Campaigns",
    "Rural Marketing",
    "Creative Services",
    "Public Health Programs"
  ];

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setIsDropdownOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleServiceChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
    // Clear service error when user selects a service
    if (errors.services) {
      setErrors(prev => ({
        ...prev,
        services: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.designation.trim()) newErrors.designation = 'Designation is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9+\s()-]{7,20}$/.test(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
    
    if (formData.services.length === 0) newErrors.services = 'Please select at least one service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission here
      console.log('Form submitted:', formData);
      alert('Thank you for contacting us! We will reach out to you shortly.');
      // Reset form
      setFormData({
        name: '',
        company: '',
        designation: '',
        email: '',
        phone: '',
        services: [],
        message: ''
      });
    }
  };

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
                <i className="fal fa-map-marker-alt"></i>
                20th Floor, World Trade Tower, Tower-B, Block C1, Sector -16, Noida - 201301
              </li>
              <li>
                <i className="fal fa-envelope-open"></i>
                <a href="mailto:contact@eventdistinction.com" target="_blank" rel="noopener noreferrer">contact@eventdistinction.com</a>
              </li>
              <li>
                <i className="fal fa-phone"></i>
                <a href="tel:+91-9999999999" target="_blank" rel="noopener noreferrer">+91-9999999999</a>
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
            <Image src="/images/shape-1.png" alt="" width={20} height={20} />
          </span>
        </div>
        <div className="shape shape-two scene">
          <span data-depth="2">
            <Image src="/images/shape-2.png" alt="" width={20} height={20} />
          </span>
        </div>
        <div className="shape shape-three scene">
          <span data-depth="3">
            <Image src="/images/shape-3.png" alt="" width={20} height={20} />
          </span>
        </div>
        <div className="shape shape-four scene">
          <span data-depth="4">
            <Image src="/images/shape-2.png" alt="" width={20} height={20} />
          </span>
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="page-title text-center">
                <h1>Contact Us</h1>
                <ul className="breadcrumbs-link">
                  <li><Link href="/">Home</Link></li>
                  <li className="active">Contact Us</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-v1 pt-130">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="section-title mb-60">
                <span className="sub-title st-one">Get In Touch</span>
                <h2>Have Any Project on Mind? Work Together</h2>
              </div>
            </div>
          </div>
          
          <div className="row" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="row" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' }}>
              {/* Location Dropdown */}
              <div style={{ flex: '0 0 48%', maxWidth: '48%', marginRight: '1%', maxHeight: '500px' }}>
                <div className="information-item info-item-one no-hover-effect wow fadeInUp" data-wow-delay=".15s">
                  <div className="icon">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div className="info location-dropdown-container">
                    <h4 style={{ color: '#333 !important', fontWeight: '700', fontSize: '24px', marginBottom: '10px' }}>Locations</h4>
                    <div className="custom-dropdown">
                      <p className="location-info-text" style={{ fontSize: '18px', textAlign: 'left', fontWeight: 'normal', color: '#666 !important' }}>
                        Know about more locations below
                      </p>
                      <div className="dropdown-selected" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                        <span className="selected-city">{selectedCity}</span>
                        <span className="dropdown-arrow1">
                          <i className="fa-solid fa-arrow-down"></i>
                        </span>
                      </div>
                      {isDropdownOpen && (
                        <ul className="dropdown-options" style={{ display: 'block' }}>
                          {cities.map(city => (
                            <li key={city} onClick={() => handleCitySelect(city)}>
                              {city}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {selectedCity !== 'Select A City' && (
                      <div className="address-display">
                        <p><strong>{selectedCity}</strong>: {addresses[selectedCity as keyof typeof addresses]}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Office Image */}
              <div style={{ flex: '0 0 48%', maxWidth: '48%', marginLeft: '1%' }}>
                <div className="information-item mb-30 wow fadeInUp" data-wow-delay=".15s" style={{ justifyContent: 'center', display: 'grid' }}>
                  <Image 
                    src="/images/WhatsApp Image 2025-04-09 at 12.39.35_75a2b469.jpg" 
                    alt="Office" 
                    width={400} 
                    height={315} 
                    style={{ height: '315px', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            {/* Email Section */}
            <div style={{ flex: '0 0 100%', maxWidth: '100%' }}>
              <div className="information-item info-item-two mb-30 wow fadeInUp" data-wow-delay=".20s">
                <div className="icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="info">
                  <h4>Email Address</h4>
                  <p><a href="mailto:contact@jagransolutions.com">contact@jagransolutions.com</a></p>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div style={{ flex: '0 0 100%', maxWidth: '100%' }}>
              <h4 style={{ textAlign: 'center' }}>Head Office</h4>
              <div className="map-box">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5492788654147!2d77.31063731508236!3d28.61394998243956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a43173357b%3A0x37ffce30c87cc03f!2sWorld%20Trade%20Tower!5e0!3m2!1sen!2sin!4v1647856789123!5m2!1sen!2sin"
                  width="100%" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-area contact-area-v3 pt-130 pb-130" id="contact-form">
        <div className="container-1350">
          <div className="contact-wrapper light-gray-bg pt-80 pb-80 wow fadeInUp">
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-lg-7">
                  <div className="section-title text-center mb-55">
                    <span className="sub-title st-one">Message Us</span>
                    <h2>Get Any Consultations? Contact With Us</h2>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  <div className="contact-form">
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-lg-4">
                          <div className="form_group">
                            <input 
                              type="text" 
                              className="form_control" 
                              placeholder="Your Name" 
                              name="name" 
                              value={formData.name}
                              onChange={handleInputChange}
                              required 
                            />
                            {errors.name && <small style={{ color: 'red' }}>{errors.name}</small>}
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="form_group">
                            <input 
                              type="text" 
                              className="form_control" 
                              placeholder="Your Company's Name" 
                              name="company" 
                              value={formData.company}
                              onChange={handleInputChange}
                              required 
                            />
                            {errors.company && <small style={{ color: 'red' }}>{errors.company}</small>}
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="form_group">
                            <input 
                              type="text" 
                              className="form_control" 
                              placeholder="Designation" 
                              name="designation" 
                              value={formData.designation}
                              onChange={handleInputChange}
                              required 
                            />
                            {errors.designation && <small style={{ color: 'red' }}>{errors.designation}</small>}
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="form_group">
                            <input 
                              type="email" 
                              className="form_control" 
                              placeholder="Email Address" 
                              name="email" 
                              value={formData.email}
                              onChange={handleInputChange}
                              required 
                            />
                            {errors.email && <small style={{ color: 'red' }}>{errors.email}</small>}
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="form_group">
                            <input 
                              type="text" 
                              className="form_control" 
                              placeholder="Phone Number" 
                              name="phone" 
                              value={formData.phone}
                              onChange={handleInputChange}
                              required 
                            />
                            {errors.phone && <small style={{ color: 'red' }}>{errors.phone}</small>}
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="form_group">
                            <label 
                              htmlFor="services-dropdown" 
                              className="dropdown-label"
                              onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                            >
                              Select Services: 
                              <span className="dropdown-arrow">
                                <i className={`fa-solid fa-arrow-${isServicesDropdownOpen ? 'up' : 'down'}`}></i>
                              </span>
                            </label>
                            {isServicesDropdownOpen && (
                              <div className="dropdown-content" style={{ display: 'block', maxHeight: '200px', overflowY: 'auto' }}>
                                {services.map(service => (
                                  <label key={service} style={{ display: 'block', marginBottom: '5px' }}>
                                    <input 
                                      type="checkbox" 
                                      value={service}
                                      checked={formData.services.includes(service)}
                                      onChange={() => handleServiceChange(service)}
                                    /> {service}
                                  </label>
                                ))}
                              </div>
                            )}
                            {errors.services && <small style={{ color: 'red' }}>{errors.services}</small>}
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="form_group">
                            <textarea 
                              className="form_control" 
                              placeholder="Write Message" 
                              name="message" 
                              value={formData.message}
                              onChange={handleInputChange}
                              required
                              rows={5}
                            ></textarea>
                            {errors.message && <small style={{ color: 'red' }}>{errors.message}</small>}
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="form_group text-center">
                            <button type="submit" className="main-btn">Send Us Message</button>
                          </div>
                        </div>
                        <div className="col-lg-12 text-center mt-2">
                          <small style={{ color: '#555' }}>All fields are required to submit the form.</small>
                        </div>
                      </div>
                    </form>
                  </div>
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
  );
};

export default ContactPage;