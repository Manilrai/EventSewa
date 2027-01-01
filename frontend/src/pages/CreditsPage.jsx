const photos = [
  { usedFor: 'Home page and forms', title: 'RL1A0253', author: 'KCBalletMedia', link: 'https://www.flickr.com/photos/67555847@N06/18882150393' },
  { usedFor: 'Sample Garden Venue', title: 'dining room', author: 'liz west', link: 'https://www.flickr.com/photos/calliope/758067782' },
  { usedFor: 'Sample City Banquet', title: 'Glamorous', author: 'Kenny Louie', link: 'https://www.flickr.com/photos/kwl/3317307473' },
  { usedFor: 'Sample Bhoj Catering', title: 'Mind of a Chef Season 2 with April Bloomfield - Episode 13', author: 'Breville USA', link: 'https://www.flickr.com/photos/breville/12441354114' },
  { usedFor: 'Sample Lens Studio', title: 'ZBA_5529', author: 'zaini abdullah', link: 'https://www.flickr.com/photos/zakulaan/3045035337' },
  { usedFor: 'Sample Phool Decoration', title: '_MG_3165', author: 'Gh0stman', link: 'https://www.flickr.com/photos/ghostman/16271600174' },
]

export default function CreditsPage() {
  return (
    <>
      <h1>Photo credits</h1>
      <p className="mt-2 max-w-prose">
        These photos stand in for vendor photos and do not show the sample businesses. They were cropped and are used
        under the <a href="https://creativecommons.org/licenses/by/2.0/" className="underline">CC BY 2.0 licence</a>.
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