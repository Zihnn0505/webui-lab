import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

export function createJsonArrayStore(filePath, dataFileName) {
    let writeQueue = Promise.resolve();

    async function read() {
        let contents;
        try {
            contents = await fs.readFile(filePath, "utf8");
        } catch (error) {
            if (error.code !== "ENOENT") {
                throw error;
            }

            await fs.mkdir(path.dirname(filePath), { recursive: true });
            try {
                await fs.writeFile(filePath, "[]\n", { encoding: "utf8", flag: "wx" });
            } catch (createError) {
                if (createError.code !== "EEXIST") {
                    throw createError;
                }
            }
            contents = await fs.readFile(filePath, "utf8");
        }

        const records = JSON.parse(contents);
        if (!Array.isArray(records)) {
            throw new Error(`${dataFileName} must contain a JSON array.`);
        }

        return records;
    }

    async function write(records) {
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        const temporaryFile = `${filePath}.${process.pid}.${randomUUID()}.tmp`;
        await fs.writeFile(temporaryFile, `${JSON.stringify(records, null, 2)}\n`, "utf8");

        try {
            await fs.rename(temporaryFile, filePath);
        } catch (error) {
            await fs.rm(temporaryFile, { force: true });
            throw error;
        }
    }

    function update(mutator) {
        const operation = writeQueue.then(async () => {
            const records = await read();
            const result = mutator(records);
            await write(records);
            return result;
        });

        writeQueue = operation.then(() => undefined, () => undefined);
        return operation;
    }

    return { read, update };
}
