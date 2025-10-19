export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="container py-8 text-sm text-gray-600 dark:text-gray-300">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c206198ae5641ce123dd45/943d6b07a_ChatGPTImage10desetde202519_28_14.png"
                className="h-8 w-auto"
                alt="ConectaPro"
              />
              <span className="font-semibold">ConectaPro</span>
            </div>
            <p>Do orçamento à solução, em um só lugar.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contato</h4>
            <p>📧 conectapro@email.com</p>
            <p>🛠️ conectaprosuporte24horas@gmail.com</p>
            <p>📱 (37) 99112-7533</p>
            <p>🌐 www.conectaprobr.com.br</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Links</h4>
            <ul className="space-y-1">
              <li><a className="hover:underline" href="/">Início</a></li>
              <li><a className="hover:underline" href="/solicitar-orcamento">Solicitar Orçamento</a></li>
              <li><a className="hover:underline" href="/profissionais">Profissionais</a></li>
              <li><a className="hover:underline" href="/suporte">Suporte</a></li>
              <li><a className="hover:underline" href="/contato">Contato</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-gray-500">© 2024 CONECTAPRO. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}
