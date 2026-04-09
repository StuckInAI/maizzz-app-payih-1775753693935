'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { FiSearch, FiMapPin, FiStar, FiClock, FiUsers } from 'react-icons/fi';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoMark}>MAIZ</span>
          </div>
          <nav className={styles.nav}>
            <Link href="/restaurants" className={styles.navLink}>Restaurants</Link>
            <Link href="/consumer/login" className={styles.navLink}>Sign In</Link>
            <Link href="/restaurant/login" className={styles.navLinkOutline}>Restaurant Portal</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Reserve Your Perfect
            <span className={styles.heroAccent}> Table</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover and book the finest dining experiences in your city
          </p>

          {/* Search Bar */}
          <div className={styles.searchCard}>
            <div className={styles.searchGroup}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search restaurants, cuisines..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className={styles.searchDivider} />
            <div className={styles.searchGroup}>
              <FiMapPin className={styles.searchIcon} />
              <input
                type="text"
                placeholder="New York, NY"
                className={styles.searchInput}
                value={location}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocation(e.target.value)}
              />
            </div>
            <Link href="/restaurants" className={styles.searchButton}>Find Tables</Link>
          </div>
        </div>
        <div className={styles.heroOverlay} />
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Choose MAIZ</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiSearch size={28} />
              </div>
              <h3>Discover Restaurants</h3>
              <p>Browse hundreds of top-rated restaurants with detailed menus and photos</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiClock size={28} />
              </div>
              <h3>Instant Booking</h3>
              <p>Reserve your table in seconds with real-time availability</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiStar size={28} />
              </div>
              <h3>Verified Reviews</h3>
              <p>Read authentic reviews from real diners to make informed choices</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiUsers size={28} />
              </div>
              <h3>Group Dining</h3>
              <p>Book for any party size with special accommodations and dietary options</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Own a Restaurant?</h2>
            <p>Join MAIZ and streamline your reservations with our powerful management tools</p>
            <Link href="/restaurant/login" className={styles.ctaButton}>Get Started Free</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerBrand}>
              <span className={styles.footerLogo}>MAIZ</span>
              <p>The finest table booking experience</p>
            </div>
            <div className={styles.footerLinks}>
              <Link href="/restaurants">Browse Restaurants</Link>
              <Link href="/consumer/login">Sign In</Link>
              <Link href="/restaurant/login">Restaurant Portal</Link>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 MAIZ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
