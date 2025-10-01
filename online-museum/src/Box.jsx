import { useRef, useState } from 'react'; 
import { useFrame } from '@react-three/fiber';

export const Box = ({ position = [0, 0, 0] }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);
    const [clicked, setClicked] = useState(false);
    
    const randomColor = () => {
        return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    };
    
    const width = Math.random() * 5 + 1.5;   
    const height = Math.random() * 5 + 1.5;  
    const depth = Math.random() * 5 + 1.5;   
    
    const [color] = useState(randomColor());
    
    const [rotationSpeed] = useState({
        x: (Math.random() - 0.5) * 0.8,
        y: (Math.random() - 0.5) * 0.8,
        z: (Math.random() - 0.5) * 0.8
    });
    
    const [rotationPattern] = useState(Math.floor(Math.random() * 5));
    
    useFrame((state, delta) => {
        if (meshRef.current) {
            switch(rotationPattern) {
                case 0: 
                    meshRef.current.rotation.x += delta * rotationSpeed.x;
                    meshRef.current.rotation.y += delta * rotationSpeed.y;
                    meshRef.current.rotation.z += delta * rotationSpeed.z;
                    break;
                case 1:
                    meshRef.current.rotation.x += delta * rotationSpeed.x * 2;
                    meshRef.current.rotation.z += delta * rotationSpeed.z * 2;
                    break;
                case 2:
                    meshRef.current.rotation.y += delta * rotationSpeed.y * 3;
                    meshRef.current.rotation.x += delta * rotationSpeed.x * 0.2;
                    break;
                case 3:
                    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * rotationSpeed.x) * 0.5;
                    meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * rotationSpeed.z) * 0.5;
                    meshRef.current.rotation.y += delta * 0.3;
                    break;
                case 4:
                    meshRef.current.rotation.x += delta * rotationSpeed.x * 2.5;
                    meshRef.current.rotation.y += delta * rotationSpeed.y * 0.3;
                    break;
                default:
                    meshRef.current.rotation.x += delta * 0.2;
                    meshRef.current.rotation.y += delta * 0.3;
            }
            
            if (hovered) {
                meshRef.current.scale.x += (1.2 - meshRef.current.scale.x) * 0.1;
                meshRef.current.scale.y += (1.2 - meshRef.current.scale.y) * 0.1;
                meshRef.current.scale.z += (1.2 - meshRef.current.scale.z) * 0.1;
            } else {
                meshRef.current.scale.x += (1.0 - meshRef.current.scale.x) * 0.1;
                meshRef.current.scale.y += (1.0 - meshRef.current.scale.y) * 0.1;
                meshRef.current.scale.z += (1.0 - meshRef.current.scale.z) * 0.1;
            }
            
            if (clicked) {
                meshRef.current.rotation.z += delta * 2;
            }
        }
    });
    
    return (
        <mesh
            ref={meshRef}
            position={position}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={() => setClicked(!clicked)}
            castShadow
            receiveShadow
        >
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial 
                color={color} 
                roughness={0.3}
                metalness={0.5}
            />
        </mesh>
    );
};
