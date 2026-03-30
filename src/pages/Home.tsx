import { Link } from 'react-router-dom';
import { TrendingUp, Globe, Building2, Zap, BarChart3, Rocket, ArrowRight, Shield, Users, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative bg-primary min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(200,166,75,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(200,166,75,0.1),transparent_60%)]"></div>

          <div className="absolute top-20 right-20 w-96 h-96 border border-accent/20 rounded-full animate-float"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 border border-accent/30 rounded-full animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/10 rounded-full"></div>

          <div className="absolute top-40 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-accent rounded-full animate-pulse delay-100"></div>
          <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-accent rounded-full animate-pulse delay-200"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
                <span className="text-accent text-sm font-semibold">Private Market Access</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Access Private Market
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                  Opportunities
                </span>
                Before They Go Public
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                5Cap provides investors with access to late-stage private companies through structured secondary
                market transactions when shares become available from existing shareholders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/opportunities"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Explore Opportunities
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm"
                >
                  Learn How It Works
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10">
                <div>
                  <div className="text-3xl font-bold text-accent mb-1">$2B+</div>
                  <div className="text-sm text-gray-400">Deal Volume</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-1">500+</div>
                  <div className="text-sm text-gray-400">Investors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-1">50+</div>
                  <div className="text-sm text-gray-400">Companies</div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Financial data visualization"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-primary mb-6">
              Private Market Access for Sophisticated Investors
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Private markets have grown dramatically over the past decade, with many of the world's most valuable
              technology companies remaining private for longer periods of time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team collaboration"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                5Cap specialises in facilitating access to these opportunities when shares become available
                through secondary transactions from early investors, founders, or employees.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                These opportunities allow qualified investors to gain exposure to companies that may eventually pursue
                public listings, acquisitions, or other liquidity events.
              </p>
              <div className="bg-amber-50 border-l-4 border-accent p-6 rounded-r-lg">
                <p className="text-gray-800 font-medium">
                  However, such investments carry higher risk and reduced liquidity compared with publicly traded equities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Why Private Markets
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Strategic advantages for sophisticated investors
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-gray-100 hover:border-accent/30 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Access</h3>
              <p className="text-gray-600 leading-relaxed">
                Investors may gain exposure to companies before potential public listings.
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-gray-100 hover:border-accent/30 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Diversification</h3>
              <p className="text-gray-600 leading-relaxed">
                Private market investments can provide diversification beyond traditional listed securities.
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all border border-gray-100 hover:border-accent/30 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Rocket className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Many of the world's fastest growing companies remain private for longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(200,166,75,0.3),transparent_50%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Featured Sectors
            </h2>
            <p className="text-xl text-gray-300">
              Investing in the future of technology and innovation
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="group relative bg-gradient-to-br from-primary-light to-primary-dark rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-accent/20 transition-all cursor-pointer border border-accent/20 hover:border-accent/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <Rocket className="text-accent" size={36} />
                </div>
                <h3 className="font-bold text-white text-lg">Space & Aerospace</h3>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-primary-light to-primary-dark rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-accent/20 transition-all cursor-pointer border border-accent/20 hover:border-accent/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <Zap className="text-accent" size={36} />
                </div>
                <h3 className="font-bold text-white text-lg">Artificial Intelligence</h3>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-primary-light to-primary-dark rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-accent/20 transition-all cursor-pointer border border-accent/20 hover:border-accent/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <Building2 className="text-accent" size={36} />
                </div>
                <h3 className="font-bold text-white text-lg">Financial Technology</h3>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-primary-light to-primary-dark rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-accent/20 transition-all cursor-pointer border border-accent/20 hover:border-accent/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <BarChart3 className="text-accent" size={36} />
                </div>
                <h3 className="font-bold text-white text-lg">Data Infrastructure</h3>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-primary-light to-primary-dark rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-accent/20 transition-all cursor-pointer border border-accent/20 hover:border-accent/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:to-accent/5 transition-all"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <Globe className="text-accent" size={36} />
                </div>
                <h3 className="font-bold text-white text-lg">Next Generation Internet</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              How We Work
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A proven process for private market access
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent-light rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Shield className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Rigorous Due Diligence</h3>
              <p className="text-gray-600">
                We carefully evaluate opportunities to ensure quality and alignment with investor objectives.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent-light rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Investor Education</h3>
              <p className="text-gray-600">
                Comprehensive guidance helps investors understand risks and structure of each opportunity.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent-light rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Clock className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Ongoing Support</h3>
              <p className="text-gray-600">
                We provide continuous updates and support throughout the investment lifecycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary via-primary-light to-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="City skyline"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Explore Private Market Opportunities?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Join our investor network to receive information about upcoming opportunities.
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center px-10 py-5 bg-accent text-primary font-bold text-lg rounded-lg hover:bg-accent-light transition-all shadow-2xl hover:shadow-accent/50 hover:scale-105"
          >
            Get Started
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
