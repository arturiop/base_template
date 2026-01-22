import cors from "cors";
import { env } from "../utils/envConfig";

const corsCheck = cors({
    maxAge: 3600 * 1000,
    origin: (origin, callback) => {
        const allowedOrigins = [env.CORS_ORIGIN_UI, env.CORS_ORIGIN_UI_DEV];

        if (allowedOrigins.indexOf(origin as string) !== -1 || !origin) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"), false);
        }
    },
})

export default corsCheck;