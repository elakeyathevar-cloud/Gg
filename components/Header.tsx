import Link from 'next/link'

export default function Header(){
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between glass">
      <div className="flex items-center gap-4">
        <img src="/logo.svg" alt="DEVILMC" className="h-10 w-10" />
        <div>
          <div className="font-bold text-red-400">DEVILMC</div>
          <div className="text-xs text-gray-300">Official Lifesteal Store</div>
        </div>
      </div>
      <nav className="flex items-center gap-4">
        <Link href="/ranks"><a className="px-4 py-2 rounded-md hover:opacity-90">Ranks</a></Link>
        <Link href="/gems"><a className="px-4 py-2 rounded-md hover:opacity-90">Gems</a></Link>
        <Link href="/keys"><a className="px-4 py-2 rounded-md hover:opacity-90">Crate Keys</a></Link>
        <Link href="/checkout"><a className="bg-devil-red px-4 py-2 rounded-md text-black font-semibold">Open Ticket</a></Link>
      </nav>
    </header>
  )
}
