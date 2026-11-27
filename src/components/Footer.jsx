import React from 'react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} — Intelligence, Built.
        </span>
        <span>
          Built with React, Three.js &amp; GSAP · Static GitHub Pages Architecture
        </span>
      </div>
    </footer>
  );
}
