import { MapPin, Users, Shield, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <div>
      <section className="relative bg-primary py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Modern office"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-6xl font-bold text-white mb-6">
            About 5Cap
          </h1>
          <p className="text-2xl text-gray-300">
            Specialist advisory and capital introduction for private secondary markets
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional meeting"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <p className="text-xl text-gray-700 leading-relaxed">
                5Cap is a specialist advisory and capital introduction firm focused on private secondary market
                opportunities in late-stage private companies.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our role is to help investors understand how these opportunities work, assess suitability, and guide
                them through the structured investment process when allocations become available.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Private market transactions differ significantly from public market investing. They require specialised
                knowledge, appropriate risk tolerance, and a longer-term investment horizon.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                5Cap works with a network of secondary market participants, structured investment vehicles, and
                professional service providers to facilitate these opportunities when available.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Our Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A comprehensive framework for private market access
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Investor Education</h3>
              <p className="text-gray-600">
                Comprehensive guidance on private market mechanics and risk considerations
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Opportunity Access</h3>
              <p className="text-gray-600">
                Curated access to secondary market opportunities in quality late-stage companies
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Shield className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Structured Process</h3>
              <p className="text-gray-600">
                Professional frameworks for compliance, documentation, and transaction execution
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Long-Term Partnership</h3>
              <p className="text-gray-600">
                Ongoing support throughout the investment lifecycle
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1619654/pexels-photo-1619654.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Sydney skyline"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-md border border-accent/30 rounded-3xl p-12 text-center">
            <MapPin className="text-accent mx-auto mb-6" size={48} />
            <h2 className="text-4xl font-bold text-white mb-8">Our Location</h2>
            <div className="text-xl text-white space-y-2">
              <p className="font-semibold">Level 17</p>
              <p className="font-semibold">1 Market Street</p>
              <p className="font-semibold">Sydney NSW 2000</p>
              <p className="font-semibold">Australia</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
