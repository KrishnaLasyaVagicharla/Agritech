import { useState } from 'react';
import { CreditCard, Plus, Trash2, CheckCircle, Smartphone, Building, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'bank';
  name: string;
  details: string;
  isDefault: boolean;
  lastUsed?: string;
}

export function PaymentMethods() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      name: 'HDFC Debit Card',
      details: '**** **** **** 4532',
      isDefault: true,
      lastUsed: '2026-02-20'
    },
    {
      id: '2',
      type: 'upi',
      name: 'PhonePe UPI',
      details: 'farmer@paytm',
      isDefault: false,
      lastUsed: '2026-02-15'
    }
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [paymentType, setPaymentType] = useState<'card' | 'upi' | 'bank'>('card');

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card': return <CreditCard className="h-5 w-5" />;
      case 'upi': return <Smartphone className="h-5 w-5" />;
      case 'bank': return <Building className="h-5 w-5" />;
      default: return <Wallet className="h-5 w-5" />;
    }
  };

  const handleSetDefault = (id: string) => {
    setPaymentMethods(methods =>
      methods.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
    toast.success('Default payment method updated');
  };

  const handleDelete = (id: string) => {
    const method = paymentMethods.find(m => m.id === id);
    if (method?.isDefault) {
      toast.error('Cannot delete default payment method');
      return;
    }
    setPaymentMethods(methods => methods.filter(method => method.id !== id));
    toast.success('Payment method removed');
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    
    let details = '';
    let name = '';
    
    if (paymentType === 'card') {
      const cardNumber = formData.get('cardNumber') as string;
      details = `**** **** **** ${cardNumber.slice(-4)}`;
      name = `${formData.get('cardName')} Card`;
    } else if (paymentType === 'upi') {
      details = formData.get('upiId') as string;
      name = 'UPI ID';
    } else {
      details = `**** ${(formData.get('accountNumber') as string).slice(-4)}`;
      name = `${formData.get('bankName')} Account`;
    }

    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: paymentType,
      name,
      details,
      isDefault: paymentMethods.length === 0,
    };

    setPaymentMethods([...paymentMethods, newMethod]);
    setIsAddModalOpen(false);
    toast.success('Payment method added successfully');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Payment Methods</h1>
        <p className="text-gray-600 mt-2">Manage your payment options for bookings</p>
      </div>

      {/* Add Payment Button */}
      <div className="mb-6">
        <Button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-green-600 hover:bg-green-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Payment Method
        </Button>
      </div>

      {/* Payment Methods List */}
      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <Card key={method.id} className={method.isDefault ? 'border-green-600 border-2' : ''}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${
                    method.type === 'card' ? 'bg-blue-100 text-blue-600' :
                    method.type === 'upi' ? 'bg-purple-100 text-purple-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {getPaymentIcon(method.type)}
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{method.name}</h3>
                      {method.isDefault && (
                        <Badge className="bg-green-600 text-white">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Default
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">{method.details}</p>
                    {method.lastUsed && (
                      <p className="text-xs text-gray-500">
                        Last used: {new Date(method.lastUsed).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  {!method.isDefault && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSetDefault(method.id)}
                    >
                      Set Default
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(method.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {paymentMethods.length === 0 && (
          <Card>
            <CardContent className="p-12">
              <div className="text-center">
                <Wallet className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No payment methods added yet</p>
                <Button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Payment Method
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Transaction History */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: 1, date: '2026-03-01', amount: 7500, equipment: 'John Deere 5050D Tractor', status: 'Completed' },
              { id: 2, date: '2026-02-28', amount: 3600, equipment: 'Rotavator/Rotary Tiller', status: 'Completed' },
            ].map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{transaction.equipment}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(transaction.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₹{transaction.amount.toLocaleString()}</p>
                  <Badge className="bg-green-100 text-green-700 mt-1">
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Payment Method Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
            <DialogDescription>
              Choose your preferred payment method and enter the details
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddPayment} className="space-y-4">
            <div className="space-y-2">
              <Label>Payment Type</Label>
              <Select value={paymentType} onValueChange={(value: any) => setPaymentType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">
                    <div className="flex items-center">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Credit/Debit Card
                    </div>
                  </SelectItem>
                  <SelectItem value="upi">
                    <div className="flex items-center">
                      <Smartphone className="h-4 w-4 mr-2" />
                      UPI
                    </div>
                  </SelectItem>
                  <SelectItem value="bank">
                    <div className="flex items-center">
                      <Building className="h-4 w-4 mr-2" />
                      Bank Account
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {paymentType === 'card' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    maxLength={16}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      name="expiry"
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      name="cvv"
                      type="password"
                      placeholder="123"
                      maxLength={3}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardName">Card Holder Name</Label>
                  <Input
                    id="cardName"
                    name="cardName"
                    placeholder="Name on card"
                    required
                  />
                </div>
              </>
            )}

            {paymentType === 'upi' && (
              <div className="space-y-2">
                <Label htmlFor="upiId">UPI ID</Label>
                <Input
                  id="upiId"
                  name="upiId"
                  placeholder="yourname@paytm"
                  required
                />
              </div>
            )}

            {paymentType === 'bank' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="bankName">Bank Name</Label>
                  <Input
                    id="bankName"
                    name="bankName"
                    placeholder="e.g., HDFC Bank"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Account Number</Label>
                  <Input
                    id="accountNumber"
                    name="accountNumber"
                    placeholder="Enter account number"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ifsc">IFSC Code</Label>
                  <Input
                    id="ifsc"
                    name="ifsc"
                    placeholder="e.g., HDFC0001234"
                    required
                  />
                </div>
              </>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setIsAddModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                Add Payment Method
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
