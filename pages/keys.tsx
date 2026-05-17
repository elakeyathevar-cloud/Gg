import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'

const keys = [
  {id:'master', title:'MASTER CRATE KEY', price:'$0.50'},
  {id:'steal', title:'STEAL CRATE KEY', price:'$1.00'},
  {id:'monthly', title:'MONTHLY CRATE KEY', price:'$3.00'}
]

export default function Keys(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold">Crate Keys</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {keys.map(k => <ProductCard key={k.id} product={k} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
