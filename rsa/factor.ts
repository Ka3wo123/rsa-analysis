import Factorization from "./algorithms/Factorization";
import fs from 'fs';
import { performance } from 'perf_hooks';
import RSA from "./algorithms/RSA";

(async () => {
    const rsa: RSA = new RSA()
    const factor: Factorization = new Factorization()
    const csvRows: string[] = ['bits,time_ms,d1,d2,iters,n']
    const key_sizes = [32, 40, 48, 56, 72, 80, 88, 96, 128];


    for (const bits of key_sizes) {
        console.log(`\Executing factorization for ${bits} bits...`);
        const { n } = await rsa.generateKeys(bits)
        const t0 = performance.now()
        const { d1, d2, iters } = factor.factorize(n)
        const t1 = performance.now()
        const timeMs = (t1 - t0).toFixed(2);

        csvRows.push(`${bits},${timeMs},${d1},${d2},${iters},${n}`)
    }

    fs.writeFileSync("factorization_results.csv", csvRows.join("\n"));
    console.log('Results saved to factorization_results.csv\nUse them in R.')
})();