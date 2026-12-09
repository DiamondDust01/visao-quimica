// Ícones próprios do Visão Química. Mesma grade (24×24), traço e props dos ícones da Lucide,
// então entram no lugar deles sem mudar tamanhos: <FlaskConical className="h-6 w-6" aria-hidden="true" />.
// Os demais ícones do app continuam vindo de 'lucide-react'.

function Icone({ className = '', children, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

// Logo no topo e na boas-vindas: erlenmeyer com um olho (“Visão” + “Química”).
export function FlaskConical(props) {
  return (
    <Icone {...props}>
      <path d="M9 3h6" />
      <path d="M10 3v5.5L4.5 18.3A1.8 1.8 0 0 0 6.1 21h11.8a1.8 1.8 0 0 0 1.6-2.7L14 8.5V3" />
      <path d="M7.8 16.2c1.3-1.6 2.7-2.4 4.2-2.4s2.9.8 4.2 2.4c-1.3 1.6-2.7 2.4-4.2 2.4s-2.9-.8-4.2-2.4Z" />
      <circle cx="12" cy="16.2" r="1.1" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Aba Prática: tubo de ensaio com reagente e bolhas.
export function TestTubes(props) {
  return (
    <Icone {...props}>
      <path d="M7.5 3h9" />
      <path d="M9 3v14.5a3 3 0 0 0 6 0V3" />
      <path d="M9 11.5h6" />
      <circle cx="11" cy="15" r="1" fill="currentColor" stroke="none" />
      <circle cx="13.2" cy="17.4" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12.6" cy="8.2" r="0.8" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Botão “Mais”: lista de ligações com átomos na ponta.
export function Menu(props) {
  return (
    <Icone {...props}>
      <path d="M9 6h11" />
      <path d="M9 12h11" />
      <path d="M9 18h11" />
      <circle cx="4.5" cy="6" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="18" r="1.8" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Estruturas moleculares: anel de benzeno (aromático).
export function Hexagon(props) {
  return (
    <Icone {...props}>
      <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9Z" />
      <circle cx="12" cy="12" r="4.3" />
    </Icone>
  );
}

// Etapa escolar: capelo de formatura.
export function UserRound(props) {
  return (
    <Icone {...props}>
      <path d="M2 9.5 12 4.5l10 5-10 5Z" />
      <path d="M6 11.5V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.5" />
      <path d="M22 9.5V15" />
      <circle cx="22" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Guia de uso: interrogação dentro do hexágono.
export function CircleHelp(props) {
  return (
    <Icone {...props}>
      <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9Z" />
      <path d="M9.7 9.6a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2-2.3 3.6" />
      <circle cx="12" cy="16.8" r="1.1" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Regras: “i” dentro do hexágono.
export function Info(props) {
  return (
    <Icone {...props}>
      <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9Z" />
      <path d="M12 11v5.5" />
      <circle cx="12" cy="7.9" r="1.2" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Sobre e créditos: medalha com fita.
export function BookOpenText(props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M8.5 13.3 7 21.5l5-2.6 5 2.6-1.5-8.2" />
      <circle cx="12" cy="9" r="1.8" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Tema escuro: lua com pequenas partículas.
export function Moon(props) {
  return (
    <Icone {...props}>
      <path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.3 6.3 0 0 0 10 10Z" />
      <circle cx="17.2" cy="4.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="20.3" cy="8.3" r="0.9" fill="currentColor" stroke="none" />
    </Icone>
  );
}

// Subtema para revisar: hexágono aberto girando.
export function RotateCcw(props) {
  return (
    <Icone {...props}>
      <path d="M19.8 7.5 12 3 4.2 7.5v9L12 21l7.8-4.5" />
      <path d="m15.9 15.8 3.9.7-1.4 3.8" />
    </Icone>
  );
}

// Avisos na Prática e na sessão: losango de perigo do GHS.
export function TriangleAlert(props) {
  return (
    <Icone {...props}>
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12Z" />
      <path d="M12 7.5v5.5" />
      <circle cx="12" cy="16.3" r="1.2" fill="currentColor" stroke="none" />
    </Icone>
  );
}
