export interface DepartmentInfo {
  index: number;
  code: string;
  label: string;
  angle: number;
}

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    index: 0,
    code: "01 / 04",
    label: "BRANDING & CREATIVE",
    angle: 0,
  },
  {
    index: 1,
    code: "02 / 04",
    label: "WEB DEVELOPMENT",
    angle: Math.PI / 2,
  },
  {
    index: 2,
    code: "03 / 04",
    label: "AI & AUTOMATION",
    angle: Math.PI,
  },
  {
    index: 3,
    code: "04 / 04",
    label: "DIGITAL PRODUCTS",
    angle: (Math.PI * 3) / 2,
  },
];

export const studioConfig = {
  departmentCount: 4,
  departmentAngle: Math.PI / 2,

  dragSensitivity: 0.011,
  rotationEase: 0.085,
  rotationDamping: 0.92,

  snapToDepartment: true,
  snapDuration: 0.9,

  parallaxStrength: 0.065,
  maxParallaxAngle: 0.082, // ~4.7 deg

  idleRotationSpeed: 0.08,
  idleDelay: 12000,

  entranceDuration: 2.2,
  initialScale: 0.85,

  cameraPosition: [5.9, 4.7, 7.6] as [number, number, number],
  maxPixelRatio: 1.75,

  backgroundColor: "#FFF4E8",
  ivoryColor: "#FFF8EC",
  textColor: "#2B1810",
  accentColor: "#D53F2D",
  burgundyColor: "#771D14",
  sandColor: "#D8C8B5",
  woodColor: "#B59A7C",
  metalColor: "#BFC1C3",
} as const;

