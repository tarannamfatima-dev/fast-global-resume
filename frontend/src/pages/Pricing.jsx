// src/pages/Pricing.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import CheckoutButton from '../components/Payment/CheckoutButton';

const Pricing = () => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['1 Resume', 'Basic Templates', 'Online Preview'],
      cta: 'Get Started',
      popular: false,
    },
    {
      id: 'weekly',
      name: 'Weekly',
      price: '$1.29',
      period: 'per week',
      features: ['Unlimited Resumes', 'All Templates (70+)', 'PDF Download', 'All Industries'],
      cta: 'Start Weekly',
      popular: true,
    },
    {
      id: 'monthly',
      name: 'Monthly',
      price: '$3.49',
      period: 'per month',
      features: ['Unlimited Resumes', 'All Templates (70+)', 'PDF Download', 'All Industries', 'Cancel Anytime'],
      cta: 'Subscribe Monthly',
      popular: false,
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: '$12.99',
      period: 'per year',
      features: ['Unlimited Resumes', 'All Templates (70+)', 'PDF Download', 'All Industries', 'Save 70% vs monthly', 'Best Value'],
      cta: 'Subscribe Yearly',
      popular: false,
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          Pricing Plans
        </div>
        <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Choose the right plan for you
        </h2>
        <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
          Start free, upgrade when you need more. No hidden fees.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 p-8 flex flex-col ${
              plan.popular ? 'ring-2 ring-blue-600 shadow-lg' : 'border border-gray-200'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-sm">
                Most Popular
              </div>
            )}

            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
              <p className="mt-4">
                <span className="text-4xl font-bold tracking-tight text-gray-900">{plan.price}</span>
                <span className="text-base font-medium text-gray-500">/{plan.period}</span>
              </p>
            </div>

            <ul className="mt-6 space-y-4 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                  <Check className="h-5 w-5 flex-shrink-0 text-green-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              {plan.id === 'free' ? (
                <Link
                  to="/signup"
                  className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-center text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
                >
                  {plan.cta}
                </Link>
              ) : (
                <CheckoutButton
                  planId={plan.id}
                  buttonText={plan.cta}
                  className={`block w-full rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all hover:shadow-md ${
                    plan.popular
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'bg-gray-800 hover:bg-gray-900'
                  }`}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-gray-500">
        UPI and all major cards accepted via Razorpay. Cancel anytime.
      </p>
    </div>
  );
};

export default Pricing;