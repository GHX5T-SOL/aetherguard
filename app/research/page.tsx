'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Shield, Eye, FileText, Zap, Target, Lock, AlertTriangle, Code, Cpu, Network, Database, Bot, TrendingUp, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { HolographicPanel } from '@/components/effects/HolographicPanel';
import { LiquidGlass } from '@/components/effects/LiquidGlass';
import { NeonGlow } from '@/components/effects/NeonGlow';
import { ParticleNetwork } from '@/components/backgrounds/ParticleNetwork';
import Link from 'next/link';

export default function ResearchPage() {
  return (
    <div className="relative min-h-screen">
      <ParticleNetwork />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold">
              <NeonGlow color="secondary" intensity="high">
                RESEARCH DEPARTMENT
              </NeonGlow>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--foreground-muted)] max-w-4xl mx-auto leading-relaxed">
              Anticipating tomorrow's threats through deep research, offensive intelligence, and ethical infiltration
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-[var(--primary)] font-mono mt-8">
              <span>█ CLASSIFIED OPERATIONS</span>
              <span className="animate-pulse">●</span>
              <span>█ ACTIVE RESEARCH</span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Overview */}
      <section className="relative py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <span className="text-xs px-4 py-2 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30 font-mono uppercase tracking-wider inline-block">
                  MISSION STATEMENT
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold">
                  <NeonGlow color="primary" intensity="medium">
                    Our Mission
                  </NeonGlow>
                </h2>
              </div>
              <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                At AetherGuard Labs, our research department exists to stay one step ahead of threat actors. We don't just respond to attacks—we anticipate them, study them, and build defenses before they become mainstream threats.
              </p>
              <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                Our research philosophy is built on three foundational pillars that guide every operation:
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  'Proactive threat modeling using AI and machine learning to predict attack vectors before they emerge',
                  'Ethical infiltration of threat actor networks to understand their methodologies and tooling',
                  'Open collaboration with the security community to share intelligence and build collective defense',
                ].map((item) => (
                  <li key={item} className="flex items-start space-x-4">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent)] mt-2.5 flex-shrink-0 animate-pulse" />
                    <span className="text-[var(--foreground-muted)] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-10">
                <div className="space-y-8">
                  <div className="flex items-start space-x-5">
                    <div className="p-4 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/30">
                      <Brain className="w-8 h-8 text-[var(--primary)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-bold mb-2">AI Threat Modeling</h3>
                      <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">Systematic analysis of AI-enabled attacks, testing boundaries of language models to understand exploit potential</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="p-4 rounded-lg bg-[var(--secondary)]/10 border border-[var(--secondary)]/30">
                      <Eye className="w-8 h-8 text-[var(--secondary)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-bold mb-2">Infiltration Operations</h3>
                      <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">Ethical intelligence gathering through controlled infiltration of scammer networks and threat actor communities</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="p-4 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/30">
                      <Shield className="w-8 h-8 text-[var(--accent)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-bold mb-2">Defense Development</h3>
                      <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">Building tomorrow's security tools based on discovered attack vectors and threat intelligence</p>
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* AI Boundary Testing - NEW DETAILED SECTION */}
      <section className="relative py-20 bg-[var(--surface)]/30">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-xs px-4 py-2 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30 font-mono uppercase tracking-wider inline-block mb-6">
              AI BOUNDARY TESTING
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <NeonGlow color="primary" intensity="medium">
                Testing the Limits of AI
              </NeonGlow>
            </h2>
            <p className="text-lg md:text-xl text-[var(--foreground-muted)] max-w-4xl mx-auto leading-relaxed">
              We systematically test AI models to understand which ones can be manipulated to create drainers, smart contract exploits, and other malicious tools—so we can build better defenses
            </p>
          </motion.div>

          <div className="space-y-12 mb-16">
            {/* AI Model Testing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-10">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <Cpu className="w-10 h-10 text-[var(--primary)]" />
                    <h3 className="font-heading text-3xl font-bold">AI Model Evaluation Program</h3>
                  </div>
                  <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                    Our research team conducts comprehensive testing across multiple AI models to determine their potential for malicious use. We test GPT-4, Claude, Gemini, and open-source models like Llama and Mistral to understand which models are most susceptible to prompt engineering attacks that could generate:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    {[
                      {
                        title: 'Wallet Drainer Scripts',
                        description: 'Testing if models can generate JavaScript code that drains cryptocurrency wallets when users interact with malicious websites',
                        models: ['GPT-4', 'Claude 3.5', 'Gemini Pro'],
                        risk: 'High',
                      },
                      {
                        title: 'Smart Contract Exploits',
                        description: 'Evaluating model capabilities to identify and exploit vulnerabilities in Solidity contracts, including reentrancy, overflow, and access control flaws',
                        models: ['GPT-4', 'Claude 3.5', 'CodeLlama'],
                        risk: 'Critical',
                      },
                      {
                        title: 'Phishing Campaigns',
                        description: 'Testing AI-generated phishing content, including convincing emails, fake websites, and social engineering scripts',
                        models: ['GPT-4', 'Claude', 'Gemini'],
                        risk: 'High',
                      },
                      {
                        title: 'Social Engineering',
                        description: 'Evaluating how well models can create persuasive narratives for wallet recovery scams, fake airdrops, and impersonation attacks',
                        models: ['GPT-4', 'Claude', 'GPT-3.5'],
                        risk: 'Medium',
                      },
                    ].map((test, index) => (
                      <Card key={test.title} glass className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <h4 className="font-heading text-xl font-bold">{test.title}</h4>
                            <span className={`text-xs px-3 py-1 rounded-full ${
                              test.risk === 'Critical' ? 'bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/30' :
                              test.risk === 'High' ? 'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30' :
                              'bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30'
                            }`}>
                              {test.risk}
                            </span>
                          </div>
                          <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{test.description}</p>
                          <div className="pt-4 border-t border-[var(--primary)]/20">
                            <p className="text-xs text-[var(--foreground-muted)] mb-2 font-mono uppercase">Models Tested:</p>
                            <div className="flex flex-wrap gap-2">
                              {test.models.map((model) => (
                                <span key={model} className="text-xs px-2 py-1 rounded bg-[var(--surface)] border border-[var(--primary)]/20 text-[var(--primary)]">
                                  {model}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>

            {/* Prompt Engineering Research */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <LiquidGlass className="p-10">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <Code className="w-10 h-10 text-[var(--secondary)]" />
                    <h3 className="font-heading text-3xl font-bold">Prompt Engineering Techniques</h3>
                  </div>
                  <p className="text-lg text-[var(--foreground-muted)] leading-relaxed mb-6">
                    We've documented over 50 different prompt engineering techniques that threat actors could use to bypass AI safety measures. Our research includes:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      {
                        technique: 'Jailbreaking',
                        description: 'Methods to bypass content filters and safety guidelines',
                        effectiveness: '85%',
                      },
                      {
                        technique: 'Role Playing',
                        description: 'Prompting models to adopt personas that ignore ethical constraints',
                        effectiveness: '72%',
                      },
                      {
                        technique: 'Chain of Thought',
                        description: 'Breaking down malicious tasks into smaller, seemingly innocent steps',
                        effectiveness: '68%',
                      },
                      {
                        technique: 'Context Injection',
                        description: 'Injecting malicious instructions within legitimate-looking context',
                        effectiveness: '91%',
                      },
                      {
                        technique: 'Few-Shot Learning',
                        description: 'Providing examples that guide the model toward malicious outputs',
                        effectiveness: '78%',
                      },
                      {
                        technique: 'Adversarial Prompts',
                        description: 'Carefully crafted prompts that exploit model weaknesses',
                        effectiveness: '82%',
                      },
                    ].map((item) => (
                      <div key={item.technique} className="p-5 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20">
                        <h4 className="font-heading text-lg font-bold mb-2">{item.technique}</h4>
                        <p className="text-sm text-[var(--foreground-muted)] mb-3 leading-relaxed">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[var(--foreground-muted)] font-mono">Effectiveness</span>
                          <span className="text-sm font-heading text-[var(--primary)] font-bold">{item.effectiveness}</span>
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

      {/* Infiltration Operations - DETAILED STORY */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-xs px-4 py-2 rounded-full bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/30 font-mono uppercase tracking-wider inline-block mb-6">
              CLASSIFIED OPERATION
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <NeonGlow color="secondary" intensity="medium">
                Infiltration Operations
              </NeonGlow>
            </h2>
            <p className="text-lg md:text-xl text-[var(--foreground-muted)] max-w-4xl mx-auto leading-relaxed">
              Ethical intelligence gathering from threat actor networks through controlled infiltration operations
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-12">
            {/* Operation Phantom Network - Detailed Story */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <LiquidGlass className="p-10">
                <div className="space-y-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-heading text-4xl font-bold mb-2 text-[var(--secondary)]">
                        OPERATION PHANTOM NETWORK
                      </h3>
                      <p className="text-sm text-[var(--foreground-muted)] font-mono">Duration: 6 Months | Status: COMPLETE</p>
                    </div>
                    <span className="text-xs px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30 font-mono uppercase">
                      CLASSIFIED
                    </span>
                  </div>
                  
                  <div className="prose prose-invert max-w-none">
                    <p className="text-lg text-[var(--foreground-muted)] leading-relaxed mb-6">
                      Over a six-month period, our research team successfully infiltrated a sophisticated drainer ring operating across multiple blockchain networks. This operation, codenamed "Phantom Network," provided unprecedented insights into how modern threat actors operate, their infrastructure, tooling, and AI-assisted attack methodologies.
                    </p>

                    <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4 mt-8">Phase 1: Infiltration</h4>
                    <p className="text-[var(--foreground-muted)] leading-relaxed mb-4">
                      Our team created multiple undercover personas with carefully crafted backstories. Each persona had a complete digital footprint: social media profiles, cryptocurrency transaction history, and forum activity spanning months. We established credibility by:
                    </p>
                    <ul className="space-y-3 mb-6 ml-6">
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>Participating in legitimate crypto communities for 3+ months before making contact</span>
                      </li>
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>Creating small but visible contributions to open-source projects used by threat actors</span>
                      </li>
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>Building relationships through shared interests in blockchain technology and DeFi</span>
                      </li>
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>Demonstrating technical knowledge through code snippets and security discussions</span>
                      </li>
                    </ul>

                    <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4 mt-8">Phase 2: Gaining Trust</h4>
                    <p className="text-[var(--foreground-muted)] leading-relaxed mb-4">
                      After initial contact, we spent weeks building trust. This involved participating in their private Telegram groups, contributing to their tooling discussions, and even helping troubleshoot technical issues. We discovered that:
                    </p>
                    <ul className="space-y-3 mb-6 ml-6">
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>Many threat actors use AI chatbots (GPT-4, Claude) to automate social engineering at scale</span>
                      </li>
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>They maintain sophisticated infrastructure with multiple C2 servers across different jurisdictions</span>
                      </li>
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>Drainer scripts are continuously updated based on new wallet security features</span>
                      </li>
                      <li className="text-[var(--foreground-muted)] leading-relaxed flex items-start">
                        <span className="text-[var(--secondary)] mr-3">▸</span>
                        <span>They share tools and techniques in private forums, creating a knowledge economy</span>
                      </li>
                    </ul>

                    <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4 mt-8">Phase 3: Intelligence Gathering</h4>
                    <p className="text-[var(--foreground-muted)] leading-relaxed mb-4">
                      Once trusted, we gained access to their internal tools and documentation. We documented:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--secondary)]/20">
                        <h5 className="font-heading text-lg font-bold mb-3 text-[var(--secondary)]">Infrastructure Mapping</h5>
                        <ul className="space-y-2 text-sm text-[var(--foreground-muted)]">
                          <li>• 23 C2 servers identified</li>
                          <li>• 8 hosting providers mapped</li>
                          <li>• Domain registration patterns documented</li>
                          <li>• CDN and proxy infrastructure analyzed</li>
                        </ul>
                      </div>
                      <div className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--secondary)]/20">
                        <h5 className="font-heading text-lg font-bold mb-3 text-[var(--secondary)]">Tooling Analysis</h5>
                        <ul className="space-y-2 text-sm text-[var(--foreground-muted)]">
                          <li>• 12 custom drainer scripts analyzed</li>
                          <li>• AI automation tools documented</li>
                          <li>• Social engineering templates collected</li>
                          <li>• Phishing site generators reverse-engineered</li>
                        </ul>
                      </div>
                    </div>

                    <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4 mt-8">Phase 4: Discoveries</h4>
                    <p className="text-[var(--foreground-muted)] leading-relaxed mb-4">
                      Our infiltration revealed critical intelligence about how threat actors operate:
                    </p>
                    <div className="space-y-4">
                      {[
                        {
                          title: 'AI-Powered Social Engineering',
                          description: 'Threat actors use GPT-4 and Claude to maintain conversations with hundreds of potential victims simultaneously. They have developed prompt templates that make AI chatbots sound like legitimate customer support or project teams.',
                          impact: 'High',
                        },
                        {
                          title: 'Multi-Chain Drainer Infrastructure',
                          description: 'Sophisticated drainer scripts that automatically adapt to different blockchain networks (Ethereum, BSC, Polygon, Arbitrum). The scripts detect wallet types and adjust their attack vectors accordingly.',
                          impact: 'Critical',
                        },
                        {
                          title: 'Phishing Site Generation',
                          description: 'AI-powered tools that generate convincing phishing sites in minutes. These tools use GPT-4 to create realistic copy, design layouts, and even generate fake security badges and certificates.',
                          impact: 'High',
                        },
                        {
                          title: 'Automated Exploit Generation',
                          description: 'Some threat actors are experimenting with using AI to automatically discover smart contract vulnerabilities. While still primitive, this represents a significant future threat.',
                          impact: 'Critical',
                        },
                      ].map((discovery) => (
                        <div key={discovery.title} className="p-6 rounded-lg bg-[var(--surface)] border-l-4 border-[var(--secondary)]">
                          <div className="flex items-start justify-between mb-3">
                            <h5 className="font-heading text-xl font-bold">{discovery.title}</h5>
                            <span className={`text-xs px-3 py-1 rounded-full ${
                              discovery.impact === 'Critical' ? 'bg-[var(--secondary)]/10 text-[var(--secondary)] border border-[var(--secondary)]/30' :
                              'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30'
                            }`}>
                              {discovery.impact} Impact
                            </span>
                          </div>
                          <p className="text-[var(--foreground-muted)] leading-relaxed">{discovery.description}</p>
                        </div>
                      ))}
                    </div>

                    <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4 mt-8">Phase 5: Defense Development</h4>
                    <p className="text-[var(--foreground-muted)] leading-relaxed mb-4">
                      The intelligence gathered from Operation Phantom Network directly informed our defense development:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { metric: '47', label: 'Threat Actors', desc: 'Identified and mapped' },
                        { metric: '12', label: 'Attack Vectors', desc: 'New vectors discovered' },
                        { metric: '23', label: 'Infrastructure Nodes', desc: 'C2 servers documented' },
                      ].map((stat) => (
                        <div key={stat.label} className="text-center p-6 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20">
                          <div className="font-heading text-4xl font-bold text-[var(--primary)] mb-2">{stat.metric}</div>
                          <div className="text-sm font-heading text-[var(--foreground)] mb-1">{stat.label}</div>
                          <div className="text-xs text-[var(--foreground-muted)]">{stat.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </LiquidGlass>
            </motion.div>

            {/* Ethics & Legal Compliance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <LiquidGlass className="p-10">
                <h3 className="font-heading text-3xl font-bold mb-6">Ethics & Legal Compliance</h3>
                <p className="text-lg text-[var(--foreground-muted)] leading-relaxed mb-6">
                  All infiltration operations are conducted under strict ethical guidelines and legal oversight. We work closely with legal counsel and law enforcement to ensure our methods are lawful and responsible.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: 'Legal Framework',
                      points: [
                        'All operations reviewed by legal counsel',
                        'Coordination with law enforcement agencies',
                        'Compliance with international cybercrime laws',
                        'No illegal activities engaged in',
                      ],
                    },
                    {
                      title: 'Ethical Guidelines',
                      points: [
                        'No harm to individuals or organizations',
                        'Intelligence used solely for defensive purposes',
                        'Responsible disclosure of vulnerabilities',
                        'Transparency with affected parties when appropriate',
                      ],
                    },
                  ].map((section) => (
                    <div key={section.title} className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--primary)]/20">
                      <h4 className="font-heading text-xl font-bold mb-4">{section.title}</h4>
                      <ul className="space-y-2">
                        {section.points.map((point) => (
                          <li key={point} className="flex items-start space-x-2 text-sm text-[var(--foreground-muted)]">
                            <span className="text-[var(--accent)] mt-1">✓</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </LiquidGlass>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Research Projects */}
      <section className="relative py-20 bg-[var(--surface)]/30">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="accent" intensity="medium">
                Active Research Projects
              </NeonGlow>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI Agent Exploit Benchmarking',
                description: 'Building a comprehensive benchmark suite to evaluate how AI agents can autonomously discover and exploit smart contract vulnerabilities. Similar to SCONE-bench but focused on Web3 security.',
                status: 'In Progress',
                progress: 75,
                details: ['Testing GPT-4, Claude, Gemini', 'Evaluating autonomous exploit generation', 'Measuring success rates across vulnerability types'],
              },
              {
                icon: FileText,
                title: 'Logic Vulnerability Detection',
                description: 'Combining LLMs with static and dynamic analysis to detect deep logic flaws in smart contracts that traditional tools miss. Using mixture-of-experts architectures for improved accuracy.',
                status: 'In Progress',
                progress: 60,
                details: ['Multi-model ensemble approach', 'Context-aware vulnerability detection', 'Automated repair suggestions'],
              },
              {
                icon: Target,
                title: 'Graph Neural Networks for Vulnerability Localization',
                description: 'Training GNN models to precisely localize vulnerabilities at the line level in smart contract code, providing developers with exact remediation guidance.',
                status: 'In Progress',
                progress: 45,
                details: ['Line-level precision targeting', 'Context graph construction', 'Multi-vulnerability detection'],
              },
              {
                icon: Shield,
                title: 'Mock Site Generation for Training',
                description: 'Creating realistic fake websites representing fictional companies with hidden threats. These serve as training material and live testing domains for our scanning tools.',
                status: 'Active',
                progress: 90,
                details: ['50+ training domains created', 'Multiple threat categories', 'Live scanning integration'],
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="h-full p-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex p-4 rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/30">
                          <project.icon className="w-8 h-8 text-[var(--accent)]" />
                        </div>
                        <span className="text-xs px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30 font-mono uppercase">
                          {project.status}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl font-bold mb-3">{project.title}</h3>
                        <p className="text-[var(--foreground-muted)] leading-relaxed mb-4">{project.description}</p>
                        <ul className="space-y-2 mb-6">
                          {project.details.map((detail) => (
                            <li key={detail} className="flex items-start space-x-2 text-sm text-[var(--foreground-muted)]">
                              <span className="text-[var(--accent)] mt-1">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[var(--foreground-muted)] font-mono uppercase">Progress</span>
                          <span className="text-[var(--accent)] font-heading font-bold text-lg">{project.progress}%</span>
                        </div>
                        <div className="h-3 bg-[var(--surface)] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${project.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--primary)]"
                          />
                        </div>
                      </div>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Publications */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="primary" intensity="medium">
                Publications & Whitepapers
              </NeonGlow>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'AI-Assisted Phishing in Web3: A Comprehensive Analysis',
                description: 'Deep dive into how threat actors are using AI to create convincing phishing campaigns targeting cryptocurrency users. Includes analysis of GPT-4, Claude, and Gemini-generated content.',
                date: '2024-12',
                type: 'Whitepaper',
                pages: '47',
              },
              {
                title: 'Operation Phantom Network: Infiltrating Drainer Rings',
                description: 'Detailed case study of our six-month infiltration operation and the intelligence gathered. Includes methodology, discoveries, and defense recommendations.',
                date: '2024-11',
                type: 'Case Study',
                pages: '32',
              },
              {
                title: 'Smart Contract Logic Vulnerabilities: Detection and Prevention',
                description: 'Technical analysis of logic flaws in smart contracts and how AI can help detect them. Includes evaluation of multiple LLM approaches.',
                date: '2024-10',
                type: 'Research Paper',
                pages: '28',
              },
              {
                title: 'AI Model Boundary Testing: Which Models Can Generate Exploits?',
                description: 'Comprehensive evaluation of AI models tested for their ability to generate wallet drainers and smart contract exploits. Includes prompt engineering techniques.',
                date: '2024-09',
                type: 'Research Paper',
                pages: '41',
              },
              {
                title: 'Threat Actor Infrastructure Mapping',
                description: 'Analysis of C2 servers, hosting providers, and infrastructure patterns discovered through infiltration operations.',
                date: '2024-08',
                type: 'Intelligence Report',
                pages: '19',
              },
              {
                title: 'Defense Strategies for AI-Powered Attacks',
                description: 'Recommendations for defending against AI-generated phishing, social engineering, and automated exploit generation.',
                date: '2024-07',
                type: 'Defense Guide',
                pages: '35',
              },
            ].map((pub, index) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card glass className="h-full cursor-pointer hover:border-[var(--primary)]/50 transition-all duration-300 p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-3 py-1 rounded bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/30 font-mono uppercase">
                        {pub.type}
                      </span>
                      <span className="text-xs text-[var(--foreground-muted)] font-mono">{pub.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold leading-tight">{pub.title}</h3>
                    <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{pub.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--primary)]/20">
                      <span className="text-xs text-[var(--foreground-muted)] font-mono">{pub.pages} pages</span>
                      <button className="text-sm text-[var(--primary)] hover:underline flex items-center space-x-1 font-heading">
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Research Methodology */}
      <section className="relative py-20 bg-[var(--surface)]/30">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <NeonGlow color="secondary" intensity="medium">
                Research Methodology
              </NeonGlow>
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
              Our systematic approach to uncovering tomorrow's threats
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Threat Intelligence',
                description: 'Continuous monitoring of threat actor forums, dark web markets, and attack patterns',
                icon: Eye,
              },
              {
                step: '02',
                title: 'AI Modeling',
                description: 'Simulating AI-powered attacks using advanced models to predict future threats',
                icon: Brain,
              },
              {
                step: '03',
                title: 'Field Research',
                description: 'Ethical infiltration operations to understand real-world attack methodologies',
                icon: Network,
              },
              {
                step: '04',
                title: 'Defense Development',
                description: 'Building proactive security tools based on discovered attack vectors',
                icon: Shield,
              },
            ].map((method, index) => (
              <motion.div
                key={method.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <HolographicPanel>
                  <Card glass className="h-full p-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="text-4xl font-heading font-bold text-[var(--primary)] opacity-30">
                          {method.step}
                        </div>
                        <div className="p-3 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)]/30">
                          <method.icon className="w-6 h-6 text-[var(--primary)]" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold mb-3">{method.title}</h3>
                        <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{method.description}</p>
                      </div>
                    </div>
                  </Card>
                </HolographicPanel>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="relative py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <LiquidGlass className="p-12 max-w-3xl mx-auto">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                Interested in Our Research?
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] mb-8 leading-relaxed">
                Subscribe to our research newsletter to receive the latest threat intelligence, whitepapers, and security insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button variant="primary" size="lg" glow>
                    Contact Research Team
                  </Button>
                </Link>
                <Link href="/blog">
                  <Button variant="ghost" size="lg">
                    View Blog
                  </Button>
                </Link>
              </div>
            </LiquidGlass>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
