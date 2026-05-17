type Product = {
  id: string;
  title: string;
  price: string;
  description?: string;
}

export default function ProductCard({product}:{product:Product}){
  return (
    <div className="glass p-6 rounded-xl shadow-lg hover:scale-105 transform transition">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-bold text-lg">{product.title}</div>
          <div className="text-sm text-gray-400">{product.description}</div>
        </div>
        <div className="text-right">
          <div className="font-extrabold text-2xl text-red-400">{product.price}</div>
          <a href="/checkout" className="mt-3 inline-block bg-devil-neon text-black px-3 py-1 rounded">Buy</a>
        </div>
      </div>
    </div>
  )
}
