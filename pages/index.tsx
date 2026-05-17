import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'

const featured = [
  {id:'elite', title:'ELITE', price:'$1.00', description:'Starter rank'},
  {id:'lord', title:'LORD', price:'$1.50', description:'Popular rank'},
  {id:'titan', title:'TITAN', price:'$5.00', description:'Top tier rank'}
]

export default function Home(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto px-6">
        <Hero />

        <section className="mt-8">
          <h2 className="text-2xl font-bold">Featured Ranks</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        <section className="mt-12">
          <h3 className="text-xl font-semibold">How to Purchase</h3>
          <ol className="list-decimal ml-6 mt-3 text-gray-300">
            <li>Open a support ticket in Discord.</li>
            <li>Choose your desired package and staff will issue an invoice.</li>
            <li>Pay to the verified account, upload receipt in ticket.</li>
            <li>Staff verifies payment and delivers items in-game.</li>
          </ol>
        </section>
      </main>
      <Footer />
    </div>
  )
}
