import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Dashboard(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold">Customer Dashboard</h1>
        <p className="mt-3 text-gray-300">View your purchase history, open tickets, and active roles.</p>

        <div className="mt-6 glass p-6 rounded">
          <div className="text-gray-300">No purchases yet.</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
