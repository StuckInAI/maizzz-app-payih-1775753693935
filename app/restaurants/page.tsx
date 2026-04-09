'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './restaurants.module.css';
import { mockRestaurants } from '../../data/mockData';
import { FiSearch, FiMapPin, FiStar, FiClock, FiChevronRight, FiArrowLeft } from 'react-icons/fi';

const CUISINES = ['All', 'Italian', 'Japanese', 'American', 'French', 'Indian', 'Seafood'];

export default function RestaurantsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');

  const filtered = mockRestaurants.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || r.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.backLink}>
            <FiArrowLeft />
            <span className={styles.logoMark}>MAIZ</span>
          </Link>
          <nav className={styles.nav}>
            <Link href="/consumer/login" className={styles.navLink}>Sign In</Link>
            <Link href="/restaurant/login" className={styles.navLinkOutline}>Restaurant Portal</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {/* Search Bar */}
        <div className={styles.searchSection}>
          <h1 className={styles.pageTitle}>Find Your Table</h1>
          <div className={styles.searchBar}>
            <FiSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search restaurants, cuisines, locations..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className={styles.filterRow}>
            {CUISINES.map((c) => (
              <button
                key={c}
                className={selectedCuisine === c ? styles.filterBtnActive : styles.filterBtn}
                onClick={() => setSelectedCuisine(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className={styles.resultsSection}>
          <p className={styles.resultsCount}>{filtered.length} restaurants found</p>
          <div className={styles.grid}>
            {filtered.map((restaurant) => (
              <Link key={restaurant.id} href={`/restaurants/${restaurant.id}`} className={styles.card}>
                <div className={styles.cardImage}>
                  <img src={restaurant.image} alt={restaurant.name} className={styles.image} />
                  <div className={styles.cardBadge}>{restaurant.priceRange}</div>
                  <div className={styles.cardCuisine}>{restaurant.cuisine}</div>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{restaurant.name}</h3>
                  <div className={styles.cardMeta}>
                    <div className={styles.rating}>
                      <FiStar className={styles.starIcon} />
                      <span>{restaurant.rating}</span>
                      <span className={styles.reviewCount}>({restaurant.reviewCount})</span>
                    </div>
                    <div className={styles.location}>
                      <FiMapPin className={styles.metaIcon} />
                      <span>{restaurant.location}</span>
                    </div>
                  </div>
                  <div className={styles.hours}>
                    <FiClock className={styles.metaIcon} />
                    <span>{restaurant.openTime} - {restaurant.closeTime}</span>
                  </div>
                  <div className={styles.slots}>
                    <span className={styles.slotsLabel}>Available slots:</span>
                    <div className={styles.slotsList}>
                      {restaurant.availableSlots
                        .filter((s) => s.available)
                        .slice(0, 4)
                        .map((slot) => (
                          <span key={slot.id} className={styles.slotBadge}>{slot.time}</span>
                        ))}
                    </div>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={styles.bookNow}>Book Now</span>
                    <FiChevronRight className={styles.chevron} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
