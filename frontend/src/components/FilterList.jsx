// A list of choices with the number of vendors beside each one.
export default function FilterList({ title, options, selected, countFor, onSelect }) {
  return (
    <div>
      <h2 className="mb-1 text-base">{title}</h2>
      {['', ...options].map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          aria-pressed={selected === option}
          className={`flex w-full cursor-pointer justify-between py-1.5 text-left hover:underline ${selected === option ? 'font-bold text-burgundy' : ''}`}
        >
          <span>{option || 'All'}</span>
          <span>{countFor(option)}</span>
        </button>
      ))}
    </div>
  )
}