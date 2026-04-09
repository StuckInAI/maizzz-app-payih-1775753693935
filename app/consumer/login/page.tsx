'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';

export default function ConsumerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (isRegistering && !name) {
      setError('Please enter your name');
      return;
    }
    // Simulate auth
    router.push('/restaurants');
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    router.push('/restaurants');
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
            <h2 className={styles.tagline}>Reserve your perfect dining experience</h2>
            <p className={styles.subTagline}>
              Join thousands of food lovers discovering amazing restaurants
            </p>
          </div>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🍽️</span>
              <span>Browse 500+ restaurants</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⚡</span>
              <span>Instant reservations</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⭐</span>
              <span>Verified reviews</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          <h1 className={styles.formTitle}>
            {isRegistering ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className={styles.formSubtitle}>
            {isRegistering
              ? 'Sign up to start booking restaurants'
              : 'Sign in to manage your reservations'}
          </p>

          {/* Social Login */}
          <div className={styles.socialButtons}>
            <button
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('Google')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
            <button
              className={styles.socialBtnFacebook}
              onClick={() => handleSocialLogin('Facebook')}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className={styles.divider}>
            <span>or continue with email</span>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            {isRegistering && (
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="John Doe"
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                />
              </div>
            )}
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>Email</label>
              <div className={styles.inputWrapper}>
                <FiMail className={styles.inputIcon} />
                <input
                  type="email"
                  className={styles.inputWithIcon}
                  placeholder="your@email.com"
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
            <button type="submit" className={styles.submitBtn}>
              {isRegistering ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className={styles.switchText}>
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              className={styles.switchBtn}
              onClick={() => { setIsRegistering((v) => !v); setError(''); }}
            >
              {isRegistering ? 'Sign In' : 'Sign Up'}
            </button>
          </p>

          <p className={styles.restaurantLink}>
            Own a restaurant?{' '}
            <Link href="/restaurant/login">Restaurant Portal →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
