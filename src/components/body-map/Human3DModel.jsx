import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Stylized anatomical 3D geometry definitions for body regions
export default function Human3DModel({
  selectedRegions = [],
  hoveredRegion,
  onHoverRegion,
  onSelectRegion
}) {
  const groupRef = useRef();

  // Subtle breathing idle animation
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.03 - 0.2;
    }
  });

  const getRegionMaterial = (regionId) => {
    const isSelected = selectedRegions.includes(regionId);
    const isHovered = hoveredRegion === regionId;

    let color = '#3478C8'; // Base Medical Blue
    let emissive = '#0E2952';
    let roughness = 0.35;
    let metalness = 0.2;
    let opacity = 0.92;

    if (isSelected) {
      color = '#159C9A'; // Active Teal
      emissive = '#159C9A';
      emissive = '#10B981';
      roughness = 0.15;
      metalness = 0.4;
      opacity = 0.98;
    } else if (isHovered) {
      color = '#38BDF8'; // Bright Sky Blue
      emissive = '#1E4E94';
      roughness = 0.2;
      opacity = 0.96;
    }

    return (
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={isSelected ? 0.75 : isHovered ? 0.45 : 0.12}
        roughness={roughness}
        metalness={metalness}
        transparent={true}
        opacity={opacity}
      />
    );
  };

  const createPointerHandlers = (regionId) => ({
    onPointerOver: (e) => {
      e.stopPropagation();
      onHoverRegion(regionId);
    },
    onPointerOut: (e) => {
      e.stopPropagation();
      onHoverRegion(null);
    },
    onClick: (e) => {
      e.stopPropagation();
      onSelectRegion(regionId);
    }
  });

  return (
    <group ref={groupRef} scale={[1.1, 1.1, 1.1]}>
      {/* HEAD */}
      <mesh
        position={[0, 2.35, 0]}
        {...createPointerHandlers('head')}
      >
        <sphereGeometry args={[0.34, 32, 32]} />
        {getRegionMaterial('head')}
      </mesh>

      {/* FACE */}
      <mesh
        position={[0, 2.32, 0.22]}
        {...createPointerHandlers('face')}
      >
        <boxGeometry args={[0.26, 0.24, 0.12]} />
        {getRegionMaterial('face')}
      </mesh>

      {/* NECK */}
      <mesh
        position={[0, 1.9, 0]}
        {...createPointerHandlers('neck')}
      >
        <cylinderGeometry args={[0.15, 0.18, 0.25, 24]} />
        {getRegionMaterial('neck')}
      </mesh>

      {/* SHOULDERS (Left & Right) */}
      <group {...createPointerHandlers('shoulders')}>
        <mesh position={[-0.68, 1.68, 0]}>
          <sphereGeometry args={[0.18, 24, 24]} />
          {getRegionMaterial('shoulders')}
        </mesh>
        <mesh position={[0.68, 1.68, 0]}>
          <sphereGeometry args={[0.18, 24, 24]} />
          {getRegionMaterial('shoulders')}
        </mesh>
      </group>

      {/* CHEST / THORACIC */}
      <mesh
        position={[0, 1.5, 0.03]}
        {...createPointerHandlers('chest')}
      >
        <boxGeometry args={[0.82, 0.52, 0.38]} />
        {getRegionMaterial('chest')}
      </mesh>

      {/* UPPER BACK */}
      <mesh
        position={[0, 1.5, -0.16]}
        {...createPointerHandlers('upper_back')}
      >
        <boxGeometry args={[0.78, 0.5, 0.1]} />
        {getRegionMaterial('upper_back')}
      </mesh>

      {/* ABDOMEN */}
      <mesh
        position={[0, 0.95, 0.02]}
        {...createPointerHandlers('abdomen')}
      >
        <boxGeometry args={[0.68, 0.54, 0.34]} />
        {getRegionMaterial('abdomen')}
      </mesh>

      {/* LOWER BACK */}
      <mesh
        position={[0, 0.95, -0.15]}
        {...createPointerHandlers('lower_back')}
      >
        <boxGeometry args={[0.66, 0.52, 0.08]} />
        {getRegionMaterial('lower_back')}
      </mesh>

      {/* PELVIS / HIPS */}
      <mesh
        position={[0, 0.46, 0]}
        {...createPointerHandlers('pelvis')}
      >
        <cylinderGeometry args={[0.42, 0.36, 0.42, 24]} />
        {getRegionMaterial('pelvis')}
      </mesh>

      <group {...createPointerHandlers('hips')}>
        <mesh position={[-0.44, 0.45, 0]}>
          <sphereGeometry args={[0.17, 20, 20]} />
          {getRegionMaterial('hips')}
        </mesh>
        <mesh position={[0.44, 0.45, 0]}>
          <sphereGeometry args={[0.17, 20, 20]} />
          {getRegionMaterial('hips')}
        </mesh>
      </group>

      {/* UPPER ARMS (Biceps / Triceps) */}
      <group {...createPointerHandlers('upper_arms')}>
        <mesh position={[-0.8, 1.15, 0]}>
          <cylinderGeometry args={[0.12, 0.11, 0.6, 20]} />
          {getRegionMaterial('upper_arms')}
        </mesh>
        <mesh position={[0.8, 1.15, 0]}>
          <cylinderGeometry args={[0.12, 0.11, 0.6, 20]} />
          {getRegionMaterial('upper_arms')}
        </mesh>
      </group>

      {/* ELBOWS */}
      <group {...createPointerHandlers('elbows')}>
        <mesh position={[-0.82, 0.76, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          {getRegionMaterial('elbows')}
        </mesh>
        <mesh position={[0.82, 0.76, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          {getRegionMaterial('elbows')}
        </mesh>
      </group>

      {/* FOREARMS */}
      <group {...createPointerHandlers('forearms')}>
        <mesh position={[-0.84, 0.38, 0]}>
          <cylinderGeometry args={[0.1, 0.085, 0.55, 20]} />
          {getRegionMaterial('forearms')}
        </mesh>
        <mesh position={[0.84, 0.38, 0]}>
          <cylinderGeometry args={[0.1, 0.085, 0.55, 20]} />
          {getRegionMaterial('forearms')}
        </mesh>
      </group>

      {/* HANDS */}
      <group {...createPointerHandlers('hands')}>
        <mesh position={[-0.86, -0.04, 0]}>
          <boxGeometry args={[0.14, 0.22, 0.06]} />
          {getRegionMaterial('hands')}
        </mesh>
        <mesh position={[0.86, -0.04, 0]}>
          <boxGeometry args={[0.14, 0.22, 0.06]} />
          {getRegionMaterial('hands')}
        </mesh>
      </group>

      {/* THIGHS */}
      <group {...createPointerHandlers('thighs')}>
        <mesh position={[-0.26, -0.22, 0]}>
          <cylinderGeometry args={[0.18, 0.14, 0.88, 24]} />
          {getRegionMaterial('thighs')}
        </mesh>
        <mesh position={[0.26, -0.22, 0]}>
          <cylinderGeometry args={[0.18, 0.14, 0.88, 24]} />
          {getRegionMaterial('thighs')}
        </mesh>
      </group>

      {/* KNEES */}
      <group {...createPointerHandlers('knees')}>
        <mesh position={[-0.26, -0.76, 0.04]}>
          <sphereGeometry args={[0.13, 18, 18]} />
          {getRegionMaterial('knees')}
        </mesh>
        <mesh position={[0.26, -0.76, 0.04]}>
          <sphereGeometry args={[0.13, 18, 18]} />
          {getRegionMaterial('knees')}
        </mesh>
      </group>

      {/* LOWER LEGS (Calves / Shins) */}
      <group {...createPointerHandlers('lower_legs')}>
        <mesh position={[-0.26, -1.26, 0]}>
          <cylinderGeometry args={[0.13, 0.1, 0.82, 24]} />
          {getRegionMaterial('lower_legs')}
        </mesh>
        <mesh position={[0.26, -1.26, 0]}>
          <cylinderGeometry args={[0.13, 0.1, 0.82, 24]} />
          {getRegionMaterial('lower_legs')}
        </mesh>
      </group>

      {/* FEET */}
      <group {...createPointerHandlers('feet')}>
        <mesh position={[-0.26, -1.74, 0.1]}>
          <boxGeometry args={[0.18, 0.12, 0.38]} />
          {getRegionMaterial('feet')}
        </mesh>
        <mesh position={[0.26, -1.74, 0.1]}>
          <boxGeometry args={[0.18, 0.12, 0.38]} />
          {getRegionMaterial('feet')}
        </mesh>
      </group>

      {/* Ambient Floor grid reflection platform */}
      <mesh position={[0, -1.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 32]} />
        <meshStandardMaterial color="#1E4E94" transparent opacity={0.12} roughness={0.8} />
      </mesh>
    </group>
  );
}
