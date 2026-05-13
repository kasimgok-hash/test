import React from 'react';
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard"; 

const Home = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Verileri almak için fetch kullanımı
    fetch("http://localhost:3000/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Sunucu yanıt vermedi");
        }
        return res.json(); // Veriyi JSON formatına dönüştürür
      })
      .then((data) => {
        console.log("Gelen Veri:", data); 
        setProducts(data);
      })
      .catch((err) => {
        console.error("Hata oluştu:", err);
        setError("Veritabanına bağlanılamadı. Lütfen json-server'ı kontrol edin.");
      });
  }, []);

  const addToCart = (product) => {
    // Veri göndermek (POST) için fetch kullanımı
    fetch("http://localhost:3000/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product), // Veriyi stringe çevirerek göndeririz
    })
      .then((res) => {
        if (res.ok) {
          alert("Ürün sepete eklendi!");
        } else {
          alert("Hata: Ürün eklenemedi.");
        }
      })
      .catch((err) => {
        console.error("Post hatası:", err);
        alert("Bağlantı hatası!");
      });
  };

  if (error) return <div className="p-10 text-red-500 font-bold">{error}</div>;

  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold mb-6">
        Toplam ürün sayısı: <span className="text-blue-900">{products.length}</span>
      </h2>
      
      {products.length === 0 ? (
        <p>Ürünler yükleniyor veya bulunamadı...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <ProductCard 
              key={item.id} 
              product={item} 
              buttonText="Ekle" 
              buttonAction={addToCart} 
              color="bg-blue-800 hover:bg-blue-700"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;