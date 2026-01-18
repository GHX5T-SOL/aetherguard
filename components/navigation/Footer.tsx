'use client';

import React from 'react';
import Link from 'next/link';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { COMPANY_NAME, SOCIAL_LINKS, CONTACT_EMAIL, NAV_LINKS } from '@/lib/constants';
import { Container } from '@/components/ui/Container';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--primary)]/20 glass mt-20">
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-xl font-bold text-[var(--primary)]">
              {COMPANY_NAME}
            </h3>
            <p className="text-sm text-[var(--foreground-muted)]">
              Defending Web3 in the Age of AI — One Contract, One Scan, One Insight at a Time
            </p>
            <div className="flex space-x-4">
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-4">
              Products
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Website Scanner
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Smart Contract Audit
                </Link>
              </li>
              <li>
                <Link
                  href="/training"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Training Academy
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/research"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Research
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--primary)]/20 pt-8 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-[var(--foreground-muted)]">
              © {currentYear} {COMPANY_NAME}. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacy"
                className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-[var(--foreground-muted)] hover:text-[var(--primary)] transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
