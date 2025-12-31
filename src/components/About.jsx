import React from 'react';
import salon from '../assets/salon.jpg'; // Assure-toi que le chemin est correct

const About = () => {
  return (
    <div className="p-8 bg-base-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Texte à gauche */}
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-pink-700 relative inline-block">
            À propos de GlamBeauty
            {/* Soulignement décoratif */}
            <span className="absolute left-0 -bottom-1 w-20 h-1 bg-yellow-400 rounded-full"></span>
          </h2>
          <p className="text-gray-700 text-lg">
            Bienvenue sur notre boutique de maquillage, où nous vous proposons les meilleurs produits
            pour sublimer votre beauté. Notre objectif est de vous offrir une expérience agréable et stylée.
          </p>
          <p className="text-gray-600">
            Explorez notre collection exclusive et profitez de conseils personnalisés pour choisir
            les produits qui vous correspondent parfaitement.
          </p>
          <button className="btn btn-pink mt-4">En savoir plus</button>
        </div>

        {/* Image à droite */}
        <div>
          <img
            src={salon}
            alt="Chapet"
            className="rounded-lg shadow-lg w-full max-h-80 md:max-h-96 object-cover border-4 border-pink-300"
          />
        </div>

      </div>
    </div>
  );
};

export default About;
