import crypto from 'crypto'

// randomly generated big integers
export function randomBigInt(bits: number) {
    const bytes = Math.ceil(bits / 8);
    const buf = crypto.randomBytes(bytes);
    return BigInt("0x" + buf.toString("hex"));
}

// range for random big integer (min = 1, max = n - 1)
export function randomBigIntRange(min: bigint, max: bigint) {
    const range = max - min;
    const bits = range.toString(2).length;
    while (true) {
        let r = randomBigInt(bits);
        if (r <= range) return r + min;
    }
}

// check if (big)integer is probable prime using Miller-Rabin primality test
export function isProbablePrime(n: bigint, k = 32) {
    if (n < 2n) return false;
    if (!(n & 1n)) return n === 2n;

    let d = n - 1n;
    let s = 0n;
    while ((d & 1n) === 0n) {
        d >>= 1n;
        s++;
    }

    WitnessLoop:
    for (let i = 0; i < k; i++) {
        const a = randomBigIntRange(2n, n - 2n);
        let x = modPow(a, d, n);
        if (x === 1n || x === n - 1n) continue;

        for (let r = 1n; r < s; r++) {
            x = modPow(x, 2n, n);
            if (x === n - 1n) continue WitnessLoop;
        }
        return false;
    }
    return true;
}

// prime number generator using Miller-Rabin test
export async function generatePrime(bits: number): Promise<bigint> {
    while (true) {
        let p = randomBigInt(bits);
        if (p % 2n === 0n) p++;
        if (isProbablePrime(p)) return p;
    }
}

// greatest common divisor (Euclidean Algorithm)
export function gcd(a: bigint, b: bigint) {
    while (b !== 0n) {
        let t = b
        b = a % b
        a = t
    }

    return a
}

// calculates modular multiplicative inverse x = b mod a = 1
export function modInverse(a: bigint, b: bigint) {
    let w = a, z = b, x = 0n, u = 1n;

    while (w > 0n) {
        if (w < z) {
            let tempU = x
            x = u
            u = tempU

            let tempW = z
            z = w
            w = tempW


        }
        let q = w / z;
        u -= q * x
        w -= q * z

        if (z === 1n) {
            if (x < 0n) return x + b
            return x
        }
    }
    return x < 0n ? x + b : x;


}

// power + modulus
export function modPow(base: bigint, exponent: bigint, modulus: bigint) {
    let res = 1n
    base = base % modulus
    while (exponent > 0n) {
        if (exponent & 1n) {
            res = (res * base) % modulus
        }
        base = base ** 2n % modulus
        exponent >>= 1n
    }

    return res
}