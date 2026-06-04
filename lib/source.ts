import { docs } from "collections/server";
import { loader } from "fumadocs-core/source";

import { openapi } from "@/lib/openapi";

export const source = loader(
    {
        docs: docs.toFumadocsSource(),
        openapi: await openapi.staticSource({
            groupBy: "tag"
        })
    },
    {
        baseUrl: "/docs",
        plugins: [openapi.loaderPlugin()]
    }
);
