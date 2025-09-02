import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="theme-header transparent-header">
      <div className="header-navigation navigation-style-v1">
        <div className="nav-overlay"></div>
        <div className="container-fluid">
          <div className="primary-menu">
            <div className="site-branding">
              <Link href="/" className="brand-logo">
                <Image src="/images/logo.png" alt="Site Logo" width={200} height={80} style={{objectFit: 'contain'}} />
              </Link>
            </div>
            <div className="nav-menu">
              <div className="navbar-close"><i className="far fa-times"></i></div>
              <div className="nav-search">
                <form>
                  <div className="form_group">
                    <input type="email" className="form_control" placeholder="Search Here" name="email" required suppressHydrationWarning />
                    <button className="search-btn">
                      <i className="fas fa-search"></i>
                    </button>
                  </div>
                </form>
              </div>
              <nav className="main-menu">
                <ul>
                  <li className="menu-item">
                    <Link href="/" className="nav-link">Home</Link>
                  </li>
                  <li className="menu-item has-children">
                    <Link href="/about" className="nav-link">About Us</Link>
                    <ul className="sub-menu">
                      <li><Link href="/about">Our Company</Link></li>
                      <li><Link href="/team">Our Team</Link></li>
                    </ul>
                  </li>
                  <li className="menu-item">
                    <Link href="/services" className="nav-link">Services</Link>
                  </li>
                  <li className="menu-item">
                    <Link href="/projects" className="nav-link">Projects</Link>
                  </li>
                  <li className="menu-item">
                    <Link href="/clients" className="nav-link">Clients</Link>
                  </li>
                  <li className="menu-item">
                    <Link href="/life" className="nav-link">Life@JS</Link>
                  </li>
                  <li className="menu-item">
                    <Link href="/contact" className="nav-link">Contact</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}