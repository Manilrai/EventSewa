import photo from '../assets/dinner-table.jpg'

// Used by the login and registration pages: the form on the left, a photo on the right.
export default function FormLayout({ children }) {
  return (
    <div className="grid bg-alabaster md:grid-cols-[26rem_1fr]">
      <div className="p-6 sm:p-8">{children}</div>
      <img src={photo} alt="" className="hidden h-full min-h-0 w-full object-cover md:block" />
    </div>
  )
}