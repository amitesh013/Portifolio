export function KatanaDivider({
  chapter,
  label,
}: {
  chapter: string
  label: string
}) {
  return (
    <div className="katana-divider" aria-hidden="true">
      <span className="katana-chapter">{chapter}</span>
      <i className="katana-line" />
      <span className="katana-label">{label}</span>
      <span className="katana-seal">AR</span>
    </div>
  )
}
