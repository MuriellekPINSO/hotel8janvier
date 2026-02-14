
import React from 'react';
import { SERVICES } from '../constants';
import { IconWifi, IconUtensils, IconGroups, IconPhone, IconBed, IconCar } from './Icons';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16">
          <div className="lg:col-span-1">
            <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">Expérience 5 Étoiles</span>
            <h2 className="text-4xl font-serif text-secondary mb-6 leading-tight">Services & Commodités</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nous anticipons vos besoins pour rendre votre séjour inoubliable.
            </p>
          </div>

          <div className="lg:col-span-3 grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 border border-gray-200 rounded-sm hover:shadow-lg transition-all duration-300">
                <div className="text-primary mb-6">
                  {service.icon === 'wifi' && <IconWifi size={32} strokeWidth={1.5} />}
                  {service.icon === 'restaurant' && <IconUtensils size={32} strokeWidth={1.5} />}
                  {service.icon === 'groups' && <IconGroups size={32} strokeWidth={1.5} />}
                  {service.icon === 'support_agent' && <IconPhone size={32} strokeWidth={1.5} />}
                  {service.icon === 'hotel' && <IconBed size={32} strokeWidth={1.5} />}
                  {service.icon === 'directions_car' && <IconCar size={32} strokeWidth={1.5} />}
                </div>
                <h4 className="font-bold text-secondary mb-3">{service.name}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
