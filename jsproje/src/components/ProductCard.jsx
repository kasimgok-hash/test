const ProductCard = ({ product, buttonText, buttonAction, color }) => {
  return (
    <div className="border rounded-2xl shadow-lg overflow-hidden flex flex-col bg-white">
      <img src={product.image} alt={product.title} className="h-64 w-full object-cover p-2 rounded-3xl" />
      <div className="p-4 flex-1">
        <h3 className="font-bold text-lg truncate">{product.title}</h3>
        <div className="flex justify-between items-center mt-2">
          <span className="text-blue-800 text-sm font-semibold">{product.category}</span>
          <span className="font-bold">{product.price} ₺</span>
        </div>
      </div>
      <button 
        onClick={() => buttonAction(product)}
        className={`w-[90%] mx-auto mb-4 py-2 rounded-lg text-white transition-colors ${color}`}
      >
        {buttonText}
      </button>
    </div>
  );
};

export default ProductCard;