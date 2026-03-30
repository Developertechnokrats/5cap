export default function InvestorProcess() {
  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description:
        'Investors receive educational materials and discuss suitability with our team to understand private market investing and assess alignment with investment objectives.',
    },
    {
      number: '02',
      title: 'Opportunity Identification',
      description:
        'When a secondary allocation becomes available, details are shared with qualified investors including company information, pricing, and transaction structure.',
    },
    {
      number: '03',
      title: 'Account Opening',
      description:
        'Investors open an account with 5Cap through a streamlined digital process, providing necessary identity and contact information.',
    },
    {
      number: '04',
      title: 'Compliance Verification',
      description:
        'Standard KYC documentation including identification and proof of address is required to meet regulatory obligations and verify investor eligibility.',
    },
    {
      number: '05',
      title: 'Documentation Review',
      description:
        'Investors review transaction documentation including subscription agreements, risk disclosures, and SPV structure details with adequate time for due diligence.',
    },
    {
      number: '06',
      title: 'Allocation & Funding',
      description:
        'Investors confirm their participation level and funding is arranged according to the transaction structure and settlement timeline.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Investor Process
          </h1>
          <p className="text-xl text-gray-300">
            A structured approach from consultation to investment
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              Our investor process is designed to ensure appropriate understanding, compliance, and documentation at
              every stage of the investment journey.
            </p>
          </div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex items-start">
                  <div className="flex-shrink-0 relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-primary">{step.number}</span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-accent to-accent/30"></div>
                    )}
                  </div>

                  <div className="ml-8 flex-grow">
                    <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                      <h3 className="text-2xl font-bold text-primary mb-4">{step.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Begin?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Schedule a consultation to learn more about our investor process and current opportunities.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-colors"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
