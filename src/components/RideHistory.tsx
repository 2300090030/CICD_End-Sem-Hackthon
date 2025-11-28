import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, DollarSign, Star, RotateCcw } from 'lucide-react';

interface RideHistoryItem {
  id: string;
  date: string;
  time: string;
  pickup: string;
  destination: string;
  duration: string;
  fare: number;
  rideType: string;
  driverRating: number;
  status: 'completed' | 'cancelled';
}

interface RideHistoryProps {
  rides: RideHistoryItem[];
  onRepeatRide: (pickup: string, destination: string) => void;
  onRateRide: (rideId: string) => void;
}

export function RideHistory({ rides, onRepeatRide, onRateRide }: RideHistoryProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Ride History</h2>
      
      {rides.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-muted rounded-full">
                <Clock className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">No rides yet</h3>
                <p className="text-muted-foreground">Your ride history will appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {rides.map((ride) => (
            <Card key={ride.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={ride.status === 'completed' ? 'default' : 'secondary'} 
                             className={ride.status === 'completed' ? 'bg-success text-success-foreground' : ''}>
                        {ride.status === 'completed' ? 'Completed' : 'Cancelled'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{ride.date} • {ride.time}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        <span className="text-sm font-medium">{ride.pickup}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-2 h-2 text-accent" />
                        <span className="text-sm font-medium">{ride.destination}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {ride.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        ${ride.fare.toFixed(2)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current text-accent" />
                        {ride.driverRating}
                      </div>
                      <span>{ride.rideType}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onRepeatRide(ride.pickup, ride.destination)}
                      className="flex items-center gap-1"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Repeat
                    </Button>
                    {ride.status === 'completed' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onRateRide(ride.id)}
                        className="flex items-center gap-1"
                      >
                        <Star className="h-3 w-3" />
                        Rate
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}