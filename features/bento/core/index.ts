import { coordinatesHandler } from "./handlers/handler-coordinates";
import { emailHandler } from "./handlers/handler-email";
import { githubHandler } from "./handlers/handler-github";
import { linkHandler } from "./handlers/handler-link";
import { trackHandler } from "./handlers/handler-track";

import type { BentoHandler } from "../types";

export const registry: BentoHandler[] = [coordinatesHandler, emailHandler, githubHandler, trackHandler, linkHandler];
