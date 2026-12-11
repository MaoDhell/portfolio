import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, useAnimations, useProgress } from '@react-three/drei'
import { EffectComposer, N8AO, Bloom } from '@react-three/postprocessing'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { scrollState } from './scrollState'

// Precarga en paralelo: empieza a bajar apenas carga el bundle
useGLTF.preload('/models/room.opt.glb')
useGLTF.preload('/models/Mao.opt.glb')


const START = 0.1 
const END = 0.85   

// Mao
const SIT_POS = new THREE.Vector3(0, 0.8, 0.5)
const STAND_POS = new THREE.Vector3(0, 0.8, 2.4) //Ajustar
const SIT_ROT = Math.PI
const STAND_ROT = 0
// Mao Eyes
const EYE_NAMES = ['eyes_L', 'eyes_R'] 
const EYE_MAX = { yaw: 0.35, pitch: 0.2 }
const _qParent = new THREE.Quaternion()
const _qDelta = new THREE.Quaternion()
const _euler = new THREE.Euler()

// Chair
const CHAIR_NAME = 'silla'
const CHAIR_PUSH = new THREE.Vector3(0, 0, 1.2)
const CHAIR_TURN = -0.9

const Room = () => {
  const { scene, animations } = useGLTF('/models/room.opt.glb')
  const { actions } = useAnimations(animations, scene)
  const chair = useRef(null)
  const chairHome = useRef(null)
  
  useEffect(() => {
    const names = []
    scene.traverse((child) => {
      names.push(child.name)
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
      if (child.isLight) {
        child.intensity *= 5
      }
    })

    const c = scene.getObjectByName(CHAIR_NAME)
    if(c){
      chair.current = c
      chairHome.current = {pos: c.position.clone(), rotY: c.rotation.y}
    } else {
      console.warn('No se encontró el objeto "${CHAIR_NAME}" en room.glb', names)
    }

    if (actions && Object.keys(actions).length > 0) {
      console.log('Animaciones de Room disponibles:', Object.keys(actions))
      actions?.sirius?.play()
    } else {
      console.log('No se encontraron animaciones en room.glb')  
    }
  }, [scene, actions])

  useFrame(() => {
    if (!chair.current) return
    const m = THREE.MathUtils.smoothstep(scrollState.progress, START, END)
    chair.current.position.copy(chairHome.current.pos).addScaledVector(CHAIR_PUSH, m)
    chair.current.rotation.y = chairHome.current.rotY + CHAIR_TURN * m
  })

  return <primitive object={scene} />
}

const Character = () => {
  const { scene, animations } = useGLTF('/models/Mao.opt.glb')
  const { actions } = useAnimations(animations, scene)
  const weights = useRef({ Typing: 1, StandUp: 0, Idle: 0 })
  const eyes = useRef([])

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    const { Typing, StandUp, Idle } = actions
    Typing?.reset().play()
    Typing?.setEffectiveWeight(1)
    if (StandUp) {
      StandUp.reset().play()
      StandUp.paused = true 
      StandUp.setEffectiveWeight(0)
    }
    if (Idle) {
      Idle.reset().play()
      Idle.setEffectiveWeight(0)
    }
  }, [actions, scene])

  useEffect(() => {
    eyes.current = EYE_NAMES
      .map((n) => scene.getObjectByName(n))
      .filter(Boolean)
      .map((obj) => ({ obj, rest: obj.quaternion.clone(), cur: { x: 0, y: 0 } }))

    if (eyes.current.length === 0) {
      const candidates = []
      scene.traverse((c) => {
        if (/eye|ojo|head|face/i.test(c.name)) candidates.push(c.name)
      })
      console.warn('No encontré los ojos. Candidatos en Mao.glb:', candidates)
    }
  }, [scene])

  useFrame((state, delta) => {
    const p = scrollState.progress

    const move = THREE.MathUtils.smoothstep(p, START, END)
    const turn = THREE.MathUtils.smoothstep(p, 0.5, 1)
    scene.position.lerpVectors(SIT_POS, STAND_POS, move)
    scene.rotation.y = THREE.MathUtils.lerp(SIT_ROT, STAND_ROT, turn)

    const look = THREE.MathUtils.smoothstep(p, END - 0.15, END)
    const { pointer } = state
    for (const e of eyes.current) {
      e.cur.x = THREE.MathUtils.damp(e.cur.x, -pointer.y * EYE_MAX.pitch * look, 8, delta)
      e.cur.y = THREE.MathUtils.damp(e.cur.y, pointer.x * EYE_MAX.yaw * look, 8, delta)
      _qDelta.setFromEuler(_euler.set(e.cur.x, e.cur.y, 0, 'YXZ'))
      e.obj.parent.getWorldQuaternion(_qParent)
      e.obj.quaternion
        .copy(e.rest)
        .premultiply(_qParent)
        .premultiply(_qDelta)
        .premultiply(_qParent.invert())
    }

    const { Typing, StandUp, Idle } = actions
    if (!Typing || !StandUp || !Idle) return 

    const target =
      p < START ? { Typing: 1, StandUp: 0, Idle: 0 }
      : p < END ? { Typing: 0, StandUp: 1, Idle: 0 }
      : { Typing: 0, StandUp: 0, Idle: 1 }

    const w = weights.current
    for (const k of Object.keys(w)) w[k] = THREE.MathUtils.damp(w[k], target[k], 10, delta)
    Typing.setEffectiveWeight(w.Typing)
    StandUp.setEffectiveWeight(w.StandUp)
    Idle.setEffectiveWeight(w.Idle)

    // el scroll = la barra de tiempo del clip (si subes, se vuelve a sentar)
    const t = THREE.MathUtils.clamp((p - START) / (END - START), 0, 1)
    StandUp.time = t * StandUp.getClip().duration * 0.999
  })

  return <primitive object={scene} scale={1.8} />
}

// Dos poses de cámara, el scroll interpola entre ellas (ajústalas a ojo)
const POSES = {
  hero:  { pos: new THREE.Vector3(5, 9, 12),   look: new THREE.Vector3(-1, 4, 0) },
  about: { pos: new THREE.Vector3(0, 5.5, 8),  look: new THREE.Vector3(0, 4.5, 0.5) },
}

const CameraRig = ({ intensity = 1.5 }) => {
  const { camera, pointer } = useThree()
  const desired = useRef(new THREE.Vector3())
  const look = useRef(new THREE.Vector3())

  useFrame(() => {
    const e = THREE.MathUtils.smoothstep(scrollState.progress, 0, 1)

    desired.current.lerpVectors(POSES.hero.pos, POSES.about.pos, e)
    desired.current.x += pointer.x * intensity
    desired.current.y += pointer.y * intensity * 0.5
    camera.position.lerp(desired.current, 0.05)

    look.current.lerpVectors(POSES.hero.look, POSES.about.look, e)
    camera.lookAt(look.current)
  })

  return null
}

const Loader = () => {
  const progress = useProgress((s) => s.progress)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (progress >= 100) {
      const id = setTimeout(() => setHidden(true), 600)
      return () => clearTimeout(id)
    }
  }, [progress])

  if (hidden) return null

  return (
    <div
      className={`fixed inset-0 z-50 bg-[var(--color-black)] flex flex-col items-center justify-center gap-4 transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-[Genos] text-[var(--color-red)] tracking-[0.4em] uppercase">
        Cargando {Math.round(progress)}%
      </p>
      <div className="w-48 h-px bg-white/10">
        <div
          className="h-full bg-[var(--color-red)] shadow-[0_0_8px_var(--color-red)] transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

const Scene = () => {
  const [active, setActive] = useState(true)

  useEffect(() => {
    const check = () => {
    const projects = document.getElementById('projects')
    const limit = projects ? projects.offsetTop : window.innerHeight * 2
    setActive(window.scrollY < limit)
   } 
  }, [])

  return (
    <>
      <Loader />
      <Canvas
        frameloop={active ? 'always' : 'never'}
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [5, 9, 12], fov: 45 }}
        eventSource={document.getElementById('root')}
        eventPrefix="client"
        style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, -4]} intensity={5} color="#ff69b4" distance={5} decay={1} />
        <pointLight position={[-6, 5, -2]} intensity={8} distance={10} decay={1} color="#08C4D6" />
        <pointLight position={[5, 8, 3]} intensity={5} color="#D5182E" distance={10} decay={1} />
        <Room />
        <Character />
        <CameraRig />
        <EffectComposer multisampling={0}>
          <N8AO aoRadius={0.5} intensity={1.5} quality="medium" halfRes />
          <Bloom luminanceThreshold={0.6} intensity={0.8} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </>
  )
}

export default Scene