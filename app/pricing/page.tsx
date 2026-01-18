'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Code, Building } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      color: 'primary',
      features: [
        '5 website scans per month',
        'Basic threat detection',
        'Community support',
        'Access to training modules',
        'Basic smart contract scan (1 per month)',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Developer',
      price: '$49',
      period: 'per month',
      icon: Code,
      color: 'secondary',
      features: [
        'Unlimited website scans',
        'Advanced threat detection',
        'Smart contract auditing (10 per month)',
        'CI/CD integration',
        'API access',
        'Priority support',
        'Detailed vulnerability reports',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      icon: Building,
      color: 'accent',
      features: [
        'Everything in Developer',
        'Unlimited smart contract audits',
        'Custom integrations',
        'Dedicated support team',
        'SLA guarantees',
        'Custom research reports',
        'White-label options',
        'On-premise deployment',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <div className="relative min-h-screen">
      <ParticleNetwork />
      <Navbar />
      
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
                Pricing
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-3xl mx-auto">
              Choose the plan that fits your needs
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={plan.popular ? 'md:-mt-4' : ''}
              >
                <HolographicPanel>
                  <Card
                    glass
                    glow={plan.color as 'primary' | 'secondary' | 'accent'}
                    className={`h-full flex flex-col ${plan.popular ? 'border-2 border-[var(--secondary)]' : ''}`}
                  >
                    {plan.popular && (
                      <div className="text-center mb-4">
                        <span className="text-xs px-3 py-1 rounded-full bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/30">
                          Most Popular
                        </span>
                      </div>
                    )}
                    <div className="text-center mb-8">
                      <plan.icon className={`w-12 h-12 text-[var(--${plan.color})] mx-auto mb-4`} />
                      <h3 className="font-heading text-3xl font-bold mb-2">{plan.name}</h3>
                      <div className="mb-2">
                        <span className="font-heading text-4xl font-bold text-[var(--foreground)]">{plan.price}</span>
                        {plan.period !== 'forever' && (
                          <span className="text-[var(--foreground-muted)]">/{plan.period}</span>
                        )}
                      </div>
                    </div>
                    <ul className="space-y-4 mb-8 flex-grow">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                          <span className="text-[var(--foreground-muted)]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={plan.name === 'Enterprise' ? '/contact' : '/contact'}>
                      <Button
                        variant={plan.popular ? 'secondary' : 'primary'}
                        size="lg"
                        className="w-full"
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
