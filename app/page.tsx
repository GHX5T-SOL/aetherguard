'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Code, Search, TrendingUp, FileCheck, Zap, ArrowRight, Brain, Eye, Lock, Target, AlertTriangle, Network, Database } from 'lucide-react';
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
      
      {/* Hero Section - Enhanced Ghost in the Shell Style */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/8 via-transparent to-[var(--secondary)]/6" />
          <ScanBeam active={true} />
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(0, 217, 255, 0.03) 2px,
              rgba(0, 217, 255, 0.03) 4px
            )`
          }} />
        </div>
        
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-10"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
            >
              <NeonGlow color="primary" intensity="high">
                <GlitchText text="AETHERGUARD" intensity="low" />
              </NeonGlow>
              <br />
              <span className="text-[var(--foreground)] text-4xl md:text-6xl lg:text-7xl">LABS</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto font-subheading leading-relaxed">
                {COMPANY_TAGLINE}
              </p>
              <div className="flex items-center justify-center space-x-6 text-sm text-[var(--primary)] font-mono">
                <span>█ SYSTEM ONLINE</span>
                <span className="animate-pulse">●</span>
                <span>█ THREAT DETECTION ACTIVE</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-4"
            >
              <Link href="/pricing">
                <Button variant="primary" size="lg" glow className="font-heading min-w-[200px]">
                  INITIALIZE SCAN
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="ghost" size="lg" className="font-heading min-w-[200px]">
                  VIEW SYSTEMS
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Threat Landscape Section - New */}
      <section className="relative py-20 border-t border-[var(--primary)]/20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="secondary" intensity="medium">
                THREAT LANDSCAPE ANALYSIS
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Real-time intelligence on emerging Web3 security threats
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: AlertTriangle, label: 'Active Threats', value: '1,247', color: 'secondary' },
              { icon: Target, label: 'Vulnerabilities', value: '3,891', color: 'primary' },
              { icon: Network, label: 'Networks Monitored', value: '12', color: 'accent' },
              { icon: Database, label: 'Threat Intel Records', value: '850K+', color: 'primary' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass glow={stat.color as 'primary' | 'secondary' | 'accent'}>
                    <div className="text-center space-y-3">
                      <stat.icon className={`w-10 h-10 text-[var(--${stat.color})] mx-auto`} />
                      <div className="font-heading text-3xl font-bold text-[var(--foreground)]">
                        {stat.value}
                      </div>
                      <div className="text-sm text-[var(--foreground-muted)] font-mono uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Value Propositions - Enhanced */}
      <section className="relative py-20 bg-[var(--surface)]/30">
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
                CORE CAPABILITIES
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Three integrated defense systems working in harmony
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                title: 'CONSUMER SCANNER',
                subtitle: 'Live Threat Detection',
                description: 'AI-powered bot wallets scan websites in real-time, detecting drainers, phishing attempts, and data leaks before they can cause harm.',
                features: ['Real-time scanning', 'AI bot analysis', 'Risk scoring', 'Threat categorization'],
                color: 'primary',
                href: '/products',
              },
              {
                icon: Code,
                title: 'DEVELOPER TOOLS',
                subtitle: 'Smart Contract Security',
                description: 'Comprehensive auditing with static analysis, AI logic detection, dynamic fuzzing, and automated vulnerability reporting.',
                features: ['Multi-layer analysis', 'CI/CD integration', 'Automated fixes', 'Formal verification'],
                color: 'secondary',
                href: '/products',
              },
              {
                icon: Brain,
                title: 'RESEARCH LAB',
                subtitle: 'Offensive Intelligence',
                description: 'Deep research into AI threats, ethical infiltration of threat networks, and proactive defense development.',
                features: ['AI threat modeling', 'Infiltration ops', 'Threat intelligence', 'Defense R&D'],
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
                  <Card glass holographic glow={item.color as 'primary' | 'secondary' | 'accent'} className="h-full">
                    <div className="space-y-6">
                      <div className="flex items-start justify-between">
                        <div className={`inline-flex p-4 rounded-lg bg-[var(--${item.color})]/10 border border-[var(--${item.color})]/30`}>
                          <item.icon className={`w-10 h-10 text-[var(--${item.color})]`} />
                        </div>
                        <span className="text-xs px-3 py-1 rounded-full bg-[var(--${item.color})]/10 text-[var(--${item.color})] border border-[var(--${item.color})]/30 font-mono uppercase">
                          {item.subtitle}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl font-bold mb-2 text-[var(--foreground)]">
                          {item.title}
                        </h3>
                        <p className="text-[var(--foreground-muted)] mb-4">
                          {item.description}
                        </p>
                      </div>
                      <ul className="space-y-2">
                        {item.features.map((feature) => (
                          <li key={feature} className="flex items-center space-x-2 text-sm text-[var(--foreground-muted)]">
                            <div className={`w-1.5 h-1.5 rounded-full bg-[var(--${item.color})]`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href={item.href}>
                        <Button variant="ghost" size="sm" className="w-full font-heading">
                          ACCESS SYSTEM <ArrowRight className="ml-2 w-4 h-4" />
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

      {/* Research Spotlight - Enhanced */}
      <section className="relative py-20 border-t border-[var(--primary)]/20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4 mb-6">
                <span className="text-xs px-3 py-1 rounded-full bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/30 font-mono uppercase">
                  CLASSIFIED OPERATION
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold">
                  <NeonGlow color="secondary" intensity="medium">
                    OPERATION PHANTOM NETWORK
                  </NeonGlow>
                </h2>
              </div>
              <p className="text-lg text-[var(--foreground-muted)] mb-6 leading-relaxed">
                Our research division successfully infiltrated a sophisticated drainer ring operating across multiple blockchain networks. 
                This six-month operation provided unprecedented intelligence on threat actor methodologies, infrastructure, and AI-assisted attack patterns.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Threat Actors', value: '47', unit: 'mapped' },
                  { label: 'Attack Vectors', value: '12', unit: 'discovered' },
                  { label: 'Infrastructure', value: '23', unit: 'nodes' },
                  { label: 'Duration', value: '6', unit: 'months' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20">
                    <div className="font-heading text-3xl font-bold text-[var(--primary)] mb-1">{stat.value}</div>
                    <div className="text-xs text-[var(--foreground-muted)] uppercase font-mono">{stat.label}</div>
                    <div className="text-xs text-[var(--foreground-muted)]">{stat.unit}</div>
                  </div>
                ))}
              </div>
              <Link href="/research">
                <Button variant="secondary" size="lg" className="font-heading">
                  VIEW FULL REPORT <ArrowRight className="ml-2 w-4 h-4" />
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
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--secondary)]/20">
                    <span className="text-[var(--foreground-muted)] font-mono text-sm">OPERATION STATUS</span>
                    <span className="text-[var(--accent)] font-heading font-bold">COMPLETE</span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: 'Intelligence Gathered', progress: 100 },
                      { label: 'Threat Actor Mapping', progress: 100 },
                      { label: 'Infrastructure Analysis', progress: 95 },
                      { label: 'Defense Development', progress: 85 },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-[var(--foreground-muted)]">{item.label}</span>
                          <span className="text-sm font-heading text-[var(--primary)]">{item.progress}%</span>
                        </div>
                        <div className="h-2 bg-[var(--surface)] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Live Scan Widget Demo - Enhanced */}
      <section className="relative py-20 bg-[var(--surface)]/30">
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
                LIVE THREAT SCANNER
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Test our AI-powered detection system in real-time
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <LiquidGlass className="p-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                  <span className="text-sm font-mono text-[var(--foreground-muted)] uppercase">Scanner Active</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground-muted)] mb-2 font-mono uppercase">
                    Target URL
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="text"
                      value={scanUrl}
                      onChange={(e) => setScanUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="flex-1 px-4 py-3 bg-[var(--surface)] border border-[var(--primary)]/30 rounded-lg text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:border-[var(--primary)] transition-colors font-mono"
                    />
                    <Button
                      variant="primary"
                      onClick={handleScan}
                      disabled={!scanUrl || isScanning}
                      className="font-heading"
                    >
                      {isScanning ? 'SCANNING...' : 'SCAN'}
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
                      <span className="text-[var(--foreground-muted)] font-mono text-sm">Analyzing target...</span>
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
                    className="space-y-4 p-6 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--foreground-muted)] font-mono uppercase text-sm">Risk Assessment</span>
                      <span className={`font-heading text-4xl font-bold ${
                        scanResult.risk < 30 ? 'text-[var(--accent)]' :
                        scanResult.risk < 60 ? 'text-[var(--primary)]' :
                        'text-[var(--secondary)]'
                      }`}>
                        {scanResult.risk}%
                      </span>
                    </div>
                    <div className="space-y-2 pt-4 border-t border-[var(--primary)]/20">
                      <p className="text-sm font-medium text-[var(--foreground)] font-mono uppercase mb-2">Threats Detected:</p>
                      {scanResult.threats.map((threat, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-[var(--foreground-muted)]">
                          <AlertTriangle className="w-4 h-4 text-[var(--secondary)]" />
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

      {/* Statistics Dashboard - Enhanced */}
      <section className="relative py-20 border-t border-[var(--primary)]/20">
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
                SYSTEM METRICS
              </NeonGlow>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: FileCheck, label: 'Contracts Audited', value: 12500, suffix: '+', color: 'primary' },
              { icon: Search, label: 'Websites Scanned', value: 850000, suffix: '+', color: 'secondary' },
              { icon: Shield, label: 'Vulnerabilities Found', value: 3400, suffix: '+', color: 'accent' },
              { icon: Brain, label: 'AI Models Trained', value: 24, suffix: '', color: 'primary' },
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
                    <stat.icon className={`w-10 h-10 text-[var(--${stat.color})] mx-auto mb-4`} />
                    <div className={`font-heading text-3xl md:text-4xl font-bold text-[var(--${stat.color})] mb-2`}>
                      <StatCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-sm text-[var(--foreground-muted)] font-mono uppercase tracking-wider">{stat.label}</p>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust Signals - Enhanced */}
      <section className="relative py-20 bg-[var(--surface)]/30">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
              TRUSTED BY SECURITY LEADERS
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              {['PARTNER 01', 'PARTNER 02', 'PARTNER 03', 'PARTNER 04'].map((partner) => (
                <div key={partner} className="text-[var(--foreground-muted)] font-heading text-lg font-mono">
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
