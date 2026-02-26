import { useState } from 'react';
import { Calendar, IndianRupee, Filter, Download, Search, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import type { Booking } from '../data/equipmentData';

interface BookingHistoryProps {
  bookings: Booking[];
}

export function BookingHistory({ bookings }: BookingHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.equipmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
    totalSpent: bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.totalPrice, 0),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Booking History</h1>
        <p className="text-gray-600 mt-2">View and manage all your equipment bookings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-500 mb-1">Total</p>
            <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-yellow-600 mb-1">Pending</p>
            <p className="text-2xl font-semibold text-yellow-600">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-blue-600 mb-1">Confirmed</p>
            <p className="text-2xl font-semibold text-blue-600">{stats.confirmed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-green-600 mb-1">Completed</p>
            <p className="text-2xl font-semibold text-green-600">{stats.completed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-red-600 mb-1">Cancelled</p>
            <p className="text-2xl font-semibold text-red-600">{stats.cancelled}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-gray-500 mb-1">Total Spent</p>
            <p className="text-xl font-semibold text-green-600 flex items-center">
              <IndianRupee className="h-4 w-4" />
              {stats.totalSpent.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by booking ID or equipment name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed ({stats.confirmed})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({stats.completed})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({stats.cancelled})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <BookingList bookings={filteredBookings} getStatusColor={getStatusColor} getStatusIcon={getStatusIcon} />
        </TabsContent>
        <TabsContent value="pending" className="mt-6">
          <BookingList 
            bookings={filteredBookings.filter(b => b.status === 'pending')} 
            getStatusColor={getStatusColor} 
            getStatusIcon={getStatusIcon} 
          />
        </TabsContent>
        <TabsContent value="confirmed" className="mt-6">
          <BookingList 
            bookings={filteredBookings.filter(b => b.status === 'confirmed')} 
            getStatusColor={getStatusColor} 
            getStatusIcon={getStatusIcon} 
          />
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
          <BookingList 
            bookings={filteredBookings.filter(b => b.status === 'completed')} 
            getStatusColor={getStatusColor} 
            getStatusIcon={getStatusIcon} 
          />
        </TabsContent>
        <TabsContent value="cancelled" className="mt-6">
          <BookingList 
            bookings={filteredBookings.filter(b => b.status === 'cancelled')} 
            getStatusColor={getStatusColor} 
            getStatusIcon={getStatusIcon} 
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BookingList({ bookings, getStatusColor, getStatusIcon }: any) {
  if (bookings.length === 0) {
    return (
      <Card>
        <CardContent className="p-12">
          <div className="text-center">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No bookings found</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking: Booking) => (
        <Card key={booking.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{booking.equipmentName}</h3>
                    <p className="text-sm text-gray-500 mt-1">Booking ID: {booking.id}</p>
                  </div>
                  <Badge className={`${getStatusColor(booking.status)} border`}>
                    <span className="flex items-center space-x-1">
                      {getStatusIcon(booking.status)}
                      <span className="capitalize ml-1">{booking.status}</span>
                    </span>
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Start Date</p>
                    <p className="font-medium text-gray-900">
                      {new Date(booking.startDate).toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">End Date</p>
                    <p className="font-medium text-gray-900">
                      {new Date(booking.endDate).toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Duration</p>
                    <p className="font-medium text-gray-900">{booking.totalDays} days</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Total Amount</p>
                    <p className="font-semibold text-green-600 flex items-center text-lg">
                      <IndianRupee className="h-4 w-4" />
                      {booking.totalPrice.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  {booking.status === 'confirmed' && (
                    <Button variant="outline" size="sm">Download Invoice</Button>
                  )}
                  {booking.status === 'pending' && (
                    <>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        Cancel Booking
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        Contact Owner
                      </Button>
                    </>
                  )}
                  {booking.status === 'completed' && (
                    <Button variant="outline" size="sm">Leave Review</Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
