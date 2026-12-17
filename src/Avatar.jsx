import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import './avatar-3d.css';

function AJAYModel() {
  const { scene, animations } = useGLTF('/ajaymaax-website/ajay-avatar.glb');
  const { actions } = useAnimations(animations, scene);
  useEffect(() => {
    const walk = actions.Walk || actions.Idle || Object.values(actions)[0];
    walk?.reset().fadeIn(0.3).play();
    return () => Object.values(actions).forEach(action => action?.fadeOut(0.15));
  }, [actions]);
  return <primitive object={scene} position={[0, -1.25, 0]} scale={1.05} />;
}
function Loading() {
  return <mesh position={[0, 0.8, 0]}><capsuleGeometry args={[.35, 1, 8, 16]} /><meshStandardMaterial color="#7853e8" /></mesh>;
}
export default function Avatar() {
 return <div className="avatar-stage avatar-stage-3d"><Canvas camera={{position:[0,1.45,5.5],fov:34}} dpr={[1,1.6]}><ambientLight intensity={1.5}/><directionalLight position={[3,5,4]} intensity={2.2}/><directionalLight position={[-3,2,-2]} intensity={1} color="#a88cff"/><Suspense fallback={<Loading/>}><AJAYModel/></Suspense></Canvas></div>;
}
useGLTF.preload('/ajaymaax-website/ajay-avatar.glb');
