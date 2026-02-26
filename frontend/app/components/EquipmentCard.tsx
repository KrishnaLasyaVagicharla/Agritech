import { MapPin, Star, Calendar, IndianRupee, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { Equipment } from '../data/equipmentData';

interface EquipmentCardProps {
  equipment: Equipment;
  onBook: (equipment: Equipment) => void;
  onViewDetails: (equipment: Equipment) => void;
  t: any;
}

export function EquipmentCard({ equipment, onBook, onViewDetails, t }: EquipmentCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={equipment.imageUrl}
          alt={equipment.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2">
          {equipment.availability ? (
            <Badge className="bg-green-600 text-white">
              <CheckCircle className="h-3 w-3 mr-1" />
              {t.available}
            </Badge>
          ) : (
            <Badge variant="destructive">
              <XCircle className="h-3 w-3 mr-1" />
              {t.unavailable}
            </Badge>
          )}
        </div>
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-white/90 text-gray-800">
            {equipment.category}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-gray-900">{equipment.name}</h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-green-600" />
            <span>{equipment.location}, {equipment.state}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <Star className="h-4 w-4 mr-2 text-yellow-500 fill-yellow-500" />
            <span className="font-medium">{equipment.rating}</span>
            <span className="mx-1">·</span>
            <span>{equipment.totalBookings} bookings</span>
          </div>
        </div>

        <div className="border-t pt-3 mb-4">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center text-sm text-gray-600">
              <IndianRupee className="h-4 w-4" />
              <span className="font-semibold text-lg text-gray-900">{equipment.pricePerDay}</span>
              <span className="text-gray-500 ml-1">/day</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <IndianRupee className="h-4 w-4" />
              <span className="font-medium">{equipment.pricePerHour}</span>
              <span className="text-gray-500 ml-1">/hour</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-1">Suitable for:</p>
          <div className="flex flex-wrap gap-1">
            {equipment.cropType.slice(0, 3).map((crop, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {crop}
              </Badge>
            ))}
            {equipment.cropType.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{equipment.cropType.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => onViewDetails(equipment)}
            variant="outline"
            className="flex-1"
          >
            {t.viewDetails}
          </Button>
          <Button
            onClick={() => onBook(equipment)}
            disabled={!equipment.availability}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <Calendar className="h-4 w-4 mr-2" />
            {t.bookNow}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
