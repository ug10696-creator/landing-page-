
import React from 'react';
import { Feature, PricingPlan, Testimonial, FAQItem } from './types';

export const FEATURES: Feature[] = [
  {
    id: 'psy-coach',
    title: 'Detect Your Psychology Patterns',
    description: 'Real-time detection of revenge trading, FOMO, overconfidence. Get AI suggestions before you blow your account.',
    icon: 'Brain',
    color: '#8B5CF6',
    gridSize: 'md:col-span-2'
  },
  {
    id: 'pattern-rec',
    title: 'Instant Pattern Recognition',
    description: 'Lightning-fast analysis across your entire trading history. Identify profitable patterns in seconds.',
    icon: 'LineChart',
    color: '#3B82F6'
  },
  {
    id: 'prop-ready',
    title: 'Track Every Challenge',
    description: 'FTMO, MyForexFunds, SurgeTrader. Monitor drawdown limits, daily targets, win rate requirements.',
    icon: 'Trophy',
    color: '#06B6D4'
  },
  {
    id: 'auto-sync',
    title: 'Zero Manual Data Entry',
    description: 'One-click MT5 connection. Webhook integration. Trades sync automatically. You focus on trading.',
    icon: 'Zap',
    color: '#EC4899',
    gridSize: 'md:col-span-2'
  },
  {
    id: 'integrations',
    title: 'Connect Your Ecosystem',
    description: 'Slack notifications, Discord updates, Telegram alerts, TradingView webhooks, and more.',
    icon: 'Puzzle',
    color: '#F97316'
  },
  {
    id: 'real-time',
    title: 'See Every Metric Live',
    description: 'Win rate, risk-reward ratio, Sharpe ratio, drawdown tracking. Dashboard updates every second.',
    icon: 'TrendingUp',
    color: '#10B981'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Free',
    price: 0,
    annualPrice: 0,
    description: 'Great for getting started',
    features: [
      'Up to 50 trades per month',
      'Basic analytics (win rate, R:R)',
      'Email support (48-hour)',
      'Mobile app access',
      '1 MT5 account connection'
    ],
    cta: 'Start Free'
  },
  {
    name: 'Pro',
    price: 29,
    annualPrice: 290,
    description: 'Most popular for active traders',
    features: [
      'Unlimited trades',
      'Advanced AI Psychology Coach',
      'MT5 auto-sync + webhooks',
      'Priority chat support',
      '3 MT5 accounts',
      'Full analytics suite'
    ],
    cta: 'Start 14-Day Free Trial',
    recommended: true
  },
  {
    name: 'Elite',
    price: 99,
    annualPrice: 990,
    description: 'For professional teams',
    features: [
      'Everything in Pro',
      'Unlimited MT5 accounts',
      '24/7 Priority phone support',
      'Custom API access',
      'White-label options',
      'Dedicated account manager'
    ],
    cta: 'Contact Sales'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Arjun Mehta',
    role: 'Full-time Trader',
    company: 'Independent',
    quote: "The AI Psychology coach literally saved my account. It flagged my revenge trading patterns before I even realized I was tilted.",
    avatar: 'https://picsum.photos/seed/arjun/100/100',
    rating: 5
  },
  {
    id: '2',
    author: 'Priya Sharma',
    role: 'Founder',
    company: 'QuantFlow',
    quote: "Integrating our proprietary signals with EpicTrader's analytics has given our team a 20% edge in execution quality.",
    avatar: 'https://picsum.photos/seed/priya/100/100',
    rating: 5
  },
  {
    id: '3',
    author: 'Sarah Jenkins',
    role: 'Prop Trader',
    company: 'FTMO Funded',
    quote: "I passed my $200k challenge thanks to the drawdown alerts. The discipline this tool enforces is worth every penny.",
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How does the MT5 auto-sync work?",
    answer: "It's a read-only connection. We integrate directly with your broker via a secure webhook or MT5 EA. Your trades appear on the dashboard within seconds of execution."
  },
  {
    question: "Is my trading data secure?",
    answer: "We use bank-level AES-256 encryption. We never see your reasoning or strategy specifics—only the raw trade data for analytics. Your information is never shared with third parties."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel with one click from your dashboard. If you're on a paid plan, you'll retain access until the end of your billing cycle."
  },
  {
    question: "Does it work with prop firms?",
    answer: "Absolutely. We have specific modules for FTMO, MyForexFunds, and SurgeTrader that track your specific challenge rules and drawdown limits in real-time."
  }
];
