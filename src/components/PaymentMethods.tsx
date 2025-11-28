import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Smartphone, DollarSign, Plus, Check } from 'lucide-react';

interface PaymentMethod {
  id: string;
  type: 'card' | 'digital' | 'cash';
  name: string;
  details: string;
  isDefault: boolean;
  icon: React.ComponentType<any>;
}

interface PaymentMethodsProps {
  paymentMethods: PaymentMethod[];
  selectedMethod: string;
  onSelectMethod: (methodId: string) => void;
  onAddPaymentMethod: () => void;
}

export function PaymentMethods({ 
  paymentMethods, 
  selectedMethod, 
  onSelectMethod, 
  onAddPaymentMethod 
}: PaymentMethodsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Payment Methods</h2>
        <Button onClick={onAddPaymentMethod} variant="outline" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Method
        </Button>
      </div>

      <div className="space-y-3">
        {paymentMethods.map((method) => {
          const IconComponent = method.icon;
          const isSelected = selectedMethod === method.id;
          
          return (
            <Card 
              key={method.id} 
              className={`cursor-pointer transition-colors hover:bg-accent/5 ${
                isSelected ? 'border-accent bg-accent/5' : ''
              }`}
              onClick={() => onSelectMethod(method.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <IconComponent className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{method.name}</span>
                        {method.isDefault && (
                          <Badge variant="secondary" className="text-xs">
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{method.details}</p>
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="p-1 bg-accent rounded-full">
                      <Check className="h-3 w-3 text-accent-foreground" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Fare Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Fare Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Base fare</span>
            <span>₹80.00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Distance (8.5 km)</span>
            <span>₹120.00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Time (15 minutes)</span>
            <span>₹45.00</span>
          </div>
          <div className="flex justify-between text-sm text-success">
            <span>Promotion</span>
            <span>-₹30.00</span>
          </div>
          <div className="border-t pt-2">
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹215.00</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Default payment methods data (India-friendly)
export const defaultPaymentMethods: PaymentMethod[] = [
  {
    id: 'upi-1',
    type: 'digital',
    name: 'UPI',
    details: 'yourname@upi',
    isDefault: true,
    icon: Smartphone,
  },
  {
    id: 'wallet-1',
    type: 'digital',
    name: 'Paytm Wallet',
    details: 'Linked to mobile number',
    isDefault: false,
    icon: Smartphone,
  },
  {
    id: 'card-1',
    type: 'card',
    name: 'HDFC Debit Card ****7890',
    details: 'Expires 09/27',
    isDefault: false,
    icon: CreditCard,
  },
  {
    id: 'cash-1',
    type: 'cash',
    name: 'Cash',
    details: 'Pay with cash',
    isDefault: false,
    icon: DollarSign,
  },
];
