import { X, MapPin, Star, User, Phone, IndianRupee, Calendar, Wrench } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { Equipment } from '../data/equipmentData';

interface EquipmentDetailModalProps {
  equipment: Equipment | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (equipment: Equipment) => void;
}

export function EquipmentDetailModal({ equipment, isOpen, onClose, onBook }: EquipmentDetailModalProps) {
  if (!equipment) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{equipment.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image */}
          <div className="relative h-64 rounded-lg overflow-hidden">
            <img
              src={equipment.imageUrl}
              alt={equipment.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              {equipment.availability ? (
                <Badge className="bg-green-600 text-white">Available</Badge>
              ) : (
                <Badge variant="destructive">Currently Booked</Badge>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Description</h3>
            <p className="text-gray-600">{equipment.description}</p>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center">
              <Wrench className="h-5 w-5 mr-2 text-green-600" />
              Technical Specifications
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(equipment.specifications).map(([key, value]) => (
                <div key={key} className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 capitalize mb-1">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <p className="font-medium text-gray-900">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Suitable For */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Suitable For</h3>
            <div className="flex flex-wrap gap-2">
              {equipment.suitableFor.map((use, index) => (
                <Badge key={index} variant="secondary">
                  {use}
                </Badge>
              ))}
            </div>
          </div>

          {/* Crop Types */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Compatible Crops</h3>
            <div className="flex flex-wrap gap-2">
              {equipment.cropType.map((crop, index) => (
                <Badge key={index} variant="outline" className="border-green-600 text-green-700">
                  {crop}
                </Badge>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-3">Pricing</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <IndianRupee className="h-5 w-5 text-green-600 mr-2" />
                <div>
                  <p className="text-2xl font-semibold text-gray-900">₹{equipment.pricePerDay}</p>
                  <p className="text-sm text-gray-600">per day</p>
                </div>
              </div>
              <div className="flex items-center">
                <IndianRupee className="h-5 w-5 text-green-600 mr-2" />
                <div>
                  <p className="text-2xl font-semibold text-gray-900">₹{equipment.pricePerHour}</p>
                  <p className="text-sm text-gray-600">per hour</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location & Rating */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <p className="font-medium text-gray-900">Location</p>
                <p className="text-sm text-gray-600">{equipment.location}</p>
                <p className="text-sm text-gray-600">{equipment.district}, {equipment.state}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 mt-1" />
              <div>
                <p className="font-medium text-gray-900">Rating & Reviews</p>
                <p className="text-sm text-gray-600">{equipment.rating} out of 5</p>
                <p className="text-sm text-gray-600">{equipment.totalBookings} total bookings</p>
              </div>
            </div>
          </div>

          {/* Owner Info */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-lg mb-3">Owner Information</h3>
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-green-600 p-2 rounded-full">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{equipment.ownerName}</p>
                  <div className="flex items-center text-sm text-gray-600 mt-1">
                    <Phone className="h-3 w-3 mr-1" />
                    {equipment.ownerPhone}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                onBook(equipment);
                onClose();
              }}
              disabled={!equipment.availability}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <Calendar className="h-4 w-4 mr-2" />
              {equipment.availability ? 'Book This Equipment' : 'Currently Unavailable'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
