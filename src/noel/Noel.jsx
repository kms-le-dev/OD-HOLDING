import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import cadeaux from './cadeaux.webp'
import cloche from './cloche.webp'
import lumiere from './lumiere.webp'
import lutin from './lutin.webp'
import perenoel from './perenoel.webp'
import sapin from './sapin.webp'
import traineaux from './traineaux.webp'
import musiqueNoel from './musique-noel.mp3'
import './Noel.css'

const snowflakes = Array.from({ length: 38 }, (_, index) => ({
  id: index,
  left: `${(index * 29 + 7) % 100}%`,
  size: `${5 + (index * 7) % 9}px`,
  duration: `${8 + (index * 5) % 9}s`,
  delay: `${-((index * 3) % 12)}s`,
  drift: `${-55 + (index * 37) % 110}px`,
}))

const ChristmasTheme = () => {
  const audioRef = useRef(null)
  const [isMuted, setIsMuted] = useState(
    () => localStorage.getItem('od-holding-noel-music') === 'disabled',
  )

  useEffect(() => {
    document.body.classList.add('christmas-theme-active')
    const audio = audioRef.current
    if (!audio) return undefined

    audio.volume = 0.35
    audio.muted = isMuted

    let releaseListener = null
    if (!isMuted) {
      const playAudio = () => {
        audio.play().catch(() => {})
      }

      playAudio()

      releaseListener = () => {
        playAudio()
        window.removeEventListener('pointerdown', releaseListener)
        window.removeEventListener('keydown', releaseListener)
      }

      window.addEventListener('pointerdown', releaseListener, { once: true })
      window.addEventListener('keydown', releaseListener, { once: true })
    }

    return () => {
      document.body.classList.remove('christmas-theme-active')
      if (releaseListener) {
        window.removeEventListener('pointerdown', releaseListener)
        window.removeEventListener('keydown', releaseListener)
      }
      audio.pause()
    }
  }, [isMuted])

  const toggleMusic = () => {
    setIsMuted((currentMuted) => {
      const nextMuted = !currentMuted
      localStorage.setItem(
        'od-holding-noel-music',
        nextMuted ? 'disabled' : 'enabled',
      )
      return nextMuted
    })
  }

  return (
    <div className="christmas-theme">
      <audio ref={audioRef} src={musiqueNoel} loop preload="auto" />

      <button
        className="christmas-music-button"
        type="button"
        onClick={toggleMusic}
        aria-label={isMuted ? 'Activer la musique de Noël' : 'Désactiver la musique de Noël'}
        title={isMuted ? 'Activer la musique' : 'Désactiver la musique'}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      <div className="christmas-lights">
        <img src={lumiere} alt="" />
      </div>

      <div className="christmas-snow" aria-hidden="true">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="christmas-snowflake"
            style={{
              '--snow-left': flake.left,
              '--snow-size': flake.size,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
              '--snow-drift': flake.drift,
            }}
          />
        ))}
      </div>

      <img className="christmas-image christmas-tree" src={sapin} alt="" />
      <img className="christmas-image christmas-santa" src={perenoel} alt="" />
      <img className="christmas-image christmas-elf" src={lutin} alt="" />
      <img className="christmas-image christmas-gifts" src={cadeaux} alt="" />
      <img className="christmas-image christmas-bell" src={cloche} alt="" />
      <img className="christmas-image christmas-sleigh" src={traineaux} alt="" />
    </div>
  )
}

export default ChristmasTheme
