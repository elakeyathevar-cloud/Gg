import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <motion.h1 initial={{y:10, opacity:0}} animate={{y:0, opacity:1}} className="text-4xl md:text-6xl font-extrabold leading-tight">
            Upgrade Your Lifesteal Experience
          </motion.h1>
          <p className="mt-4 text-gray-300">Premium ranks, gems, keys and VIP upgrades — paid via Discord ticket invoices with manual verification and instant role sync.</p>
          <div className="mt-6 flex gap-4">
            <a href="/checkout" className="bg-red-600 text-white px-5 py-3 rounded-md shadow-lg">Open Ticket</a>
            <a href="/ranks" className="border border-gray-700 px-5 py-3 rounded-md">Shop Ranks</a>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="glass p-6 rounded-xl">
            <div className="text-sm text-gray-400">Live Sales</div>
            <div className="mt-4 text-2xl font-bold">0 purchases in the last 24h</div>
          </div>
        </div>
      </div>
    </section>
  )
}
