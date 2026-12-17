import nextVitals from "eslint-config-next/core-web-vitals";
import base from "./base.js";

/** Para apps/web: reglas base + reglas de Next.js y Core Web Vitals. */
export default [...base, ...nextVitals];
