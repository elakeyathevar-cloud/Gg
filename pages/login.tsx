import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Login(){
  return (
    <div>
      <Header />
      <main className="max-w-md mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold">Log in with Discord</h1>
        <p className="mt-2 text-gray-300">Authenticate with your Discord account to view purchases and open tickets.</p>
        <div className="mt-6">
          <a href="/api/auth/discord" className="bg-purple-600 px-4 py-2 rounded text-white">Sign in with Discord</a>
        </div>
      </main>
      <Footer />
    </div>
  )
}
