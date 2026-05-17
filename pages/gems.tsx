import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'

const gems = [
  {id:'g600', title:'600 Gems', price:'$0.80'},
  {id:'g1300', title:'1,300 Gems', price:'$1.60'},
  {id:'g2800', title:'2,800 Gems', price:'$3.25'},
  {id:'g5200', title:'5,200 Gems', price:'$5.60'},
  {id:'g8200', title:'8,200 Gems', price:'$7.80'},
  {id:'g14000', title:'14,000 Gems', price:'$12.50'}
]

export default function Gems(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold">Gems</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {gems.map(g => <ProductCard key={g.id} product={g} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
