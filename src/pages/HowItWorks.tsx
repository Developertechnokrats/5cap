import { ArrowRight, User, Briefcase, Building, TrendingUp, AlertCircle } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            How Private Secondary Investments Work
          </h1>
          <p className="text-xl text-gray-300">
            Understanding the mechanics of private market transactions
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              When early investors or employees seek liquidity, they may sell shares privately before a company
              becomes publicly traded.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              These transactions occur through structured secondary market arrangements and often involve specialist
              intermediaries.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-primary mb-12 text-center">
            Transaction Flow
          </h2>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-accent/20 hidden md:block"></div>

            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="flex-1 md:pr-12 md:text-right">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-primary mb-3">Existing Shareholder</h3>
                    <p className="text-gray-600">
                      Early investor, founder, or employee seeks to sell shares for personal liquidity needs
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent rounded-full items-center justify-center z-10">
                  <User className="text-primary" size={24} />
                </div>
                <div className="flex-1 md:pl-12"></div>
              </div>

              <div className="flex items-center justify-center md:hidden">
                <ArrowRight className="text-accent" size={32} />
              </div>

              <div className="relative flex items-center">
                <div className="flex-1 md:pr-12"></div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent rounded-full items-center justify-center z-10">
                  <Briefcase className="text-primary" size={24} />
                </div>
                <div className="flex-1 md:pl-12">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-primary mb-3">Secondary Transaction</h3>
                    <p className="text-gray-600">
                      Shares are purchased through structured secondary market channels with appropriate documentation
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center md:hidden">
                <ArrowRight className="text-accent" size={32} />
              </div>

              <div className="relative flex items-center">
                <div className="flex-1 md:pr-12 md:text-right">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-primary mb-3">Investment Vehicle</h3>
                    <p className="text-gray-600">
                      Special Purpose Vehicle consolidates investor participation and holds the underlying shares
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent rounded-full items-center justify-center z-10">
                  <Building className="text-primary" size={24} />
                </div>
                <div className="flex-1 md:pl-12"></div>
              </div>

              <div className="flex items-center justify-center md:hidden">
                <ArrowRight className="text-accent" size={32} />
              </div>

              <div className="relative flex items-center">
                <div className="flex-1 md:pr-12"></div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent rounded-full items-center justify-center z-10">
                  <User className="text-primary" size={24} />
                </div>
                <div className="flex-1 md:pl-12">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-primary mb-3">Investor</h3>
                    <p className="text-gray-600">
                      Qualified investor participates through an economic interest in the investment vehicle
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center md:hidden">
                <ArrowRight className="text-accent" size={32} />
              </div>

              <div className="relative flex items-center">
                <div className="flex-1 md:pr-12 md:text-right">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-primary mb-3">Potential Future Liquidity Event</h3>
                    <p className="text-gray-600">
                      Company may eventually pursue IPO, acquisition, or other exit event, though timing and occurrence
                      are uncertain
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-accent rounded-full items-center justify-center z-10">
                  <TrendingUp className="text-primary" size={24} />
                </div>
                <div className="flex-1 md:pl-12"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-8">
            <div className="flex items-start">
              <AlertCircle className="text-amber-600 mt-1 mr-4 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-xl font-semibold text-primary mb-4">Important Considerations</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Private market investments are illiquid and may require holding periods of many years</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>There is no guarantee of a future liquidity event or public listing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Private company valuations can be volatile and difficult to assess</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Investors may lose some or all of their invested capital</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Limited information may be available compared to public companies</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
