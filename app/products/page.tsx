'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Code, Shield, Check, Zap, Lock, AlertTriangle, FileCheck, Bot, Globe } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import Link from 'next/link';

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState<'consumer' | 'developer'>('consumer');

  return (
    <div className="relative min-h-screen">
      <ParticleNetwork />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32">
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold">
              <NeonGlow color="primary" intensity="high">
                Products & Tools
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Powerful security tools for consumers and developers
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Tab Navigation */}
      <section className="relative py-8 border-b border-[var(--primary)]/20">
        <Container>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setActiveTab('consumer')}
              className={`px-6 py-3 font-heading font-semibold transition-all ${
                activeTab === 'consumer'
                  ? 'text-[var(--primary)] border-b-2 border-[var(--primary)]'
                  : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
              }`}
            >
              Consumer Tools
            </button>
            <button
              onClick={() => setActiveTab('developer')}
              className={`px-6 py-3 font-heading font-semibold transition-all ${
                activeTab === 'developer'
                  ? 'text-[var(--primary)] border-b-2 border-[var(--primary)]'
                  : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
              }`}
            >
              Developer Tools
            </button>
          </div>
        </Container>
      </section>

      {/* Consumer Tool */}
      {activeTab === 'consumer' && (
        <section className="relative py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="text-center mb-12">
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <NeonGlow color="primary" intensity="medium">
                    Live Website Scanner
                  </NeonGlow>
                </h2>
                <p className="text-lg text-[var(--foreground-muted)] max-w-3xl mx-auto">
                  Scan any website in real-time to detect drainers, phishing attempts, data leaks, and other threats
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <LiquidGlass className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/30">
                          <Search className="w-8 h-8 text-[var(--primary)]" />
                        </div>
                        <div>
                          <h3 className="font-heading text-2xl font-bold">Real-Time Threat Detection</h3>
                          <p className="text-[var(--foreground-muted)]">Instant analysis of websites for malicious patterns</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-subheading font-semibold text-[var(--foreground)]">Key Features:</h4>
                        <ul className="space-y-3">
                          {[
                            'AI-powered bot wallet accounts simulate user interactions',
                            'Detects wallet drainer scripts and malicious JavaScript',
                            'Identifies phishing attempts and fake websites',
                            'Scans for personal data leaks and privacy violations',
                            'Real-time risk scoring with detailed threat reports',
                          ].map((feature) => (
                            <li key={feature} className="flex items-start space-x-3">
                              <Check className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                              <span className="text-[var(--foreground-muted)]">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6 border-t border-[var(--primary)]/20">
                        <Link href="/pricing">
                          <Button variant="primary" size="lg" className="w-full">
                            Start Free Trial
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </LiquidGlass>
                </div>

                <div className="space-y-6">
                  <HolographicPanel>
                    <Card glass className="p-8">
                      <h3 className="font-heading text-2xl font-bold mb-6">How It Works</h3>
                      <div className="space-y-6">
                        {[
                          {
                            step: '1',
                            title: 'Enter Website URL',
                            description: 'Simply paste the website URL you want to scan',
                            icon: Globe,
                          },
                          {
                            step: '2',
                            title: 'AI Bot Analysis',
                            description: 'Our AI-powered bot wallets interact with the site to detect threats',
                            icon: Bot,
                          },
                          {
                            step: '3',
                            title: 'Threat Report',
                            description: 'Receive a comprehensive risk assessment with actionable insights',
                            icon: FileCheck,
                          },
                        ].map((step) => (
                          <div key={step.step} className="flex items-start space-x-4">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/30 flex items-center justify-center">
                              <step.icon className="w-6 h-6 text-[var(--primary)]" />
                            </div>
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-xs font-bold text-[var(--primary)]">STEP {step.step}</span>
                              </div>
                              <h4 className="font-subheading font-semibold text-[var(--foreground)] mb-1">
                                {step.title}
                              </h4>
                              <p className="text-sm text-[var(--foreground-muted)]">{step.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </HolographicPanel>
                </div>
              </div>

              {/* Threat Categories */}
              <div className="mt-12">
                <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                  Threat Categories Detected
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: AlertTriangle,
                      title: 'Wallet Drainers',
                      description: 'Malicious scripts that attempt to drain cryptocurrency wallets',
                      color: 'secondary',
                    },
                    {
                      icon: Lock,
                      title: 'Data Leaks',
                      description: 'Unsecured endpoints that expose personal information',
                      color: 'primary',
                    },
                    {
                      icon: Shield,
                      title: 'Phishing Sites',
                      description: 'Fake websites designed to steal credentials',
                      color: 'accent',
                    },
                  ].map((threat) => (
                    <Card key={threat.title} glass glow={threat.color as 'primary' | 'secondary' | 'accent'}>
                      <div className="space-y-4">
                        <div className={`inline-flex p-3 rounded-lg bg-[var(--${threat.color})]/10 border border-[var(--${threat.color})]/30`}>
                          <threat.icon className={`w-8 h-8 text-[var(--${threat.color})]`} />
                        </div>
                        <h4 className="font-heading text-xl font-bold">{threat.title}</h4>
                        <p className="text-sm text-[var(--foreground-muted)]">{threat.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      )}

      {/* Developer Tool */}
      {activeTab === 'developer' && (
        <section className="relative py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="text-center mb-12">
                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                  <NeonGlow color="secondary" intensity="medium">
                    Smart Contract Auditor
                  </NeonGlow>
                </h2>
                <p className="text-lg text-[var(--foreground-muted)] max-w-3xl mx-auto">
                  Comprehensive smart contract security analysis with AI-powered vulnerability detection
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <LiquidGlass className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-lg bg-[var(--secondary)]/10 border border-[var(--secondary)]/30">
                          <Code className="w-8 h-8 text-[var(--secondary)]" />
                        </div>
                        <div>
                          <h3 className="font-heading text-2xl font-bold">Multi-Layer Analysis</h3>
                          <p className="text-[var(--foreground-muted)]">Static, dynamic, and AI-powered analysis</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-subheading font-semibold text-[var(--foreground)]">Analysis Methods:</h4>
                        <ul className="space-y-3">
                          {[
                            'Static analysis for common vulnerabilities (reentrancy, overflow, etc.)',
                            'Dynamic fuzzing with property-based testing',
                            'AI-powered logic vulnerability detection using LLMs',
                            'Formal verification for critical functions',
                            'Gas optimization recommendations',
                            'Automated repair suggestions with code diffs',
                          ].map((feature) => (
                            <li key={feature} className="flex items-start space-x-3">
                              <Check className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                              <span className="text-[var(--foreground-muted)]">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6 border-t border-[var(--secondary)]/20 space-y-4">
                        <Link href="/pricing">
                          <Button variant="secondary" size="lg" className="w-full">
                            Get Started
                          </Button>
                        </Link>
                        <Link href="/developers">
                          <Button variant="ghost" size="lg" className="w-full">
                            View Documentation
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </LiquidGlass>
                </div>

                <div className="space-y-6">
                  <HolographicPanel>
                    <Card glass className="p-8">
                      <h3 className="font-heading text-2xl font-bold mb-6">Vulnerability Categories</h3>
                      <div className="space-y-4">
                        {[
                          { name: 'Reentrancy', severity: 'Critical', count: 12 },
                          { name: 'Access Control', severity: 'High', count: 8 },
                          { name: 'Integer Overflow', severity: 'Medium', count: 5 },
                          { name: 'Logic Errors', severity: 'High', count: 15 },
                          { name: 'Oracle Manipulation', severity: 'Critical', count: 3 },
                        ].map((vuln) => (
                          <div key={vuln.name} className="flex items-center justify-between p-4 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20">
                            <div>
                              <h4 className="font-subheading font-semibold text-[var(--foreground)]">{vuln.name}</h4>
                              <p className="text-xs text-[var(--foreground-muted)]">{vuln.severity} Severity</p>
                            </div>
                            <div className="text-right">
                              <span className="font-heading text-2xl font-bold text-[var(--secondary)]">{vuln.count}</span>
                              <p className="text-xs text-[var(--foreground-muted)]">found</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </HolographicPanel>
                </div>
              </div>

              {/* Integration Options */}
              <div className="mt-12">
                <h3 className="font-heading text-3xl font-bold mb-8 text-center">
                  Integration Options
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'CI/CD Integration',
                      description: 'Automated scanning in your deployment pipeline',
                      icon: Zap,
                    },
                    {
                      title: 'IDE Plugins',
                      description: 'Real-time vulnerability detection as you code',
                      icon: Code,
                    },
                    {
                      title: 'API Access',
                      description: 'Programmatic access to our scanning engine',
                      icon: Globe,
                    },
                  ].map((integration) => (
                    <Card key={integration.title} glass>
                      <div className="space-y-4">
                        <integration.icon className="w-8 h-8 text-[var(--primary)]" />
                        <h4 className="font-heading text-xl font-bold">{integration.title}</h4>
                        <p className="text-sm text-[var(--foreground-muted)]">{integration.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      )}

      <Footer />
    </div>
  );
}
