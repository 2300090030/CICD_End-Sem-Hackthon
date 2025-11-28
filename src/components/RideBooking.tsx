import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, Clock, DollarSign, Star, Car, Bike, Truck } from 'lucide-react';

interface RideBookingProps {
  onBookRide: (pickup: string, destination: string, rideType: string) => void;
}

const rideTypes = [
  { id: 'bike', name: 'Bike', price: '₹80-90', eta: '3-5 min', icon: Bike, seats: 1 },
  { id: 'auto', name: 'Auto', price: '₹150-160', eta: '4-7 min', icon: Truck, seats: 3 },
  { id: 'car', name: 'Car', price: '₹220-280', eta: '5-10 min', icon: Car, seats: 4 },
];


export function RideBooking({ onBookRide }: RideBookingProps) {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedRideType, setSelectedRideType] = useState('economy');

  const handleBookRide = () => {
    if (pickup && destination) {
      onBookRide(pickup, destination, selectedRideType);
    }
  };

  return (
    <div className="space-y-6">
      {/* Location Inputs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-primary" />
            Where to?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Pickup location"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-accent" />
            <Input
              placeholder="Where to?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Ride Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Choose your ride</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {rideTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <div
                key={type.id}
                className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors hover:bg-accent/10 ${
                  selectedRideType === type.id ? 'border-accent bg-accent/5' : 'border-border'
                }`}
                onClick={() => setSelectedRideType(type.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <IconComponent className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{type.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {type.eta}
                      <span>•</span>
                      <span>{type.seats} seats</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{type.price}</div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-3 w-3 fill-current text-accent" />
                    <span>4.9</span>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Book Ride Button */}
      <Button
        onClick={handleBookRide}
        disabled={!pickup || !destination}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 text-lg"
      >
        <DollarSign className="h-5 w-5 mr-2" />
        Request {rideTypes.find(r => r.id === selectedRideType)?.name}
      </Button>
    </div>
  );
}
