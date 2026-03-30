import { CheckCircle, Building2, Users, FileText, TrendingUp } from 'lucide-react';

export default function SPVStructure() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Understanding Special Purpose Vehicles
          </h1>
          <p className="text-xl text-gray-300">
            How SPVs enable structured private market investments
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-6">What is an SPV?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A Special Purpose Vehicle is a legal entity created specifically to hold an investment on behalf of a
              group of investors.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Rather than each investor appearing directly on a company's shareholder register, the SPV holds the
              shares and investors participate through interests in the SPV.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
            <h3 className="text-2xl font-bold text-primary mb-8 text-center">SPV Structure Overview</h3>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-6">
                <div className="flex items-center mb-4">
                  <Users className="text-accent mr-3" size={28} />
                  <h4 className="text-xl font-semibold text-primary">Multiple Investors</h4>
                </div>
                <p className="text-gray-600">
                  Individual qualified investors commit capital to participate in the opportunity
                </p>
              </div>

              <div className="flex justify-center mb-6">
                <div className="w-1 h-12 bg-accent"></div>
              </div>

              <div className="bg-accent/10 rounded-lg p-6 border-2 border-accent mb-6">
                <div className="flex items-center mb-4">
                  <Building2 className="text-primary mr-3" size={28} />
                  <h4 className="text-xl font-semibold text-primary">Special Purpose Vehicle</h4>
                </div>
                <p className="text-gray-700 font-medium">
                  Legal entity that consolidates investor interests and appears on the company's cap table
                </p>
              </div>

              <div className="flex justify-center mb-6">
                <div className="w-1 h-12 bg-accent"></div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <div className="flex items-center mb-4">
                  <TrendingUp className="text-accent mr-3" size={28} />
                  <h4 className="text-xl font-semibold text-primary">Underlying Company Shares</h4>
                </div>
                <p className="text-gray-600">
                  The SPV holds the actual shares in the private company on behalf of all investors
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-primary mb-8">Benefits of the SPV Structure</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <CheckCircle className="text-accent mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Simplified Cap Table</h3>
                  <p className="text-gray-600">
                    The company only needs to manage one entry on its shareholder register rather than dozens or
                    hundreds of individual investors
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle className="text-accent mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Administrative Efficiency</h3>
                  <p className="text-gray-600">
                    Centralized management handles reporting, communications, and administrative tasks for all
                    investors
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle className="text-accent mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Structured Reporting</h3>
                  <p className="text-gray-600">
                    Professional reporting and valuation updates are coordinated through the SPV management
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <CheckCircle className="text-accent mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Coordinated Exit Handling</h3>
                  <p className="text-gray-600">
                    When liquidity events occur, the SPV structure facilitates orderly distribution of proceeds
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200">
            <div className="flex items-start mb-6">
              <FileText className="text-accent mr-4 mt-1 flex-shrink-0" size={32} />
              <div>
                <h2 className="text-2xl font-bold text-primary mb-4">How Investors Participate</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Investors hold an economic interest in the SPV which in turn owns the underlying shares.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  This means investors receive the economic benefits and risks of ownership without appearing directly
                  on the company's shareholder register.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  All documentation, including subscription agreements and investor rights, clearly outlines the
                  structure and investor interests in the SPV.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
