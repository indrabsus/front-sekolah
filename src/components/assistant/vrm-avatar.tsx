"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { VRMLoaderPlugin, VRMUtils, type VRM } from "@pixiv/three-vrm";

// Placeholder character: VRoid's official "AvatarSample_C" sample avatar
// (free to use/redistribute, no attribution required per VRoid's usage terms).
// Swap this file for the school's own "Dayang Sumbi" VRM model whenever it's ready
// (this sample has no hijab -- a proper model needs to be authored/sourced separately).
const VRM_URL = "/vrm/assistant.vrm";

function useVrm(onProgress?: (pct: number) => void, onError?: () => void) {
  const [vrm, setVrm] = useState<VRM | null>(null);

  useEffect(() => {
    let disposed = false;
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    loader.load(
      VRM_URL,
      (gltf) => {
        if (disposed) return;
        const loadedVrm = gltf.userData.vrm as VRM;
        VRMUtils.removeUnnecessaryVertices(gltf.scene);
        VRMUtils.removeUnnecessaryJoints(gltf.scene);
        VRMUtils.rotateVRM0(loadedVrm);
        loadedVrm.scene.traverse((obj) => {
          obj.frustumCulled = false;
        });
        loadedVrm.expressionManager?.setValue("relaxed", 0.15);
        setVrm(loadedVrm);
      },
      (xhr) => {
        if (xhr.total) onProgress?.(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
      },
      () => {
        if (!disposed) onError?.();
      },
    );

    return () => {
      disposed = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return vrm;
}

// Frames a half-body (waist-up) shot. Camera sits on the +Z side: after
// VRMUtils.rotateVRM0 this VRM0 sample model's face ends up pointing +Z,
// confirmed empirically (see PR discussion) rather than by spec assumption.
function CameraRig({ vrm }: { vrm: VRM }) {
  const { camera } = useThree();
  const framed = useRef(false);

  useFrame(() => {
    if (framed.current) return;
    const box = new THREE.Box3().setFromObject(vrm.scene);
    if (!isFinite(box.max.y)) return;
    const height = box.max.y - box.min.y;
    const centerX = (box.max.x + box.min.x) / 2;
    const midY = box.min.y + height * 0.82;

    camera.position.set(centerX, midY, height * 1.2);
    camera.lookAt(centerX, midY - height * 0.01, 0);
    framed.current = true;
  });

  return null;
}

const SWAY_BONES = [
  "hips",
  "chest",
  "upperChest",
  "leftUpperArm",
  "rightUpperArm",
  "leftLowerArm",
  "rightLowerArm",
] as const;

// VRM0 samples tend to load in a raw T-pose (arms straight out). These bring
// the arms down into a relaxed standing pose; sign/magnitude tuned by eye
// against the current /public/vrm/assistant.vrm. If that file is swapped for
// a different model, re-check the pose -- the correction's sign is specific
// to how each source model's rest pose was authored, and a different model
// may need the opposite sign or a different magnitude.
const ARM_DOWN_ANGLE = 1.48;
const ELBOW_BEND_ANGLE = 0.12;

function VrmModel({
  talking,
  onLoadProgress,
  onError,
  onLoaded,
}: {
  talking: boolean;
  onLoadProgress?: (pct: number) => void;
  onError?: () => void;
  onLoaded?: () => void;
}) {
  const vrm = useVrm(onLoadProgress, onError);
  const notifiedRef = useRef(false);
  const baseBoneRotations = useRef<Partial<Record<(typeof SWAY_BONES)[number], THREE.Euler>>>({});

  useEffect(() => {
    if (vrm && !notifiedRef.current) {
      notifiedRef.current = true;
      for (const name of SWAY_BONES) {
        const bone = vrm.humanoid.getNormalizedBoneNode(name);
        if (bone) baseBoneRotations.current[name] = bone.rotation.clone();
      }
      onLoaded?.();
    }
  }, [vrm, onLoaded]);

  const blink = useRef({ next: 3, t: 0, active: false });

  useFrame((_, delta) => {
    if (!vrm) return;
    const clock = performance.now() / 1000;
    const base = baseBoneRotations.current;

    const hips = vrm.humanoid.getNormalizedBoneNode("hips");
    if (hips && base.hips) {
      hips.rotation.set(
        base.hips.x,
        base.hips.y + Math.sin(clock * 0.33) * 0.025,
        base.hips.z + Math.sin(clock * 0.41 + 1) * 0.02,
      );
    }
    const chest = vrm.humanoid.getNormalizedBoneNode("chest");
    if (chest && base.chest) {
      chest.rotation.set(
        base.chest.x + Math.sin(clock * 0.78) * 0.025,
        base.chest.y,
        base.chest.z + Math.sin(clock * 0.33 + 1) * 0.012,
      );
    }
    const upperChest = vrm.humanoid.getNormalizedBoneNode("upperChest");
    if (upperChest && base.upperChest) {
      upperChest.rotation.set(
        base.upperChest.x + Math.sin(clock * 0.78 + 0.5) * 0.012,
        base.upperChest.y,
        base.upperChest.z,
      );
    }

    const head = vrm.humanoid.getNormalizedBoneNode("head");
    if (head) {
      head.rotation.y = Math.sin(clock * 0.46) * 0.08 + Math.sin(clock * 0.19) * 0.03;
      head.rotation.x = Math.sin(clock * 0.61) * 0.045;
      head.rotation.z = Math.sin(clock * 0.28 + 1) * 0.02;
    }
    const spine = vrm.humanoid.getNormalizedBoneNode("spine");
    if (spine) {
      spine.rotation.z = Math.sin(clock * 0.37) * 0.025;
      spine.rotation.y = Math.sin(clock * 0.24 + 2) * 0.015;
    }

    const leftUpperArm = vrm.humanoid.getNormalizedBoneNode("leftUpperArm");
    if (leftUpperArm && base.leftUpperArm) {
      leftUpperArm.rotation.set(
        base.leftUpperArm.x + Math.sin(clock * 0.52) * 0.02,
        base.leftUpperArm.y,
        base.leftUpperArm.z - ARM_DOWN_ANGLE + Math.sin(clock * 0.65) * 0.06,
      );
    }
    const rightUpperArm = vrm.humanoid.getNormalizedBoneNode("rightUpperArm");
    if (rightUpperArm && base.rightUpperArm) {
      rightUpperArm.rotation.set(
        base.rightUpperArm.x + Math.sin(clock * 0.52 + 0.8) * 0.02,
        base.rightUpperArm.y,
        base.rightUpperArm.z + ARM_DOWN_ANGLE + Math.sin(clock * 0.65 + Math.PI) * 0.06,
      );
    }
    const leftLowerArm = vrm.humanoid.getNormalizedBoneNode("leftLowerArm");
    if (leftLowerArm && base.leftLowerArm) {
      leftLowerArm.rotation.set(
        base.leftLowerArm.x,
        base.leftLowerArm.y,
        base.leftLowerArm.z + ELBOW_BEND_ANGLE + Math.sin(clock * 0.65 + 0.4) * 0.06,
      );
    }
    const rightLowerArm = vrm.humanoid.getNormalizedBoneNode("rightLowerArm");
    if (rightLowerArm && base.rightLowerArm) {
      rightLowerArm.rotation.set(
        base.rightLowerArm.x,
        base.rightLowerArm.y,
        base.rightLowerArm.z - ELBOW_BEND_ANGLE + Math.sin(clock * 0.65 + Math.PI + 0.4) * 0.06,
      );
    }

    const b = blink.current;
    b.next -= delta;
    if (b.next <= 0 && !b.active) {
      b.active = true;
      b.t = 0;
    }
    let blinkValue = 0;
    if (b.active) {
      b.t += delta;
      const dur = 0.16;
      const p = b.t / dur;
      blinkValue = p < 0.5 ? p * 2 : Math.max(0, 2 - p * 2);
      if (p >= 1) {
        b.active = false;
        b.next = 2.5 + Math.random() * 3.5;
      }
    }
    vrm.expressionManager?.setValue("blink", blinkValue);

    if (talking) {
      const mouth = (Math.sin(clock * 13) + 1) / 2;
      vrm.expressionManager?.setValue("aa", 0.15 + mouth * 0.55);
      vrm.expressionManager?.setValue("happy", 0.2);
    } else {
      vrm.expressionManager?.setValue("aa", 0);
      vrm.expressionManager?.setValue("happy", 0);
    }

    vrm.update(delta);
  });

  if (!vrm) return null;
  return (
    <>
      <primitive object={vrm.scene} />
      <CameraRig vrm={vrm} />
    </>
  );
}

export function VrmAvatar({
  talking = false,
  className = "",
  onLoadProgress,
  onError,
  onLoaded,
}: {
  talking?: boolean;
  className?: string;
  onLoadProgress?: (pct: number) => void;
  onError?: () => void;
  onLoaded?: () => void;
}) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
        camera={{ fov: 22, near: 0.1, far: 20 }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[0.6, 1.6, 1.2]} intensity={0.9} />
        <directionalLight position={[-1, 0.4, -0.6]} intensity={0.25} />
        <Suspense fallback={null}>
          <VrmModel talking={talking} onLoadProgress={onLoadProgress} onError={onError} onLoaded={onLoaded} />
        </Suspense>
      </Canvas>
    </div>
  );
}
