import type { ResidentVideo } from '../content/site'

type Props = { video: ResidentVideo; titleAs: 'h2' | 'h3'; playing: boolean; onPlay: () => void }

/** Shows a still until play is pressed, so YouTube's player loads only when wanted. */
export function VideoCard({ video, titleAs: Title, playing, onPlay }: Props) {
  const { youtubeId, title, shape, start = 0, sampleFrom } = video
  const still = (name: string) => `https://i.ytimg.com/vi/${youtubeId}/${name}.jpg`

  return (
    <li className={`video video--${shape}`}>
      <div className="video__frame">
        {playing ? (
          <iframe
            ref={(el) => el?.focus()}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1&start=${start}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" aria-label={`Play video: ${title}`} onClick={onPlay}>
            <img
              src={still(shape === 'tall' ? 'oardefault' : 'maxresdefault')}
              alt=""
              onLoad={(e) => {
                // With no sharper still, YouTube sends a 120px grey placeholder instead
                if (e.currentTarget.naturalWidth === 120) e.currentTarget.src = still('hqdefault')
              }}
            />
            <svg viewBox="0 0 88 88" aria-hidden="true">
              <circle cx="44" cy="44" r="44" />
              <path d="M35 28.5v31a2 2 0 0 0 3 1.7l26-15.5a2 2 0 0 0 0-3.4L38 26.800a2 2 0 0 0-3 1.7z" />
            </svg>
          </button>
        )}
      </div>
      <Title className="video__title">{title}</Title>
      {sampleFrom && <p className="video__sample">Sample video from {sampleFrom}. Not shown on the live site.</p>}
    </li>
  )
}
