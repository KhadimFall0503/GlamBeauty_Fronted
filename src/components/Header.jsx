import React from "react";
import fond from "../assets/salon.jpg";

const Header = () => {
  return (
    <section
      className="hero min-h-screen bg-cover bg-center relative"
      style={{
    backgroundImage: `url(${fond})`,
    backgroundAttachment: 'fixed',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
    >
      {/* Overlay pour rendre le texte lisible */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="hero-content text-center text-white relative z-10 flex flex-col items-center">
        <h1 className="text-5xl font-bold">
          Bienvenue sur GlamBeauty 
        </h1>
        <p className="py-4 text-lg max-w-xl">
          Découvrez notre boutique en ligne et trouvez des produits de qualité
          pour tous vos besoins. Facile, rapide et sécurisé.
        </p>
        <button className="btn bg-pink-800 text-white">Voir nos produits</button>
      </div>
    </section>
  );
};

export default Header;
