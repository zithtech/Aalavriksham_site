import { useState } from 'react'
import { residentVideos } from '../content/site'
import { VideoCard } from './VideoCard'

type Props = { titleAs: 'h2' | 'h3'; limit?: number }

export function ResidentVideos({ titleAs, limit }: Props) {
  // Only one video plays at a time
  const [playing, setPlaying] = useState<string | null>(null)

  return (
    <ul className="residents__videos">
      {residentVideos.slice(0, limit).map((video) => (
        <VideoCard
          key={video.youtubeId}
          video={video}
          titleAs={titleAs}
          playing={playing === video.youtubeId}
          onPlay={() => setPlaying(video.youtubeId)}
        />
      ))}
    </ul>
  )
}
