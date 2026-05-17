import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Admin(){
  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold">Staff / Admin Panel</h1>
        <p className="mt-3 text-gray-300">Ticket queue, invoice approvals, coupons, and flash sale controls.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6 rounded">Ticket Queue (placeholder)</div>
          <div className="glass p-6 rounded">Invoice Approvals (placeholder)</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
