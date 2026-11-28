import { useProgress } from '@react-three/drei'
import { useEffect, useState } from 'react'

export const useSceneReady = () => {
  const progress = useProgress((s) => s.progress)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (progress >= 100) {
      const id = setTimeout(() => setReady(true), 500)
      return () => clearTimeout(id)
    }
  }, [progress])

  return ready
}
