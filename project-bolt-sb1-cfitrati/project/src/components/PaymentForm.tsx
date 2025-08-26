import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { useCartStore } from '../store/cartStore';
import { Check, AlertCircle } from 'lucide-react';

const stripePromise = loadStripe('pk_test_your_publishable_key');

export const PaymentForm: React.FC = () => {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { total, items, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [upiId, setUpiId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [verifyingUpi, setVerifyingUpi] = useState(false);

  // Calculate prices
  const subtotal = total;
  const shipping = 0; // Free shipping
  const gst = total * 0.18;
  const finalTotal = total + gst;

  const verifyUpiId = async () => {
    setVerifyingUpi(true);
    setError(null);
    
    try {
      // Simulate UPI verification
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Basic UPI ID format validation
      const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
      if (upiRegex.test(upiId)) {
        setUpiVerified(true);
        setError(null);
      } else {
        setUpiVerified(false);
        setError('Invalid UPI ID format. Please check and try again.');
      }
    } catch (err) {
      setError('UPI verification failed. Please try again.');
      setUpiVerified(false);
    } finally {
      setVerifyingUpi(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setProcessing(true);
    setError(null);

    if (paymentMethod === 'upi' && !upiVerified) {
      setError('Please verify your UPI ID first');
      setProcessing(false);
      return;
    }

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success
      clearCart();
      alert('Payment successful! Thank you for your purchase.');
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4">Payment Details</h3>
      
      <div className="mb-6">
        <div className="flex gap-4 mb-4">
          <button
            className={`flex-1 py-3 px-4 rounded-lg border ${
              paymentMethod === 'card'
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
            }`}
            onClick={() => setPaymentMethod('card')}
          >
            Credit/Debit Card
          </button>
          <button
            className={`flex-1 py-3 px-4 rounded-lg border ${
              paymentMethod === 'upi'
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
            }`}
            onClick={() => setPaymentMethod('upi')}
          >
            UPI
          </button>
          <button
            className={`flex-1 py-3 px-4 rounded-lg border ${
              paymentMethod === 'cod'
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
            }`}
            onClick={() => setPaymentMethod('cod')}
          >
            Cash on Delivery
          </button>
        </div>

        {paymentMethod === 'card' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number
              </label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                maxLength={19}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                  maxLength={5}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                  maxLength={3}
                />
              </div>
            </div>
          </form>
        )}

        {paymentMethod === 'upi' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                UPI ID
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="username@upi"
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    setUpiVerified(false);
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
                <button
                  onClick={verifyUpiId}
                  disabled={verifyingUpi || !upiId || upiVerified}
                  className={`px-4 py-2 rounded-lg ${
                    upiVerified
                      ? 'bg-green-100 text-green-700 cursor-default'
                      : verifyingUpi
                      ? 'bg-gray-100 text-gray-500 cursor-wait'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {upiVerified ? (
                    <span className="flex items-center gap-1">
                      <Check size={16} /> Verified
                    </span>
                  ) : verifyingUpi ? (
                    'Verifying...'
                  ) : (
                    'Verify UPI'
                  )}
                </button>
              </div>
              {upiVerified && (
                <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                  <Check size={16} /> UPI ID verified successfully
                </p>
              )}
            </div>
          </div>
        )}

        {paymentMethod === 'cod' && (
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-yellow-800">
              Cash on delivery is available. You'll need to pay ₹{finalTotal.toFixed(2)} at the time of delivery.
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-1">
              GST (18%)
              <span className="text-gray-500 text-xs">
                (GSTIN: 29AABCU9603R1ZJ)
              </span>
            </span>
            <span>₹{gst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg pt-2 border-t">
            <span>Total Amount</span>
            <span className="text-green-600">₹{finalTotal.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={processing || items.length === 0 || (paymentMethod === 'upi' && !upiVerified)}
          className={`mt-6 w-full py-3 px-4 rounded-lg text-white text-lg font-medium
            ${
              processing || items.length === 0 || (paymentMethod === 'upi' && !upiVerified)
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700'
            }
          `}
        >
          {processing ? (
            <span className="flex items-center justify-center">
              Processing...
              <svg className="animate-spin ml-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
          ) : (
            `Pay ₹${finalTotal.toFixed(2)}`
          )}
        </button>

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2">
            <AlertCircle size={20} />
            {error}
          </div>
        )}
      </div>
    </div>
  );
};