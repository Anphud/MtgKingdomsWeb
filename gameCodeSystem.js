// Port of GameCodeSystem.cs. Integer math mirrors C#'s 32-bit int overflow
// (via `| 0` and Math.imul) so a code gives the same roles in the app and on the web.
const GameCodeSystem = {
    CodeLength: 5,
    MinPlayers: 5,
    MaxPlayers: 9,
    Characters: "ABCDEFGHIJKLMNPQRSTUVWXYZ123456789",
    _seed: 123456789,

    randomNext() {
        // Linear congruential generator
        // https://stackoverflow.com/questions/3062746/special-simple-random-number-generator
        const next = (Math.imul(75, this._seed) + 74) | 0;
        this._seed = Math.abs(next) % (1 << 16);
        return this._seed;
    },

    generateSimpleHash(seed) {
        let hash = 0;
        for (let i = 0; i < seed.length; i++) {
            hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
        }
        return Math.abs(hash);
    },

    generateRandomAlphanumericSeed(length) {
        const values = crypto.getRandomValues(new Uint32Array(length));
        let result = "";
        for (const v of values) {
            result += this.Characters[v % this.Characters.length];
        }
        return result;
    },

    generateGameCode(numPlayers) {
        const code = this.generateRandomAlphanumericSeed(this.CodeLength - 2).split("");
        const old = code[2];
        code[2] = this.obfuscateNumber(numPlayers, code);
        code.push(old);
        code.push(this.getChecksum(code.join("")));
        return code.join("");
    },

    getChecksum(input) {
        let offset = 0;
        for (let i = 0; i < input.length; ++i) {
            offset += input.charCodeAt(i);
        }
        return this.Characters[offset % this.Characters.length];
    },

    verifyChecksum(input) {
        return input.length > 0 && this.getChecksum(input.slice(0, -1)) === input[input.length - 1];
    },

    // True when the code has the right length, checksum and a supported player count.
    isValidCode(code) {
        if (typeof code !== "string" || code.length !== this.CodeLength || !this.verifyChecksum(code)) {
            return false;
        }
        const numPlayers = this.deobfuscateNumber(code);
        return numPlayers >= this.MinPlayers && numPlayers <= this.MaxPlayers;
    },

    // Seeds the RNG from the code and returns the number of players.
    parseGameCode(code) {
        const numPlayers = this.deobfuscateNumber(code);
        this._seed = this.generateSimpleHash(code);
        return numPlayers;
    },

    obfuscateNumber(number, code) {
        const num = (code[0].charCodeAt(0) + code[1].charCodeAt(0)) % 8;
        return String.fromCharCode((number - 4) * 3 + "F".charCodeAt(0) + num);
    },

    deobfuscateNumber(code) {
        const num = (code.charCodeAt(0) + code.charCodeAt(1)) % 8;
        const obfuscated = code.charCodeAt(2);
        return Math.trunc((obfuscated - "F".charCodeAt(0) - num) / 3) + 4;
    },
};
