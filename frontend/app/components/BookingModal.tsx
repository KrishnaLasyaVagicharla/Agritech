import { useState } from 'react';
import { Calendar, IndianRupee, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Alert, AlertDescription } from './ui/alert';
import type { Equipment } from '../data/equipmentData';

interface BookingModalProps {
  equipment: Equipment | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirmBooking: (bookingData: any) => void;
}

export function BookingModal({ equipment, isOpen, onClose, onConfirmBooking }: BookingModalProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [landSize, setLandSize] = useState('');
  const [notes, setNotes] = useState('');

  if (!equipment) return null;

  const calculateTotalDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const totalDays = calculateTotalDays();
  const totalPrice = totalDays * equipment.pricePerDay;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bookingData = {
      equipmentId: equipment.id,
      equipmentName: equipment.name,
      startDate,
      endDate,
      totalDays,
      totalPrice,
      landSize,
      notes,
      status: 'pending',
    };

    onConfirmBooking(bookingData);
    
    // Reset form
    setStartDate('');
    setEndDate('');
    setLandSize('');
    setNotes('');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Book Equipment</DialogTitle>
          <DialogDescription>
            Fill in the details to book {equipment.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Equipment Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{equipment.name}</h3>
                <p className="text-sm text-gray-600">{equipment.location}, {equipment.state}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold text-green-600">₹{equipment.pricePerDay}</p>
                <p className="text-xs text-gray-500">per day</p>
              </div>
            </div>
          </div>

          {/* Date Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date *</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={today}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date *</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate || today}
                required
              />
            </div>
          </div>

          {/* Land Size */}
          <div className="space-y-2">
            <Label htmlFor="landSize">Land Size (in acres) *</Label>
            <Input
              id="landSize"
              type="number"
              placeholder="Enter land size"
              value={landSize}
              onChange={(e) => setLandSize(e.target.value)}
              min="0.1"
              step="0.1"
              required
            />
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any special requirements or instructions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Pricing Summary */}
          {totalDays > 0 && (
            <div className="bg-green-50 p-4 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-900">Booking Summary</h4>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">{totalDays} {totalDays === 1 ? 'day' : 'days'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Rate per day:</span>
                <span className="font-medium">₹{equipment.pricePerDay}</span>
              </div>
              <div className="border-t border-green-200 pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Total Amount:</span>
                <span className="text-2xl font-semibold text-green-600 flex items-center">
                  <IndianRupee className="h-5 w-5" />
                  {totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* Info Alert */}
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Your booking request will be sent to the equipment owner for confirmation. 
              You will be notified once the owner responds.
            </AlertDescription>
          </Alert>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={!startDate || !endDate || !landSize}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Confirm Booking
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
