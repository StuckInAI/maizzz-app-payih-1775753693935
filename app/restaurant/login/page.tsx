'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft, FiHome } from 'react-icons/fi';

export default function RestaurantLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    router.push('/restaurant/dashboard');
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Restaurant login with ${provider}`);
    router.push('/restaurant/dashboard');
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.leftPanel}>
        <div className={styles.leftContent}>
          <Link href="/" className={styles.backLink}>
            <FiArrowLeft />
            Back to Home
          </Link>
          <div className={styles.brandSection}>
            <span className={styles.logo}>MAIZ</span>
            <span className={styles.portalBadge}>Restaurant Portal</span>
            <h2 className={styles.tagline}>Manage your reservations effortlessly</h2>
            <p className={styles.subTagline}>
              Powerful tools to handle bookings, tables, and customer preferences
            </p>
          </div>
          <div className={styles.features}>
            <div className={styles.feature}>
              <FiHome className={styles.featureIconSvg} />
              <span>Table management dashboard</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📅</span>
              <span>Gantt chart scheduling</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⚠️</span>
              <span>Allergy tracking & alerts</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📊</span>
              <span>Reservation analytics</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          <h1 className={styles.formTitle}>Restaurant Sign In</h1>
          <p className={styles.formSubtitle}>Access your restaurant management dashboard</p>

          {/* Demo credentials */}
          <div className={styles.demoCredentials}>
            <p><strong>Demo:</strong> manager@labella.com / password123</p>
          </div>

          {/* Social Login */}
          <div className={styles.socialButtons}>
            <button className={styles.socialBtn} onClick={() => handleSocialLogin('Google')}>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
            <button className={styles.socialBtnFacebook} onClick={() => handleSocialLogin('Facebook')}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className={styles.divider}>
            <span>or sign in with email</span>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Email</label>
              <div className={styles.inputWrapper}>
                <FiMail className={styles.inputIcon} />
                <input
                  type="email"
                  className={styles.inputWithIcon}
                  placeholder="manager@restaurant.com"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Password</label>
              <div className={styles.inputWrapper}>
                <FiLock className={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={styles.inputWithIcon}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>
            <button type="submit" className={styles.submitBtn}>Sign In to Dashboard</button>
          </form>

          <p className={styles.consumerLink}>
            Looking to make a reservation?{' '}
            <Link href="/consumer/login">Customer Sign In →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
