import { gcd, isProbablePrime, randomBigIntRange } from "../utils";

export default class Factorization {
    private readonly MAX_ITERS = 50_000_000;

    public factorize(n: bigint): FactorInfo {
        let iters = 1
        if (n <= 0) n = -n
        if (!(n & 1n)) return { d1: 2n, d2: n / 2n, iters };
        if (isProbablePrime(n)) return { d1: n, d2: 1n, iters };

        const f = (x: bigint, c: bigint) => (x * x) % n + c;
        let d = 1n;
        let x = randomBigIntRange(2n, n - 1n);        
        let y = x;
        let c =  randomBigIntRange(1n, n - 1n);        
        while (d === 1n) {

            x = ((x * x) % n + c )% n
            y = ((y * y) % n + c )% n
            y = ((y * y) % n + c )% n
            d = gcd((x > y ? x - y : y - x), n);
            iters++                                  

            if (d === n || iters === this.MAX_ITERS) return { d1: 0n, d2: 0n, iters }
        }
        return { d1: d, d2: n / d, iters };
    }
}