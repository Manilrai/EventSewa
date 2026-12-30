const photos = [
  { usedFor: 'Home page and forms', title: 'RL1A0253', author: 'KCBalletMedia', link: 'https://www.flickr.com/photos/67555847@N06/18882150393' },
]

export default function CreditsPage() {
  return (
    <>
      <h1>Photo credits</h1>
      <p className="mt-2 max-w-prose">
        This photo was cropped and is used under the <a href="https://creativecommons.org/licenses/by/2.0/" className="underline">CC BY 2.0 licence</a>.
      </p>
      <ul className="mt-4">
        {photos.map((photo) => (
          <li key={photo.link} className="border-t border-espresso/15 py-3">
            {photo.usedFor}: <a href={photo.link} className="font-semibold text-burgundy underline">{photo.title}</a> by {photo.author}
          </li>
        ))}
      </ul>
    </>
  )
}