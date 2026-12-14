import type { ComponentProps } from "react";
import { cn } from "~/lib/utils";

type IconProps = ComponentProps<"svg">;

function Icon({ className, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export const GithubIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </Icon>
);

export const LinkedinIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);

export const MailIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Icon>
);

export const DownloadIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
    <path d="M12 15V3" />
  </Icon>
);

/** A page with a person on it: the CV / résumé. */
export const CvIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <circle cx="12" cy="12" r="2" />
    <path d="M15.5 18a3.5 3.5 0 0 0-7 0" />
  </Icon>
);

export const MenuIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </Icon>
);

export const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Icon>
);

export const ArrowRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

/** White dot grid, as in the corners of the banner. */
export function Dots({
  className,
  cols = 6,
  rows = 3,
}: {
  className?: string;
  cols?: number;
  rows?: number;
}) {
  const gap = 24;
  const width = (cols - 1) * gap + 6;
  const height = (rows - 1) * gap + 6;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width / 1.5}
      aria-hidden="true"
      className={cn("fill-white", className)}
    >
      {Array.from({ length: cols * rows }, (_, i) => (
        <circle key={i} cx={3 + (i % cols) * gap} cy={3 + Math.floor(i / cols) * gap} r={3} />
      ))}
    </svg>
  );
}

type Point = readonly [number, number];
type Mesh = {
  viewBox: string;
  points: Point[];
  triangles: Array<readonly [number, number, number]>;
};

/** Low-poly line art like the banner's corners. Coordinates are hand-placed. */
const meshes = {
  corner: {
    viewBox: "0 0 320 240",
    points: [
      [0, 8], [70, 0], [160, 0], [230, 34], [44, 74], [118, 52], [190, 96],
      [0, 128], [78, 146], [140, 124], [24, 214], [104, 236],
    ],
    triangles: [
      [0, 1, 4], [1, 5, 4], [1, 2, 5], [2, 3, 5], [5, 3, 6], [4, 5, 9], [5, 6, 9],
      [0, 4, 7], [4, 8, 7], [4, 9, 8], [7, 8, 10], [8, 9, 11], [8, 10, 11], [9, 6, 11],
    ],
  },
  polyhedron: {
    viewBox: "0 0 360 400",
    points: [
      [200, 0], [330, 30], [360, 120], [120, 60], [250, 110], [40, 140], [170, 190],
      [300, 220], [360, 300], [90, 280], [220, 320], [0, 330], [140, 400], [300, 400], [360, 400],
    ],
    triangles: [
      [0, 1, 4], [0, 3, 4], [1, 2, 4], [3, 5, 6], [3, 4, 6], [4, 2, 7], [4, 6, 7], [2, 8, 7],
      [5, 9, 6], [6, 9, 10], [6, 7, 10], [7, 8, 10], [5, 11, 9], [11, 12, 9], [9, 12, 10],
      [10, 12, 13], [10, 13, 8], [8, 13, 14],
    ],
  },
} satisfies Record<string, Mesh>;

export function Wireframe({
  variant = "corner",
  className,
}: {
  variant?: keyof typeof meshes;
  className?: string;
}) {
  const { viewBox, points, triangles }: Mesh = meshes[variant];
  // Each triangle edge once, so shared edges are not drawn twice.
  const edges = new Map<string, readonly [Point, Point]>();
  for (const [a, b, c] of triangles) {
    for (const [i, j] of [[a, b], [b, c], [a, c]]) {
      edges.set(`${Math.min(i, j)}-${Math.max(i, j)}`, [points[i], points[j]]);
    }
  }
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      fill="none"
      className={cn("stroke-white", className)}
    >
      {[...edges].map(([key, [[x1, y1], [x2, y2]]]) => (
        <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
