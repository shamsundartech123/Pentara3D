import { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { damp } from 'three/src/math/MathUtils.js';

function Sculpture({ motion, onReady }) {
  const object = useRef();
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    function handleLoss(event) {
      event.preventDefault();
      onReady(false);
    }
    const frame = requestAnimationFrame(() => onReady(true));
    canvas.addEventListener('webglcontextlost', handleLoss);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('webglcontextlost', handleLoss);
    };
  }, [gl, onReady]);

  useFrame(({ clock, pointer }, delta) => {
    if (!motion) return;
    object.current.rotation.x = damp(object.current.rotation.x, 0.24 - pointer.y * 0.35, 3, delta);
    object.current.rotation.y = damp(object.current.rotation.y, -0.45 + pointer.x * 0.65 + Math.sin(clock.elapsedTime * 0.55) * 0.2, 3, delta);
    object.current.position.y = Math.sin(clock.elapsedTime * 1.15) * 0.1;
  });

  return <>
    <Environment resolution={64}>
      <Lightformer intensity={3.2} position={[0, 4, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[6, 3, 1]} />
      <Lightformer intensity={2.6} color="#dbff78" position={[-3, 0, 2]} rotation={[0, -Math.PI / 3, 0]} scale={[1, 6, 1]} />
      <Lightformer intensity={3} color="#87a0ff" position={[3, -2, -2]} rotation={[0, Math.PI * 0.8, 0]} scale={[2, 5, 1]} />
      <Lightformer intensity={1.2} position={[0, -4, 1]} rotation={[-Math.PI / 2, 0, 0]} scale={[3, 4, 1]} />
    </Environment>
    <directionalLight position={[3, 5, 4]} intensity={1.5} />
    <group ref={object} rotation={[0.24, -0.45, -0.27]}>
      <mesh>
        <torusKnotGeometry args={[1.38, 0.37, 128, 20, 2, 3]} />
        <meshPhysicalMaterial color="#9bbd32" roughness={0.24} metalness={0.77} clearcoat={0.6} envMapIntensity={1.2} />
      </mesh>
    </group>
  </>;
}

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure(false);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function HeroScene({ onReady }) {
  const [enabled, setEnabled] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotion(!preference.matches);
    update();
    preference.addEventListener('change', update);
    const activationTimer = window.setTimeout(() => {
      setEnabled(supportsWebGL());
    }, 1200);
    return () => {
      window.clearTimeout(activationTimer);
      preference.removeEventListener('change', update);
    };
  }, []);

  return enabled ? <div className="scene-canvas ready" aria-hidden="true">
    <SceneBoundary onFailure={onReady}>
      <Canvas camera={{ position: [0, 0, 7.8], fov: 40 }} dpr={[1, 1.15]} frameloop={motion ? 'always' : 'demand'} gl={{ alpha: true, antialias: false }}>
        <Sculpture motion={motion} onReady={onReady} />
      </Canvas>
    </SceneBoundary>
  </div> : null;
}
