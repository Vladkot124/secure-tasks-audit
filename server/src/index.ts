import mongoose from "mongoose";
import { env } from "./utils/env";
import { app } from "./app";

async function main() {
    await mongoose.connect(env.MONGO_URL);
    app.listen(env.PORT, () => {
        console.log(`http://localhost:${env.PORT}`);
    });
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
