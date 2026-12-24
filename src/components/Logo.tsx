/** Eclipse cortado ao meio: um lado aceso, o outro só contorno. */
export default function Logo({ tamanho = 36 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M22 4v40A20 20 0 0 1 22 4Z" fill="var(--vermelho)" />
      <path d="M26 5.5a18.6 18.6 0 0 1 0 37" fill="none" stroke="var(--vermelho)" strokeWidth="3" />
    </svg>
  )
}
