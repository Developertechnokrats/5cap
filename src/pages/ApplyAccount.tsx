import AccountApplicationForm from '../components/AccountApplicationForm';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function ApplyAccount() {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-primary mb-4">Application Submitted!</h1>
          <p className="text-xl text-gray-600 mb-2">
            Thank you for your interest in Syndicate Partners.
          </p>
          <p className="text-gray-500">
            Our team will review your application and contact you shortly.
          </p>
          <p className="text-sm text-gray-400 mt-6">Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-secondary px-6 py-8 sm:px-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Apply for an Account
            </h1>
            <p className="text-blue-100 text-lg">
              Join our exclusive network of sophisticated investors accessing premium private market opportunities.
            </p>
          </div>

          <div className="px-6 py-8 sm:px-10">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Why Partner With Us?
              </h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Access to pre-vetted private market opportunities</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Institutional-grade due diligence and risk management</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Transparent fee structure with aligned interests</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Expert support throughout the investment lifecycle</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Complete Your Application
              </h2>
              <AccountApplicationForm onSuccess={handleSuccess} />
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>
            Need help?{' '}
            <a href="/contact" className="text-accent hover:text-accent-light underline">
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
