import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'

type BoxProps = {
  color: string,
  position: [number, number, number]
}

function Box({ color , position } : BoxProps) {
  const [boxColor, setBoxColor] = useState(color)
  const [pos, setBoxPosition] = useState(position)
  function setColor(arg0: string): void {
    setBoxColor(arg0)
  }
  function setPosition(arg0: [number, number, number]): void {
    setBoxPosition(arg0)
  }

  function handleParam() {
    setColor('red')
    setPosition([0, 2, 0])
  }

  return (
    <mesh onClick ={handleParam} position={pos}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={boxColor} />
    </mesh>
  )
}

function App() {
  return (
    <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} />
      <OrbitControls />
      <Box color="orange" position={[-2, 0, 0]} />
      <Box color="green" position={[0, 0, 0]} />
      <Box color="blue" position={[2, 0, 0]} />
      <Environment preset="city" />
    </Canvas>
  )
}

export default App