import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, MessageCircle, Navigation, Clock, Star, Car } from 'lucide-react';

interface Driver {
  id: string;
  name: string;
  rating: number;
  avatar: string;
  vehicle: {
    make: string;
    model: string;
    color: string;
    plate: string;
  };
  eta: string;
  distance: string;
}

interface RideTrackingProps {
  driver: Driver;
  status: 'searching' | 'driver_assigned' | 'driver_arriving' | 'in_progress' | 'completed';
  onCancelRide: () => void;
  onContactDriver: (method: 'call' | 'message') => void;
}

const statusConfig = {
  searching: { label: 'Finding your driver...', color: 'warning' as const, icon: Car },
  driver_assigned: { label: 'Driver assigned', color: 'success' as const, icon: Car },
  driver_arriving: { label: 'Driver is arriving', color: 'accent' as const, icon: Navigation },
  in_progress: { label: 'On the way', color: 'accent' as const, icon: Navigation },
  completed: { label: 'Trip completed', color: 'success' as const, icon: Star },
};

export function RideTracking({ driver, status, onCancelRide, onContactDriver }: RideTrackingProps) {
  const config = statusConfig[status];
  const IconComponent = config.icon;

  if (status === 'searching') {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent"></div>
            <div>
              <h3 className="text-lg font-semibold">Finding your driver...</h3>
              <p className="text-muted-foreground">This usually takes 1-2 minutes</p>
            </div>
            <Button variant="outline" onClick={onCancelRide} className="mt-4">
              Cancel Request
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Status Header */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <IconComponent className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <Badge variant={config.color === 'warning' ? 'secondary' : 'default'} className={
                  config.color === 'success' ? 'bg-success text-success-foreground' :
                  config.color === 'accent' ? 'bg-accent text-accent-foreground' : ''
                }>
                  {config.label}
                </Badge>
                <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {driver.eta}
                  <span>•</span>
                  <span>{driver.distance} away</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver Info */}
      <Card>
        <CardHeader>
          <CardTitle>Your Driver</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={driver.avatar} alt={driver.name} />
                <AvatarFallback>{driver.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{driver.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-current text-accent" />
                  <span>{driver.rating}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onContactDriver('call')}
                className="p-2"
              >
                <Phone className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onContactDriver('message')}
                className="p-2"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{driver.vehicle.color} {driver.vehicle.make} {driver.vehicle.model}</p>
                <p className="text-sm text-muted-foreground">License: {driver.vehicle.plate}</p>
              </div>
              <div className="p-2 bg-background rounded">
                <Car className="h-5 w-5 text-accent" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map Placeholder */}
      <Card>
        <CardContent className="p-0">
          <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Navigation className="h-12 w-12 text-blue-500 mx-auto mb-2" />
              <p className="text-muted-foreground">Live tracking map</p>
              <p className="text-sm text-muted-foreground">Driver location updates in real-time</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cancel Option */}
      {status !== 'completed' && status !== 'in_progress' && (
        <Button variant="outline" onClick={onCancelRide} className="w-full">
          Cancel Ride
        </Button>
      )}
    </div>
  );
}