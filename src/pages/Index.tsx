import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RideBooking } from '@/components/RideBooking';
import { RideTracking } from '@/components/RideTracking';
import { RideHistory } from '@/components/RideHistory';
import { PaymentMethods, defaultPaymentMethods } from '@/components/PaymentMethods';
import { ProfileSettings } from '@/components/ProfileSettings';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Car, Clock, MapPin, Star, User, CreditCard, History, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

const Index = () => {
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const [activeRide, setActiveRide] = useState(null);
  const [rideStatus, setRideStatus] = useState<'searching' | 'driver_assigned' | 'driver_arriving' | 'in_progress' | 'completed'>('searching');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card-1');

  // Mock data
  const mockDriver = {
    id: 'driver-1',
    name: 'John Smith',
    rating: 4.9,
    avatar: '/placeholder.svg',
    vehicle: {
      make: 'Toyota',
      model: 'Camry',
      color: 'Silver',
      plate: 'ABC-1234',
    },
    eta: '3 min',
    distance: '0.5 miles',
  };

  const mockRideHistory = [
    {
      id: 'ride-1',
      date: '2024-01-15',
      time: '2:30 PM',
      pickup: '123 Main St, Downtown',
      destination: '456 Oak Ave, Uptown',
      duration: '22 min',
      fare: 18.50,
      rideType: 'Comfort',
      driverRating: 4.8,
      status: 'completed' as const,
    },
    {
      id: 'ride-2',
      date: '2024-01-14',
      time: '9:15 AM',
      pickup: 'Home',
      destination: 'Office Building',
      duration: '15 min',
      fare: 12.25,
      rideType: 'Economy',
      driverRating: 4.9,
      status: 'completed' as const,
    },
  ];

  const handleBookRide = (pickup: string, destination: string, rideType: string) => {
    setActiveRide({ pickup, destination, rideType });
    setRideStatus('searching');
    
    toast({
      title: "Ride Requested",
      description: `Looking for a ${rideType} ride from ${pickup} to ${destination}`,
    });

    // Simulate driver assignment
    setTimeout(() => {
      setRideStatus('driver_assigned');
      toast({
        title: "Driver Found!",
        description: `${mockDriver.name} is on the way`,
      });
    }, 3000);

    setTimeout(() => {
      setRideStatus('driver_arriving');
    }, 6000);
  };

  const handleCancelRide = () => {
    setActiveRide(null);
    setRideStatus('searching');
    toast({
      title: "Ride Cancelled",
      description: "Your ride has been cancelled",
    });
  };

  const handleContactDriver = (method: 'call' | 'message') => {
    toast({
      title: method === 'call' ? "Calling Driver" : "Messaging Driver",
      description: `Connecting you with ${mockDriver.name}`,
    });
  };

  const handleRepeatRide = (pickup: string, destination: string) => {
    handleBookRide(pickup, destination, 'economy');
  };

  const handleRateRide = (rideId: string) => {
    toast({
      title: "Rate Your Ride",
      description: "Rating feature would open here",
    });
  };

  const handleAddPaymentMethod = () => {
    toast({
      title: "Add Payment Method",
      description: "Payment setup would open here",
    });
  };

  // Show landing page for non-authenticated users
  if (!loading && !user) {
    return (
      <div className="min-h-screen bg-background">
        {/* Landing Header */}
        <header className="bg-card border-b">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-lg">
                  <Car className="h-6 w-6 text-accent-foreground" />
                </div>
                <h1 className="text-2xl font-bold">RideShare</h1>
              </div>
              <Link to="/auth">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Landing Content */}
        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-bold tracking-tight">
              Your Ride, Your Way
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Book rides instantly, track your driver in real-time, and enjoy safe, 
              comfortable transportation wherever you need to go.
            </p>
            <div className="flex justify-center">
              <Link to="/auth">
                <Button size="lg" className="text-lg px-8">
                  Start Riding Today
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Quick Booking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Book a ride in seconds with our streamlined booking process. 
                  No waiting, no hassle.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Real-time Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track your driver's location in real-time and get accurate 
                  arrival estimates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Trusted Drivers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All our drivers are verified and rated by the community 
                  for your safety and comfort.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent rounded-lg">
                <Car className="h-6 w-6 text-accent-foreground" />
              </div>
              <h1 className="text-2xl font-bold">RideShare</h1>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-current text-accent" />
                4.9
              </Badge>
              <Button variant="ghost" size="sm">
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeRide ? (
          <RideTracking
            driver={mockDriver}
            status={rideStatus}
            onCancelRide={handleCancelRide}
            onContactDriver={handleContactDriver}
          />
        ) : (
          <Tabs defaultValue="book" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="book" className="flex items-center gap-2">
                <Car className="h-4 w-4" />
                Book Ride
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <History className="h-4 w-4" />
                History
              </TabsTrigger>
              <TabsTrigger value="payment" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Payment
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Profile
              </TabsTrigger>
            </TabsList>

            <TabsContent value="book" className="mt-6">
              <RideBooking onBookRide={handleBookRide} />
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <RideHistory
                rides={mockRideHistory}
                onRepeatRide={handleRepeatRide}
                onRateRide={handleRateRide}
              />
            </TabsContent>

            <TabsContent value="payment" className="mt-6">
              <PaymentMethods
                paymentMethods={defaultPaymentMethods}
                selectedMethod={selectedPaymentMethod}
                onSelectMethod={setSelectedPaymentMethod}
                onAddPaymentMethod={handleAddPaymentMethod}
              />
            </TabsContent>

            <TabsContent value="profile" className="mt-6">
              <ProfileSettings />
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
    </ProtectedRoute>
  );
};

export default Index;
