import { church } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {church.logo && <img src={church.logo} alt="" className="mb-3 h-16" />}
          <p className="text-lg font-extrabold text-white">{church.fullName}</p>
          <p className="mt-1 text-sm">{church.address}</p>
        </div>
        <div className="flex gap-6 text-sm font-semibold">
          <a className="hover:text-white" href={church.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="hover:text-white" href={church.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {church.fullName}. Todos os direitos reservados.</p>
    </footer>
  )
}
