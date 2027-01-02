import { defineEnvVars } from "@sveltejs/kit/env";
import { building } from "$app/env";
import * as z from "zod";

export const variables = defineEnvVars({
    TESTVAR: {
        public: true,
        schema: z.string()
    },
    NODE_ENV: {
        public: true,
        schema: z.optional(z.any())
    },
    RAILPACK_NODE_VERSION: {
        public: true,
        schema: z.optional(z.any())
    },
    RAILWAY_PROJECT_NAME: {
        public: true,
        schema: building ? z.optional(z.any()) : z.string()
    }
})