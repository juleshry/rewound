import { globSync, readFileSync, writeFileSync } from "node:fs"
import { buildHeaders, hashInlineScripts } from "./headers.ts"

const output_dir = "dist/client"
const pages = globSync(`${output_dir}/**/*.html`)
if (pages.length === 0) throw new Error(`No prerendered pages found in ${output_dir}`)

const hashes = pages.flatMap((page) => hashInlineScripts(readFileSync(page, "utf8")))
writeFileSync(`${output_dir}/_headers`, buildHeaders(hashes))
console.log(`Wrote ${output_dir}/_headers for ${pages.length} pages`)
