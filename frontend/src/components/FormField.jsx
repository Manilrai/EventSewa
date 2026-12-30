export default function FormField({ id, label, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}</label>
      <input
        id={id}
        name={id}
        required
        className="h-11 w-full rounded-sm border border-burgundy bg-ivory px-3"
        {...inputProps}
      />
    </div>
  )
}