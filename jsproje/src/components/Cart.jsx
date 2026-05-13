import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { FaBasketballBall } from "react-icons/fa"; // İkon için

const Cart = () => {
  const [cart, setCart] = useState([]);

  // Sepetteki ürünleri getiren fonksiyon
  const fetchCart = () => {
    fetch("http://localhost:3000/cart")
      .then((res) => {
        if (!res.ok) throw new Error("Veri çekilemedi");
        return res.json();
      })
      .then((data) => setCart(data))
      .catch((err) => console.error("Sepet getirilemedi:", err));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Ürünü sepetten silen fonksiyon
  const removeFromCart = (product) => {
    fetch(`http://localhost:3000/cart/${product.id}`, {
      method: "DELETE", // HTTP metodunu DELETE olarak belirtiyoruz
    })
      .then((res) => {
        if (res.ok) {
          fetchCart(); // Silme başarılıysa listeyi yenile
        } else {
          alert("Ürün silinirken bir hata oluştu.");
        }
      })
      .catch((err) => console.error("Silme hatası:", err));
  };

  return (
    <div className="p-8 min-h-screen bg-white">
      {/* Üst Bilgi Satırı */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Sepetteki ürün sayısı: <span className="text-blue-900 font-bold">{cart.length}</span>
        </h2>
      </div>

      {cart.length === 0 ? (
        /* Sepet boşsa */
        <div className="flex flex-col items-center justify-center mt-32 space-y-4">
          <FaBasketballBall className="text-blue-900 text-8xl animate-bounce" />
          <h1 className="text-4xl font-bold text-black">Sepetiniz boş</h1>
        </div>
      ) : (
        /* Sepette ürün var ise */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cart.map((item) => (
            <ProductCard 
              key={item.id} 
              product={item} 
              buttonText="Sepetten kaldır" 
              buttonAction={removeFromCart} 
              color="bg-red-600 hover:bg-red-500"
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;