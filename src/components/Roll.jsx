// A link word that rolls over to a violet copy of itself on hover.
export default function Roll({ children }) {
  return <span className="roll"><span data-text={children}>{children}</span></span>
}
