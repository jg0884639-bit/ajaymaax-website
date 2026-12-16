import { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function Character({ pointer, scroll }) {
  const root = useRef();
  const { scene } = useGLTF('/ajay-avatar.glb');
  useFrame((state, delta) => {
    if (!root.current) return;
    const targetY = THREE.MathUtils.clamp(scroll.current * 0.7, -0.35, 0.35);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.current.x * 0.28, 4, delta);
    root.current.position.x = THREE.MathUtils.damp(root.current.position.x, pointer.current.x * 0.32, 3, delta);
    root.current.position.y = Math.sin(state.clock.elapsedTime * 1.7) * 0.045 + targetY;
    root.current.rotation.z = THREE.MathUtils.damp(root.current.rotation.z, -pointer.current.x * 0.035, 4, delta);
  });
  return <group ref={root} scale={1.65} position={[0, -1.15, 0]}><primitive object={scene} /></group>;
}

function ModelStage() {
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const [available, setAvailable] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let live = true;
    fetch('/ajay-avatar.glb', { method: 'HEAD' }).then(r => {
      if (live) { setAvailable(r.ok); setChecked(true); }
    }).catch(() => { if (live) setChecked(true); });
    const move = e => { pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1; pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1; };
    const onScroll = () => { scroll.current = Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)); };
    window.addEventListener('pointermove', move);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { live = false; window.removeEventListener('pointermove', move); window.removeEventListener('scroll', onScroll); };
  }, []);

  if (!checked) return <div className="avatar-loading">Preparing the 3D stage…</div>;
  if (!available) return (
    <div className="avatar-missing">
      <div className="avatar-orbit"><span className="orbit-core">A</span><i /><b /></div>
      <span className="avatar-kicker">AJAY · 3D CHARACTER</span>
      <p>Your selected 3D character will appear here.</p>
      <small>Rigged GLB model needed to activate walking and body animations.</small>
    </div>
  );

  return <Canvas camera={{ position: [0, 0.2, 4.7], fov: 36 }} dpr={[1, 1.7]} gl={{ alpha: true, antialias: true }}>
    <ambientLight intensity={1.5} />
    <directionalLight position={[3, 5, 4]} intensity={2.2} />
    <spotLight position={[-4, 2, 3]} intensity={2} color="#a78bfa" />
    <Suspense fallback={<Html center><span className="avatar-loading">Loading AJAY…</span></Html>}>
      <Character pointer={pointer} scroll={scroll} />
      <Environment preset="city" />
      <ContactShadows position={[0, -1.2, 0]} opacity={0.25} scale={4} blur={2.5} />
    </Suspense>
  </Canvas>;
}

export default function Avatar() {
  return <div className="avatar-stage"><ModelStage /></div>;
}