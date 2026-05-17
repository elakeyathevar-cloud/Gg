import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'

const ranks = [
  {id:'elite', title:'ELITE', price:'$1.00', description:'Basic starter rank'},
  {id:'lord', title:'LORD', price:'$1.50', description:'Low-tier competitive'},
  {id:'mystical', title:'MYSTICAL', price:'$3.00', description:'Enhanced perks'},
  {id:'assassin', title:'ASSASSIN', price:'$3.50', description:'PvP optimized'},
  {id:'titan', title:'TITAN', price:'$5.00', description:'Massive perks'},
  {id:'devilplus', title:'DEVIL+', price:'$7.00', description:'Exclusive benefits'}
]

export default function Ranks(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold">Ranks Store</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ranks.map(r => <ProductCard key={r.id} product={r} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
