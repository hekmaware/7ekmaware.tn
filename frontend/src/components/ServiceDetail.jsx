import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockServices } from '@/data/mock';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const ServiceDetail = () => {
  const { serviceSlug } = useParams();
  const service = mockServices.find(s => s.path === serviceSlug);

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-900 pt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-white mb-6">Service not found</h1>
          <Link 
            className="inline-block px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-200" 
            to="/"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {service.title}
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl">{service.fullDescription}</p>
        </div>

        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">What we offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.offerings.map((offering, i) => (
              <div key={i} className="flex items-start space-x-3">
                <span className="text-blue-400 text-xl mt-1">•</span>
                <span className="text-gray-300">{offering}</span>
              </div>
            ))}
          </div>
        </div>

        {service.examples && service.examples.length > 0 && (
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-white mb-6">Project Examples</h3>
            <Carousel className="w-full">
              <CarouselContent>
                {service.examples.map((example, idx) => (
                  <CarouselItem key={idx}>
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div className="rounded-lg overflow-hidden">
                          <img 
                            src={example.image} 
                            alt={example.name}
                            className="w-full h-80 object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-2xl font-bold text-white mb-4">{example.name}</h4>
                          <p className="text-gray-300 text-lg leading-relaxed">{example.description}</p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        )}

        <div className="text-center">
          <Link 
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105" 
            to="/"
          >
            ← Back to Services
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;



