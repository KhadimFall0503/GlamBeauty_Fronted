import React from "react";
import { Truck, ShieldCheck, Sparkles, Headset } from "lucide-react";

const Services = () => {
  return (
    <section className="py-24 ">
      <div className="max-w-7xl mx-auto px-6">

        {/* Titre */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-gray-900 relative inline-block">
            Nos <span className="text-pink-500">Services</span>
            <span className="absolute left-1/2 -bottom-3 w-24 h-1 bg-pink-400 rounded-full -translate-x-1/2"></span>
          </h2>
          <p className="mt-5 text-gray-600 text-lg">
            Une expérience beauté premium, pensée pour vous
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Carte */}
          {[
            {
              icon: <Truck size={44} />,
              title: "Livraison rapide",
              desc: "Recevez vos produits rapidement et en toute sécurité."
            },
            {
              icon: <ShieldCheck size={44} />,
              title: "Produits authentiques",
              desc: "Des cosmétiques 100% certifiés et de qualité supérieure."
            },
            {
              icon: <Sparkles size={44} />,
              title: "Beauté & tendances",
              desc: "Les dernières tendances makeup pour sublimer votre style."
            },
            {
              icon: <Headset size={44} />,
              title: "Support 24/7",
              desc: "Notre équipe est à votre écoute à tout moment."
            }
          ].map((service, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-md border border-pink-100 rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3"
            >
              {/* Icône */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-pink-100 text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition">
                  {service.icon}
                </div>
              </div>

              {/* Texte */}
              <h3 className="text-xl font-bold text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;
