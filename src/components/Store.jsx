import React, { useState, useEffect } from "react";
import api from "../api";
import { toast } from "react-hot-toast";

const Store = () => {
  const [produits, setProduits] = useState([]);

  useEffect(() => {
    const fetchProduits = async () => {
      try {
        const response = await api.get("produits/");
        setProduits(response.data);
      } catch (error) {
        console.error(error);
        toast.error("Erreur lors de la récupération des produits");
      }
    };
    fetchProduits();
  }, []);

  return (
    <section className="py-20  min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Titre */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-extrabold text-gray-900">
            GlamBeauty <span className="text-pink-500">Store</span> 
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Des produits de maquillage haut de gamme pour sublimer votre beauté
          </p>
        </div>

        {/* Produits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {produits.map((produit) => (
            <div
              key={produit.id}
              className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={produit.image}
                  alt={produit.nom}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Badge stock */}
                <span className="absolute top-4 left-4 bg-pink-500 text-white text-xs px-3 py-1 rounded-full shadow">
                  {produit.stock} en stock
                </span>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {produit.nom}
                </h2>

                <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                  {produit.description}
                </p>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-2xl font-extrabold text-pink-600">
                    {produit.prix} €
                  </span>

                  <button className="btn btn-primary btn-sm px-6 shadow-md hover:scale-105 transition-transform">
                    Ajouter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Store;
