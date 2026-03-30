import { Link } from 'react-router-dom';
import { Rocket, Zap, Building2, Database, Globe, AlertCircle } from 'lucide-react';

export default function Opportunities() {
  const sectors = [
    {
      icon: Rocket,
      title: 'Space & Aerospace',
      description: 'Companies advancing satellite technology, launch services, and space exploration infrastructure.',
      examples: ['SpaceX', 'Rocket Lab', 'Planet Labs'],
    },
    {
      icon: Zap,
      title: 'Artificial Intelligence',
      description: 'Leading AI platforms, large language models, and machine learning infrastructure companies.',
      examples: ['OpenAI ecosystem', 'Anthropic', 'Scale AI'],
    },
    {
      icon: Building2,
      title: 'Financial Technology',
      description: 'Payment processors, banking infrastructure, and next-generation financial services platforms.',
      examples: ['Stripe', 'Plaid', 'Checkout.com'],
    },
    {
      icon: Database,
      title: 'Data Infrastructure',
      description: 'Enterprise data platforms, analytics tools, and business intelligence companies.',
      examples: ['Databricks', 'Snowflake', 'Confluent'],
    },
    {
      icon: Globe,
      title: 'Internet Infrastructure',
      description: 'Cloud services, developer tools, and next-generation internet infrastructure providers.',
      examples: ['Cloudflare', 'Vercel', 'Notion'],
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Private Market Opportunities
          </h1>
          <p className="text-xl text-gray-300">
            Access to late-stage private companies across innovative sectors
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            5Cap monitors secondary markets for opportunities involving late-stage private companies across
            sectors such as aerospace, artificial intelligence, financial technology, and advanced software
            infrastructure.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Examples of companies that often attract investor interest include globally recognised private technology
            leaders. However, availability depends entirely on shareholder liquidity and market conditions.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed font-medium text-primary">
            No opportunity is guaranteed and allocations are limited.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            Target Sectors
          </h2>
          <div className="space-y-6">
            {sectors.map((sector, index) => {
              const Icon = sector.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Icon className="text-accent" size={28} />
                      </div>
                    </div>
                    <div className="ml-6 flex-grow">
                      <h3 className="text-2xl font-bold text-primary mb-3">{sector.title}</h3>
                      <p className="text-gray-700 mb-4 leading-relaxed">{sector.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {sector.examples.map((example, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                          >
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 mb-12">
            <div className="flex items-start">
              <AlertCircle className="text-blue-600 mt-1 mr-4 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">Investment Considerations</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Opportunities are subject to availability and allocation limits</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Minimum investment amounts typically range from $50,000 to $250,000</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Investments are illiquid with holding periods that may extend for years</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Suitable only for sophisticated investors with appropriate risk tolerance</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Join Our Investor Waitlist
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Register your interest to receive information about upcoming opportunities when they become available.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-colors"
          >
            Register Interest
          </Link>
        </div>
      </section>
    </div>
  );
}
