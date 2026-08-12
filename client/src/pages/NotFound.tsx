import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'wouter';

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#f5f7fb] px-6 text-center"><div><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#10152d] text-[#7df5ef]"><Compass /></div><p className="mt-8 text-sm font-bold uppercase tracking-[.18em] text-[#7457ee]">Erro 404</p><h1 className="mt-3 text-4xl font-bold text-[#10152d]">Página não encontrada</h1><p className="mx-auto mt-4 max-w-md text-slate-600">O endereço que procura não existe ou foi movido. Volte ao início para continuar a navegar.</p><Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#10152d] px-6 py-3 font-semibold text-white transition hover:bg-[#252d50]"><ArrowLeft className="h-4 w-4" /> Voltar ao início</Link></div></main>;
}
