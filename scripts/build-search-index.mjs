import { writeSearchIndex } from "../src/lib/search/index.ts";

const records = writeSearchIndex();
console.log(`Generated search index with ${records.length} published record(s).`);
