import { Plus, TrendingUp, Package, Calendar, IndianRupee, Edit, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { Equipment } from '../data/equipmentData';

interface OwnerDashboardProps {
  userName: string;
  equipment: Equipment[];
  onAddEquipment: () => void;
}

export function OwnerDashboard({ userName, equipment, onAddEquipment }: OwnerDashboardProps) {
  const totalEquipment = equipment.length;
  const availableEquipment = equipment.filter(e => e.availability).length;
  const totalBookings = equipment.reduce((sum, e) => sum + e.totalBookings, 0);
  const totalEarnings = equipment.reduce((sum, e) => sum + (e.totalBookings * e.pricePerDay * 2), 0); // Mock calculation

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Owner Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your equipment and track earnings</p>
        </div>
        <Button onClick={onAddEquipment} className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" />
          Add New Equipment
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Equipment</p>
                <p className="text-3xl font-semibold text-gray-900 mt-2">{totalEquipment}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Available Now</p>
                <p className="text-3xl font-semibold text-gray-900 mt-2">{availableEquipment}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Bookings</p>
                <p className="text-3xl font-semibold text-gray-900 mt-2">{totalBookings}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Earnings</p>
                <p className="text-3xl font-semibold text-gray-900 mt-2 flex items-center">
                  <IndianRupee className="h-6 w-6" />
                  {totalEarnings.toLocaleString()}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment List */}
      <Card>
        <CardHeader>
          <CardTitle>My Equipment</CardTitle>
        </CardHeader>
        <CardContent>
          {equipment.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No equipment listed yet</p>
              <p className="text-sm text-gray-400 mt-2 mb-4">
                Add your first equipment to start earning!
              </p>
              <Button onClick={onAddEquipment} className="bg-green-600 hover:bg-green-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Equipment
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {equipment.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.category}</p>
                        </div>
                        {item.availability ? (
                          <Badge className="bg-green-100 text-green-700">Available</Badge>
                        ) : (
                          <Badge variant="destructive">Booked</Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-gray-500">Price/Day</p>
                          <p className="font-medium text-gray-900 flex items-center">
                            <IndianRupee className="h-3 w-3" />
                            {item.pricePerDay}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Location</p>
                          <p className="font-medium text-gray-900">{item.location}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Total Bookings</p>
                          <p className="font-medium text-gray-900">{item.totalBookings}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Rating</p>
                          <p className="font-medium text-gray-900">⭐ {item.rating}</p>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Booking Requests */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Booking Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No pending booking requests</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
