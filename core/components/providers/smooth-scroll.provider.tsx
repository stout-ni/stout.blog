"use client";

import { ReactLenis } from "lenis/react";

export const SmoothScrollProvider = ({ children }: React.PropsWithChildren) => <ReactLenis root>{children}</ReactLenis>;
