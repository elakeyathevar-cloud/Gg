export default function Footer(){
  return (
    <footer className="w-full py-8 px-6 mt-12 text-sm text-gray-300 glass">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
        <div>
          <div className="font-bold text-red-400">DEVILMC</div>
          <div className="mt-2">Official Lifesteal Store — Secure Discord ticket payments only.</div>
        </div>
        <div className="flex gap-4 items-center">
          <a href="#" className="hover:underline">Discord</a>
          <a href="#" className="hover:underline">Twitter</a>
          <a href="#" className="hover:underline">Terms</a>
        </div>
      </div>
    </footer>
  )
}
