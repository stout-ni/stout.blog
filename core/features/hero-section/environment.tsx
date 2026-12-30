export const Environment = () => (
  <group>
    <ambientLight intensity={0.42} />
    <directionalLight position={[5, 8, 5]} intensity={1.85} />
    <directionalLight position={[0, -6, 4]} intensity={0.85} color="#cbd5e1" />
    <directionalLight position={[-5, -2, -3]} intensity={0.55} color="#94a3b8" />
    <directionalLight position={[0, 4, -6]} intensity={0.9} color="#f59e0b" />
    <pointLight position={[0, 0, 3]} intensity={0.9} color="#ffffff" />
  </group>
);
