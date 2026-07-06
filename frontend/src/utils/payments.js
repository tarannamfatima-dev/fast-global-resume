// Utility for loading Razorpay script
export const loadScript = (src) => {
  return new Promise((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

// Format currency
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
  }).format(amount);
};

// Payment plan details
export const PLANS = {
  daily: { price: 39, duration: '1 day' },
  weekly: { price: 129, duration: '7 days' },
  monthly: { price: 349, duration: '30 days' },
  yearly: { price: 1299, duration: '365 days' }
};