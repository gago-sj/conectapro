import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <section className="relative pt-12 pb-20 min-h-[70vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800" />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                Conectamos você aos <span className="bg-gradient-to-r from-brand-blue to-brand-orange bg-clip-text text-transparent">melhores profissionais</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                Receba orçamentos, compare propostas e transforme seus projetos em realidade com profissionais qualificados.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/solicitar-orcamento" className="btn btn-primary">
                  Solicitar Orçamento Grátis <ArrowRight className="ml-2" size={18} />
                </Link>
                <Link href="/profissionais" className="btn btn-outline">
                  Conhecer Profissionais
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2"><CheckCircle className="text-green-500" size={16}/>100% Gratuito</div>
                <div className="flex items-center gap-2"><CheckCircle className="text-green-500" size={16}/>Profissionais Verificados</div>
                <div className="flex items-center gap-2"><CheckCircle className="text-green-500" size={16}/>Resposta em 24h</div>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <img
                alt="ConectaPro"
                className="w-full max-w-lg h-auto drop-shadow-2xl rounded-2xl"
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c206198ae5641ce123dd45/943d6b07a_ChatGPTImage10desetde202519_28_14.png"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-6 text-center">Nossos Serviços</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              ['Construção & Reforma', 'construcao_reforma'],
              ['Design & Decoração', 'design_decoracao'],
              ['Elétrica & Hidráulica', 'instalacoes_manutencao'],
              ['Jardinagem & Paisagismo', 'jardinagem'],
              ['Tecnologia & Consultoria', 'tecnologia_ti'],
              ['Limpeza & Organização', 'limpeza_organizacao'],
            ].map(([label, cat]) => (
              <a key={cat} href={`/solicitar-orcamento?categoria=${cat}`} className="card hover:shadow-md transition">
                <div className="text-lg font-semibold mb-1">{label}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Solicitar orçamento →</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
