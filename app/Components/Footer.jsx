import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="footer-style">
      <div className="footer-container">
        <div className="footer-column">
          <h3 className="footer-heading"><Link href="/">HOME</Link></h3>
          <h3 className="footer-heading"><Link href="/series">SERIES</Link></h3>
          <h3 className="footer-heading"><Link href="/movies">MOVIES</Link></h3>
          <h3 className="footer-heading"><Link href="/songs">SONGS</Link></h3>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading"><Link href="/about">ABOUT US</Link></h3>
          <h3 className="footer-heading"><Link href="/helpcenter">HELP CENTER</Link></h3>
          <h3 className="footer-heading"><Link href="/contactus">CONTACT US</Link></h3>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">CONNECT WITH US</h3>
          <div className="footer-social-icons">
            <a href="https://twitter.com/" target="_blank">
              <img src="/twitter.svg" alt="Twitter" />
            </a>
            <a href="https://instagram.com/" target="_blank">
              <img src="/instagram.svg" alt="Instagram" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 AaoNextClone. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer