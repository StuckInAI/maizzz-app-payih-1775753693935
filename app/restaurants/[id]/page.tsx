'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import styles from './restaurant.module.css';
import { mockRestaurants } from '../../../data/mockData';
import { FiStar, FiMapPin, FiClock, FiUsers, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { Review } from '../../../types';

const ALLERGIES = ['Gluten', 'Dairy', 'Nuts', 'Shellfish', 'Eggs', 'Soy', 'Fish', 'Sesame'];

export default function RestaurantDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const restaurant = mockRestaurants.find((r) => r.id === id);

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedTable, setSelectedTable] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [bookingStep, setBookingStep] = useState<'select' | 'confirm' | 'success'>('select');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews'>('overview');

  if (!restaurant) {
    return (
      <div className={styles.notFound}>
        <h2>Restaurant not found</h2>
        <Link href="/restaurants">Back to restaurants</Link>
      </div>
    );
  }

  const toggleAllergy = (allergy: string) => {
    setSelectedAllergies((prev) =>
      prev.includes(allergy) ? prev.filter((a) => a !== allergy) : [...prev, allergy]
    );
  };

  const handleBookingSubmit = () => {
    if (selectedSlot && selectedTable && customerName && customerEmail) {
      setBookingStep('success');
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? styles.starFilled : styles.starEmpty}>
        ★
      </span>
    ));
  };

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/restaurants" className={styles.backLink}>
            <FiArrowLeft />
            <span>Back to Restaurants</span>
          </Link>
          <span className={styles.logoMark}>MAIZ</span>
        </div>
      </header>

      {/* Hero */}
      <div className={styles.hero}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.heroImage} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.cuisineBadge}>{restaurant.cuisine}</span>
          <h1 className={styles.restaurantName}>{restaurant.name}</h1>
          <div className={styles.heroMeta}>
            <div className={styles.ratingGroup}>
              <FiStar className={styles.starIcon} />
              <span>{restaurant.rating}</span>
              <span className={styles.reviewCount}>({restaurant.reviewCount} reviews)</span>
            </div>
            <div className={styles.metaItem}>
              <FiMapPin />
              <span>{restaurant.location}</span>
            </div>
            <div className={styles.metaItem}>
              <FiClock />
              <span>{restaurant.openTime} - {restaurant.closeTime}</span>
            </div>
            <span className={styles.priceRange}>{restaurant.priceRange}</span>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.mainColumn}>
          {/* Tabs */}
          <div className={styles.tabs}>
            <button
              className={activeTab === 'overview' ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={activeTab === 'reviews' ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({restaurant.reviewCount})
            </button>
          </div>

          {activeTab === 'overview' && (
            <>
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>About</h2>
                <p className={styles.description}>{restaurant.description}</p>
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Available Tables</h2>
                <div className={styles.tablesGrid}>
                  {restaurant.tables.map((table) => (
                    <div
                      key={table.id}
                      className={`${styles.tableCard} ${!table.isAvailable ? styles.tableUnavailable : ''} ${selectedTable === table.id ? styles.tableSelected : ''}`}
                      onClick={() => table.isAvailable && setSelectedTable(table.id)}
                    >
                      <div className={styles.tableIcon}>
                        <FiUsers />
                      </div>
                      <div className={styles.tableInfo}>
                        <span className={styles.tableName}>{table.name}</span>
                        <span className={styles.tableDetails}>{table.capacity} guests · {table.location}</span>
                      </div>
                      {table.isAvailable ? (
                        selectedTable === table.id ? (
                          <FiCheck className={styles.tableCheck} />
                        ) : (
                          <span className={styles.tableAvailLabel}>Available</span>
                        )
                      ) : (
                        <span className={styles.tableUnavailLabel}>Taken</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'reviews' && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Customer Reviews</h2>
              <div className={styles.ratingOverview}>
                <span className={styles.bigRating}>{restaurant.rating}</span>
                <div>
                  <div className={styles.starsRow}>{renderStars(restaurant.rating)}</div>
                  <p className={styles.reviewTotal}>Based on {restaurant.reviewCount} reviews</p>
                </div>
              </div>
              <div className={styles.reviewsList}>
                {restaurant.reviews.map((review: Review) => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAvatar}>{review.avatar}</div>
                      <div className={styles.reviewMeta}>
                        <span className={styles.reviewAuthor}>{review.author}</span>
                        <span className={styles.reviewDate}>{review.date}</span>
                      </div>
                      <div className={styles.reviewStars}>{renderStars(review.rating)}</div>
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking Sidebar */}
        <div className={styles.sidebar}>
          {bookingStep === 'success' ? (
            <div className={styles.successCard}>
              <div className={styles.successIcon}>✓</div>
              <h3>Booking Confirmed!</h3>
              <p>Your table has been reserved successfully.</p>
              <div className={styles.successDetails}>
                <div><span>Restaurant:</span><span>{restaurant.name}</span></div>
                <div><span>Date:</span><span>{selectedDate || 'Today'}</span></div>
                <div><span>Time:</span><span>{selectedSlot}</span></div>
                <div><span>Guests:</span><span>{guests}</span></div>
              </div>
              <button
                className={styles.newBookingBtn}
                onClick={() => {
                  setBookingStep('select');
                  setSelectedSlot('');
                  setSelectedTable('');
                  setSelectedAllergies([]);
                }}
              >
                Make Another Booking
              </button>
            </div>
          ) : bookingStep === 'confirm' ? (
            <div className={styles.bookingCard}>
              <h3 className={styles.bookingTitle}>Confirm Booking</h3>
              <div className={styles.formGroup}>
                <label className={styles.label}>Your Name</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Full name"
                  value={customerName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerName(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  className={styles.input}
                  placeholder="your@email.com"
                  value={customerEmail}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomerEmail(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Special Notes</label>
                <textarea
                  className={styles.textarea}
                  placeholder="Any special requests..."
                  value={notes}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)}
                />
              </div>
              <div className={styles.confirmSummary}>
                <div><span>Time:</span><span>{selectedSlot}</span></div>
                <div><span>Guests:</span><span>{guests}</span></div>
                {selectedAllergies.length > 0 && (
                  <div><span>Allergies:</span><span>{selectedAllergies.join(', ')}</span></div>
                )}
              </div>
              <div className={styles.confirmBtns}>
                <button className={styles.btnSecondary} onClick={() => setBookingStep('select')}>Back</button>
                <button className={styles.btnPrimary} onClick={handleBookingSubmit}>Confirm</button>
              </div>
            </div>
          ) : (
            <div className={styles.bookingCard}>
              <h3 className={styles.bookingTitle}>Reserve a Table</h3>

              <div className={styles.formGroup}>
                <label className={styles.label}>Date</label>
                <input
                  type="date"
                  className={styles.input}
                  value={selectedDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Guests</label>
                <div className={styles.guestSelector}>
                  <button
                    className={styles.guestBtn}
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  >−</button>
                  <span className={styles.guestCount}>{guests}</span>
                  <button
                    className={styles.guestBtn}
                    onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  >+</button>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Time Slot</label>
                <div className={styles.slotsGrid}>
                  {restaurant.availableSlots.map((slot) => (
                    <button
                      key={slot.id}
                      disabled={!slot.available}
                      className={
                        !slot.available
                          ? styles.slotDisabled
                          : selectedSlot === slot.time
                          ? styles.slotSelected
                          : styles.slotBtn
                      }
                      onClick={() => slot.available && setSelectedSlot(slot.time)}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Food Allergies</label>
                <div className={styles.allergiesGrid}>
                  {ALLERGIES.map((allergy) => (
                    <button
                      key={allergy}
                      className={
                        selectedAllergies.includes(allergy)
                          ? styles.allergySelected
                          : styles.allergyBtn
                      }
                      onClick={() => toggleAllergy(allergy)}
                    >
                      {allergy}
                    </button>
                  ))}
                </div>
              </div>

              <button
                className={styles.bookBtn}
                disabled={!selectedSlot || !selectedTable}
                onClick={() => setBookingStep('confirm')}
              >
                {!selectedSlot || !selectedTable ? 'Select a slot and table' : 'Continue Booking'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
