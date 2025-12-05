import { gcd, generatePrime, modInverse, modPow } from '../utils';

export default class RSA {
    private readonly BASE_N: bigint

    constructor() {
        this.BASE_N = 256n
    }
    
    // key generator
    public async generateKeys(bits = 128): Promise<RSAKey> {
        let p = await generatePrime(bits >> 1)
        let q = await generatePrime(bits >> 1)

        let n = p * q
        let phi = (p - 1n) * (q - 1n)
        let e = 65537n        

        if (gcd(e, phi) !== 1n) {
            return this.generateKeys(bits)
        }

        let d = modInverse(e, phi)
        return { e, d, n }
    }

    // encrypts message
    public encrypt(m: bigint, e: bigint, n: bigint) {
        return modPow(m, e, n)
    }

    // decrypts message
    public decrypt(c: bigint, d: bigint, n: bigint) {
        return modPow(c, d, n)
    }


    // splits message in blocks (deefault block size 10)
    public splitMessage(str: string, blockSize = 10) {
        const chunks = []
        for (let i = 0; i < str.length; i += blockSize) {
            chunks.push(str.substring(i, i + blockSize))
        }
        return chunks
    }


    // converts string into big number
    public chunkToBigInt = (chunk: string) => {
        let n = 0n
        for (let i = 0; i < chunk.length; i++) {
            n = n * this.BASE_N + BigInt(chunk.charCodeAt(i))
        }
        return n
    }


    // converts big number into string
    public bigIntToChunk = (n: bigint) => {
        let bytes = []
        while (n > 0n) {
            bytes.unshift(Number(n % this.BASE_N))
            n /= this.BASE_N
        }
        return String.fromCharCode(...bytes)
    }
}
