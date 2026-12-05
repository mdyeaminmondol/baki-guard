// Labelled form control. Pass `as="select"` with option children, or input props.
export default function Field({ label, hint, as: Tag = 'input', id, children, ...props }) {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      <Tag id={id} {...props}>{children}</Tag>
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}
