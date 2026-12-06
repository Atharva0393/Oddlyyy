export interface DepartmentInfo {
  index: number;
  modelIndex: number;
  code: string;
  label: string;
  description: string;
  angle: number;
}

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    index: 0,
    modelIndex: 1,
    code: "01 / 03",
    label: "WEB DEVELOPMENT",
    description:
      "We build fast, responsive websites, e-commerce stores, and custom web applications designed to deliver seamless experiences and drive conversions.",
    angle: -Math.PI / 2,
  },
  {
    index: 1,
    modelIndex: 0,
    code: "02 / 03",
    label: "BRANDING & CREATIVE",
    description:
      "We craft distinctive brand identities through thoughtful strategy, refined visual design, and cohesive brand systems that inspire recognition, build trust, and leave a lasting impression.",
    angle: 0,
  },
  {
    index: 2,
    modelIndex: 2,
    code: "03 / 03",
    label: "AI & AUTOMATION",
    description:
      "We develop intelligent AI solutions, automated workflows, and seamless system integrations that streamline operations, enhance productivity, and help businesses scale efficiently.",
    angle: -Math.PI,
  },
];

export const studioConfig = {
  departmentCount: 3,
  departmentAngle: Math.PI / 2,

  dragSensitivity: 0.011,
  rotationEase: 0.085,
  rotationDamping: 0.92,

  snapToDepartment: true,
  snapDuration: 0.9,

  parallaxStrength: 0.065,
  maxParallaxAngle: 0.082, // ~4.7 deg

  idleRotationSpeed: 0.08,
  idleDelay: 2000,

  entranceDuration: 2.2,
  initialScale: 0.85,

  cameraPosition: [5.9, 4.7, 7.6] as [number, number, number],
  maxPixelRatio: 1.75,

  backgroundColor: "#FFF3DF",
  ivoryColor: "#FFF3DF",
  textColor: "#480B20",
  accentColor: "#D90832",
  burgundyColor: "#480B20",
  sandColor: "#D8C8B5",
  woodColor: "#B59A7C",
  metalColor: "#BFC1C3",
} as const;

