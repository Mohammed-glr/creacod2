import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import './index.css'
import { Box } from './Box'
function App() {
  const [horizontalRoller, setHorizontalRoller] = useState(0)
  const [verticalRoller, setVerticalRoller] = useState(0)
  const [RightDiagonalRoller, setRightDiagonalRoller] = useState(0)
  const [LeftDiagonalRoller, setLeftDiagonalRoller] = useState(0)
  const [autoMove, setAutoMove] = useState(true)

  useEffect(() => {
    if (!autoMove) return;

    const interval = setInterval(() => {
      setHorizontalRoller((prev) => prev + 0.5)
      setVerticalRoller((prev) => prev + 0.7)
      setRightDiagonalRoller((prev) => prev + 0.6)
      setLeftDiagonalRoller((prev) => prev + 0.8)
    }, 16)

    return () => clearInterval(interval)
  }, [autoMove])

  const handleWheel = (event) => {
    if (event.deltaX > 0) {
      setHorizontalRoller((prev) => prev + 1)
    } else if (event.deltaX < 0) {
      setHorizontalRoller((prev) => prev - 1)
    }

    if (event.deltaY > 0) {
      setVerticalRoller((prev) => prev + 1)
    } else if (event.deltaY < 0) {
      setVerticalRoller((prev) => prev - 1)
    }

    if (event.deltaY > 0 && event.deltaX > 0) {
      setRightDiagonalRoller((prev) => prev + 1)
    } else if (event.deltaY < 0 && event.deltaX < 0) {
      setRightDiagonalRoller((prev) => prev - 1)
    }

    if (event.deltaY > 0 && event.deltaX < 0) {
      setLeftDiagonalRoller((prev) => prev + 1)
    } else if (event.deltaY < 0 && event.deltaX > 0) {
      setLeftDiagonalRoller((prev) => prev - 1)
    }
  }

  const handleRandomize = () => {
    setHorizontalRoller(Math.random() * window.innerWidth)
    setVerticalRoller(Math.random() * window.innerHeight)
    setRightDiagonalRoller(Math.random() * window.innerWidth)
    setLeftDiagonalRoller(Math.random() * window.innerHeight)
  }

  const toggleAutoMove = () => {
    setAutoMove((prev) => !prev)
  }

  const spacing = 15; 
  const numBoxes = 15;
  const totalLength = spacing * numBoxes;
  
  const getDepthFromCenter = (x, y) => {
    const distanceFromCenter = Math.sqrt(x * x + y * y);
    
    const maxDistance = totalLength / 2 * Math.sqrt(2);
    return (distanceFromCenter / maxDistance) * 40 - 20;
  };
  
  const horizontalBoxes = Array.from({ length: numBoxes }, (_, i) => {
    const offset = (horizontalRoller * 0.01) % totalLength;
    const x = (i * spacing + offset) % totalLength;
    const centeredX = x - totalLength / 2;
    const z = getDepthFromCenter(centeredX, 6);
    return {
      key: `h-${i}`,
      position: [centeredX, 6, z]
    };
  });
  
  const verticalBoxes = Array.from({ length: numBoxes }, (_, i) => {
    const offset = (verticalRoller * 0.01) % totalLength;
    const y = (i * spacing + offset) % totalLength;
    const centeredY = y - totalLength / 2;
    const z = getDepthFromCenter(0, centeredY);
    return {
      key: `v-${i}`,
      position: [0, centeredY, z]
    };
  });
  
  const rightDiagonalBoxes = Array.from({ length: numBoxes }, (_, i) => {
    const offset = (RightDiagonalRoller * 0.01) % totalLength;
    const pos = (i * spacing + offset) % totalLength;
    const centeredPos = pos - totalLength / 2;
    return {
      key: `rd-${i}`,
      position: [centeredPos, centeredPos, 0]
    };
  });
  
  const leftDiagonalBoxes = Array.from({ length: numBoxes }, (_, i) => {
    const offset = (LeftDiagonalRoller * 0.01) % totalLength;
    const pos = (i * spacing + offset) % totalLength;
    const centeredPos = pos - totalLength / 2;
    return {
      key: `ld-${i}`,
      position: [centeredPos, -centeredPos, 0]
    };
  });

  return (
    <div 
      className="h-screen w-screen bg-gradient-to-b from-purple-900 via-black to-black"
      onWheel={handleWheel}
    >
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        <OrbitControls 
          enableDamping 
          dampingFactor={0.05} 
          target={[0, 0, 0]} 
          enableZoom={true}
          enableRotate={false}
          enablePan={false}
        />
        
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 10, 10]} 
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
        <pointLight position={[10, -10, -10]} intensity={0.5} color="#00ffff" />
        
        <Environment preset="sunset" />
        
        {horizontalBoxes.map(({ key, position }) => (
          <Box key={key} position={position} />
        ))}
        
        {verticalBoxes.map(({ key, position }) => (
          <Box key={key} position={position} />
        ))}
        
        {rightDiagonalBoxes.map(({ key, position }) => (
          <Box key={key} position={position} />
        ))}
        
        {leftDiagonalBoxes.map(({ key, position }) => (
          <Box key={key} position={position} />
        ))}
      </Canvas>
    </div>
  )
}

export default App
