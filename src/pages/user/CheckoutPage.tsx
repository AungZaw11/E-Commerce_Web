import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartSummary } from '../../components/cart/CartSummary';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
export function CheckoutPage() {
  const { clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    clearCart();
    setIsSubmitting(false);
    alert('Order placed successfully!');
    navigate('/');
  };
  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
      <div className="lg:col-span-7">
        <form onSubmit={handleSubmit} className="space-y-8">
          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Email address"
                  type="email"
                  required
                  placeholder="you@example.com" />

              </div>
              <div className="sm:col-span-2">
                <Input
                  label="Phone number"
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000" />

              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Shipping Address
            </h2>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <Input label="First name" required />
              </div>
              <div className="sm:col-span-1">
                <Input label="Last name" required />
              </div>
              <div className="sm:col-span-2">
                <Input label="Address" required />
              </div>
              <div className="sm:col-span-2">
                <Input label="Apartment, suite, etc." />
              </div>
              <div>
                <Input label="City" required />
              </div>
              <div>
                <Input label="State / Province" required />
              </div>
              <div>
                <Input label="Postal code" required />
              </div>
              <div>
                <Input label="Country" required defaultValue="United States" />
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Payment Details
            </h2>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input
                  label="Card number"
                  placeholder="0000 0000 0000 0000"
                  required />

              </div>
              <div>
                <Input
                  label="Expiration date (MM/YY)"
                  placeholder="MM/YY"
                  required />

              </div>
              <div>
                <Input label="CVC" placeholder="123" required />
              </div>
            </div>
          </Card>

          <div className="lg:hidden">
            <Button
              type="submit"
              size="lg"
              fullWidth
              variant="secondary"
              isLoading={isSubmitting}>

              Place Order
            </Button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-5 mt-8 lg:mt-0">
        <div className="sticky top-24 space-y-6">
          <CartSummary isCheckout />
          <div className="hidden lg:block">
            <Button
              onClick={handleSubmit}
              size="lg"
              fullWidth
              variant="secondary"
              isLoading={isSubmitting}>

              Place Order
            </Button>
          </div>
        </div>
      </div>
    </div>);

}