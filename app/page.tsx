'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Code, Search, TrendingUp, Users, FileCheck, Zap, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { GlitchText } from '@/components/effects/GlitchText';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import { ScanBeam } from '@/components/animations/ScanBeam';
import { COMPANY_NAME, COMPANY_TAGLINE } from '@/lib/constants';
import Link from 'next/link';

// Statistics counter component
const StatCounter: React.FC<{ end: number; suffix?: string; prefix?: string }> = ({ end, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export default function Home() {
  const [scanUrl, setScanUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<{ risk: number; threats: string[] } | null>(null);

  const handleScan = () => {
    if (!scanUrl) return;
    setIsScanning(true);
    setTimeout(() => {
      setScanResult({
        risk: Math.floor(Math.random() * 40) + 10,
        threats: ['Potential wallet drainer detected', 'Suspicious JavaScript patterns', 'Unverified smart contract'],
      });
      setIsScanning(false);
    }, 2000);
  };

  return (
    <div className="relative min-h-screen">
      <ParticleNetwork />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/5 via-transparent to-[var(--secondary)]/5" />
          <ScanBeam active={true} />
        </div>
        
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold"
            >
              <NeonGlow color="primary" intensity="high">
                <GlitchText text="Defending Web3" intensity="low" />
              </NeonGlow>
              <br />
              <span className="text-[var(--foreground)]">in the Age of AI</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto"
            >
              {COMPANY_TAGLINE}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/pricing">
                <Button variant="primary" size="lg" glow>
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="ghost" size="lg">
                  Watch Demo
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Value Propositions */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="primary" intensity="medium">
                Three Pillars of Protection
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Comprehensive security solutions for consumers and developers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                title: 'Consumer Scanner',
                description: 'Live website scanning with AI-powered bot wallets to detect drainers, phishing, and data leaks in real-time.',
                color: 'primary',
                href: '/products',
              },
              {
                icon: Code,
                title: 'Developer Tools',
                description: 'Advanced smart contract auditing with static analysis, AI logic detection, and automated vulnerability reporting.',
                color: 'secondary',
                href: '/products',
              },
              {
                icon: Shield,
                title: 'Research Lab',
                description: 'Deep research into AI threats, infiltration of scammer networks, and proactive defense development.',
                color: 'accent',
                href: '/research',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <HolographicPanel>
                  <Card glass holographic glow={item.color as 'primary' | 'secondary' | 'accent'}>
                    <div className="space-y-4">
                      <div className={`inline-flex p-3 rounded-lg bg-[var(--${item.color})]/10 border border-[var(--${item.color})]/30`}>
                        <item.icon className={`w-8 h-8 text-[var(--${item.color})]`} />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-[var(--foreground)]">
                        {item.title}
                      </h3>
                      <p className="text-[var(--foreground-muted)]">
                        {item.description}
                      </p>
                      <Link href={item.href}>
                        <Button variant="ghost" size="sm" className="w-full">
                          Learn More <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Research Spotlight */}
      <section className="relative py-20 bg-[var(--surface)]/50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                <NeonGlow color="secondary" intensity="medium">
                  Operation Phantom Network
                </NeonGlow>
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] mb-6">
                Our research team successfully infiltrated a real drainer ring to understand their tactics, tooling, and AI-assisted attack methods. This intelligence directly informs our detection algorithms and defense strategies.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Discovered 12 new attack vectors',
                  'Mapped infrastructure and C2 servers',
                  'Identified AI-powered social engineering patterns',
                  'Published findings in security community',
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span className="text-[var(--foreground-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/research">
                <Button variant="secondary" size="lg">
                  Explore Research <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--foreground-muted)]">Infiltration Duration</span>
                    <span className="font-heading text-2xl text-[var(--primary)]">6 months</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--foreground-muted)]">Threat Actors Mapped</span>
                    <span className="font-heading text-2xl text-[var(--secondary)]">47</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--foreground-muted)]">Attack Vectors Discovered</span>
                    <span className="font-heading text-2xl text-[var(--accent)]">12</span>
                  </div>
                  <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden mt-8">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]"
                    />
                  </div>
                  <p className="text-sm text-[var(--foreground-muted)] text-center">Research Progress</p>
                </div>
              </LiquidGlass>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Live Scan Widget Demo */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="accent" intensity="medium">
                Try Our Scanner
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Enter any website URL to see our AI-powered threat detection in action
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <LiquidGlass className="p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2">
                    Website URL
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={scanUrl}
                      onChange={(e) => setScanUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="flex-1 px-4 py-3 bg-[var(--surface)] border border-[var(--primary)]/30 rounded-lg text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:border-[var(--primary)] transition-colors"
                    />
                    <Button
                      variant="primary"
                      onClick={handleScan}
                      disabled={!scanUrl || isScanning}
                    >
                      {isScanning ? 'Scanning...' : 'Scan'}
                    </Button>
                  </div>
                </div>

                {isScanning && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
                      <span className="text-[var(--foreground-muted)]">Analyzing website...</span>
                    </div>
                    <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 2 }}
                        className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]"
                      />
                    </div>
                  </motion.div>
                )}

                {scanResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--foreground-muted)]">Risk Score</span>
                      <span className={`font-heading text-3xl ${
                        scanResult.risk < 30 ? 'text-[var(--accent)]' :
                        scanResult.risk < 60 ? 'text-[var(--primary)]' :
                        'text-[var(--secondary)]'
                      }`}>
                        {scanResult.risk}%
                      </span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[var(--foreground)]">Threats Detected:</p>
                      {scanResult.threats.map((threat, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-[var(--foreground-muted)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[var(--secondary)]" />
                          <span>{threat}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </LiquidGlass>
          </motion.div>
        </Container>
      </section>

      {/* Statistics Dashboard */}
      <section className="relative py-20 bg-[var(--surface)]/50">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="primary" intensity="medium">
                By The Numbers
              </NeonGlow>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: FileCheck, label: 'Contracts Audited', value: 12500, suffix: '+' },
              { icon: Search, label: 'Websites Scanned', value: 850000, suffix: '+' },
              { icon: Shield, label: 'Vulnerabilities Found', value: 3400, suffix: '+' },
              { icon: Users, label: 'Active Users', value: 12500, suffix: '+' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="text-center">
                    <stat.icon className="w-8 h-8 text-[var(--primary)] mx-auto mb-4" />
                    <div className="font-heading text-3xl md:text-4xl font-bold text-[var(--primary)] mb-2">
                      <StatCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-sm text-[var(--foreground-muted)]">{stat.label}</p>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust Signals */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
              Trusted By Security Leaders
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              {['Partner 1', 'Partner 2', 'Partner 3', 'Partner 4'].map((partner) => (
                <div key={partner} className="text-[var(--foreground-muted)] font-subheading text-lg">
                  {partner}
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
