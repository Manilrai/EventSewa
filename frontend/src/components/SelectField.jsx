export default function SelectField({ id, label, options, placeholder, ...selectProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-semibold">{label}</label>
      <select
        id={id}
        name={id}
        className="h-11 w-full rounded-sm border border-burgundy bg-ivory px-3 text-espresso"
        {...selectProps}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}