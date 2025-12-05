import fs from 'fs'
import RSA from './algorithms/RSA'
import { Command } from 'commander'

const program = new Command();

program
    .name('rsa-cli')
    .description('Run RSA encrypt/decrypt test')
    .option('-t, --bits <number>', 'key size in bits', '128');

program.parse(process.argv);
const options = program.opts();
const bits = Number(options.bits);

(async () => {
    const rsa: RSA = new RSA()
    const originalMessage = fs.readFileSync('message.txt', 'utf8')
    console.log(originalMessage)
    const blocks = rsa.splitMessage(originalMessage, 10)
    const nums = blocks.map(rsa.chunkToBigInt)
    console.log('Chunks: ', nums)

    const { e, d, n } = await rsa.generateKeys(bits)

    console.log(`Public key e, n: (${e}, ${n})`)
    console.log(`Private key d, n: (${d}, ${n})`)

    const cipher = nums.map(m => rsa.encrypt(m, e, n))
    console.log('Encrypted chunks: ', cipher)
    const decrypted = cipher.map(c => rsa.decrypt(c, d, n))
    console.log('Decrypted chunks: ', decrypted)
    const recoveredMessage = decrypted.map(rsa.bigIntToChunk).join("")
    console.log('Recovered message: ', recoveredMessage)
    console.log('Message recovered equals original message? ', originalMessage === recoveredMessage)


})()
