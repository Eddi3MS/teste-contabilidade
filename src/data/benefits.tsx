export const benefits = [
  {
    text: (
      <p className="text-base">
        Abertura de empresa grátis
        <br />
        (sem taxas de honorários).
      </p>
    ),
    icon: '/benefits/cash-off.png',
    bg: 'var(--card-white)',
  },
  {
    text: (
      <p className="text-base">
        Certificado digital incluso
        <br />
        no 1º ano.
      </p>
    ),
    icon: '/benefits/certificate.png',
    bg: 'var(--card-gray-light)',
  },
  {
    text: (
      <p className="text-base">
        Emissor de notas <br className="hidden-mob" />
        fiscais
        <br className="hidden-desktop" /> integrado.
      </p>
    ),
    icon: '/benefits/note.png',
    bg: 'var(--card-gray)',
  },
  {
    text: (
      <p className="text-base">
        Plataforma contábil online com fluxo
        <br />
        de caixa, lançamentos, relatórios e<br />
        controle de impostos.
      </p>
    ),
    icon: '/benefits/laptop.png',
    bg: 'var(--card-green-light)',
  },
  {
    text: (
      <p className="text-base">
        Atendimento personalizado
        <br />
        (WhatsApp, telefone, e-mail e vídeo).
      </p>
    ),
    icon: '/benefits/support.png',
    bg: 'var(--card-green)',
  },
]

export type Benefit = (typeof benefits)[0]
