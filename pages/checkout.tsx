import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Checkout(){
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold">Discord Invoice Checkout</h1>
        <p className="mt-4 text-gray-300">This store uses a Discord ticket invoice system. Start by opening a ticket in our Discord and selecting your package. Staff will create an invoice and verify your payment.</p>

        <div className="mt-8 glass p-6 rounded">
          <h3 className="font-semibold">Open Ticket</h3>
          <p className="text-sm text-gray-300 mt-2">Click the button to jump to Discord and open a purchase ticket. Add your selected package name to the ticket.</p>
          <div className="mt-4">
            <a href="#" className="bg-red-600 px-4 py-2 rounded text-white">Open Discord Ticket</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
