import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { 
  Droplets, 
  Wind, 
  Paintbrush, 
  Sparkles, 
  Zap, 
  Wrench, 
  Car, 
  Tv, 
  Smartphone, 
  Wifi, 
  Home, 
  Hammer,
  Scissors,
  Camera,
  Settings
} from 'lucide-react';

type ServiceId = string;

interface Service {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  price: string;
  service: ServiceId;
}

interface ServicesPageProps {
  navigateTo: (page: string) => void;
}

type ServiceState = {
  selectedService: ServiceId | null;
  isLoading: boolean;
  error: string | null;
};

export function ServicesPage({ navigateTo }: ServicesPageProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [state, setState] = useState<ServiceState>({
    selectedService: null,
    isLoading: true,
    error: null
  });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        // Simulate API call to a local dev server or a mock API
        // In a real app, this would be your API endpoint
        const response = await fetch('http://localhost:3000/api/services');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        

        const iconMap: { [key: string]: React.ReactNode } = {
          'Plumbing': <Droplets className="h-10 w-10 text-blue-500" />,
          'AC Repair & Service': <Wind className="h-10 w-10 text-green-500" />,
          'Home Cleaning': <Sparkles className="h-10 w-10 text-purple-500" />,
          'Painting': <Paintbrush className="h-10 w-10 text-orange-500" />,
          'Electrical Work': <Zap className="h-10 w-10 text-yellow-500" />,
          'Appliance Repair': <Wrench className="h-10 w-10 text-gray-600" />,
          'Car Service': <Car className="h-10 w-10 text-red-500" />,
          'TV & Electronics': <Tv className="h-10 w-10 text-indigo-500" />,
          'Phone Repair': <Smartphone className="h-10 w-10 text-pink-500" />,
          'Internet & Tech': <Wifi className="h-10 w-10 text-cyan-500" />,
          'Home Improvement': <Home className="h-10 w-10 text-brown-500" />,
          'Carpentry': <Hammer className="h-10 w-10 text-slate-600" />,
        };

        const formattedServices = data.map((service: any) => ({
          id: service.id,
          title: service.name,
          description: service.description,
          icon: iconMap[service.name] || <Settings className="h-10 w-10 text-gray-500" />,
          price: `From ৳${200 + service.id * 100}`,
          service: service.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
        }));

        setServices(formattedServices);
      } catch (error) {
        console.error('Failed to fetch services:', error);
        setState(prev => ({ ...prev, error: 'Could not load services. Please try again later.' }));
      } finally {
        setState(prev => ({ ...prev, isLoading: false }));
      }
    };

    fetchServices();
  }, []);


  const handleServiceClick = (service: ServiceId): void => {
    setState(prev => ({
      ...prev,
      selectedService: service === prev.selectedService ? null : service
    }));
  };

  const handleBookService = async (serviceId: ServiceId): Promise<void> => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      // Find the selected service details
      const selectedService = services.find(s => s.service === serviceId);
      if (!selectedService) {
        throw new Error('Service not found');
      }
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      // Navigate with service details in URL
      navigateTo(`booking?service=${selectedService.service}&title=${encodeURIComponent(selectedService.title)}&price=${encodeURIComponent(selectedService.price)}`);
    } catch (err) {
      setState(prev => ({ ...prev, error: 'Failed to process booking. Please try again.' }));
      console.error('Booking error:', err);
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional home services delivered by verified local experts. Choose from our wide range of services and get instant quotes.
          </p>
        </div>

        {state.error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {state.error}
          </div>
        )}

        {/* Services Grid */}
        {state.isLoading ? (
          <div className="text-center col-span-full py-20">
            <p className="text-lg text-gray-500">Loading services...</p>
          </div>
        ) : (
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
            role="grid"
            aria-label="Services grid"
          >
            {services.map((service) => (
              <Card
                key={service.id} 
                className={`cursor-pointer transition-all duration-300 ${state.selectedService === service.service ? 'ring-2 ring-blue-500 shadow-2xl scale-105' : 'hover:shadow-xl hover:scale-105'} bg-white`}
                onClick={() => handleServiceClick(service.service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleServiceClick(service.service);
                  }
                }}
              tabIndex={0}
              role="button"
              aria-expanded={state.selectedService === service.service}  // Fixed: Use state.selectedService instead of undefined selectedService
              aria-label={`View details for ${service.title} service`}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className={`rounded-xl p-3 flex-shrink-0 transition-colors duration-300 ${state.selectedService === service.service ? 'bg-blue-50' : 'bg-gray-50'}`}>
                    {service.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-green-600">
                        {service.price}
                      </span>
                      <Button 
                        className={`${state.isLoading ? 'opacity-75 cursor-not-allowed' : ''} bg-blue-600 hover:bg-blue-700 text-white`}
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookService(service.service);
                        }}
                        disabled={state.isLoading}
                        aria-label={`Book ${service.title} service`}
                      >
                        {state.isLoading ? 'Booking...' : 'Book Now'}
                      </Button>
                    </div>
                    {state.selectedService === service.service && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h4 className="font-semibold text-gray-900 mb-2">Service Details</h4>
                        <ul className="text-sm text-gray-600 space-y-2">
                          <li>✓ Professional {service.title} experts</li>
                          <li>✓ Same-day service available</li>
                          <li>✓ Guaranteed satisfaction</li>
                          <li>✓ Competitive pricing</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-blue-900 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Don't See What You Need?
            </h2>
            <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
              We offer many more services! Contact us directly and we'll connect you with the right professional.
            </p>
            <Button 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3"
              onClick={() => navigateTo('contact')}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}