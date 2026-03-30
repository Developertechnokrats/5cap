import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function Insights() {
  const articles = [
    {
      title: 'Understanding Private Market Liquidity',
      excerpt:
        'An in-depth look at liquidity considerations in private market investments and what investors should understand about holding periods and exit scenarios.',
      date: '15 February 2026',
      readTime: '8 min read',
      category: 'Education',
    },
    {
      title: 'How Secondary Share Sales Work',
      excerpt:
        'A comprehensive guide to the mechanics of secondary transactions, from shareholder motivations to transaction structure and settlement processes.',
      date: '8 February 2026',
      readTime: '10 min read',
      category: 'Market Insights',
    },
    {
      title: 'Risks of Pre-IPO Investing',
      excerpt:
        'Essential risk factors every investor must consider before participating in private market opportunities, including valuation uncertainty and regulatory considerations.',
      date: '1 February 2026',
      readTime: '12 min read',
      category: 'Risk Management',
    },
    {
      title: 'Private Markets vs Public Markets',
      excerpt:
        'Key differences between private and public market investing, including liquidity profiles, information availability, regulatory frameworks, and investor suitability.',
      date: '25 January 2026',
      readTime: '9 min read',
      category: 'Education',
    },
    {
      title: 'The Rise of Late-Stage Private Companies',
      excerpt:
        'Examining why technology companies are staying private longer and what this trend means for both investors and the broader capital markets ecosystem.',
      date: '18 January 2026',
      readTime: '11 min read',
      category: 'Market Trends',
    },
    {
      title: 'Due Diligence in Private Investments',
      excerpt:
        'Best practices for evaluating private market opportunities, including financial analysis, market positioning assessment, and regulatory compliance review.',
      date: '11 January 2026',
      readTime: '13 min read',
      category: 'Investment Strategy',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Insights & Education
          </h1>
          <p className="text-xl text-gray-300">
            Articles and analysis on private market investing
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
              >
                <div className="h-48 bg-gradient-to-br from-primary to-primary-light relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 border border-accent rounded-full transform translate-x-8 -translate-y-8"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 border border-accent rounded-full transform -translate-x-6 translate-y-6"></div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-accent text-primary text-xs font-semibold rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-2" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-accent font-semibold group-hover:gap-2 transition-all">
                    <span>Read Article</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Stay Informed
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Subscribe to receive our latest insights on private market investing and upcoming opportunities.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
              <button className="px-6 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
