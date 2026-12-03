class GameCodeSystem {
    static CodeLength = 5;
    static Characters = "ABCDEFGHIJKLMNPQRSTUVWXYZ123456789";
    static _seed = 123456789;

    static set Seed(value) {
        this._seed = value;
    }

    static randomNext() {
        // Linear congruential generator
        // https://stackoverflow.com/questions/3062746/special-simple-random-number-generator
        let val = Math.abs(75 * this._seed + 74);
        this._seed = val % (1 << 16);
        return this._seed;
    }

    static generateSimpleHash(seed) {
        let hash = 0;
        for (const c of seed) {
            hash = (hash << 5) - hash + c.charCodeAt(0);
        }
        return Math.abs(hash);
    }

    static GenerateRandomAlphanumericSeed(length) {
        let result = "";
        for (let i = 0; i < length; i++) {
            result += this.Characters.charAt(Math.floor(Math.random() * this.Characters.length));
        }
        return result;
    }

    static GenerateGameCode(numPlayers) {
        let code = this.GenerateRandomAlphanumericSeed(this.CodeLength - 2).split("");
        let old = code[2];
        code[2] = this.ObfuscateNumber(numPlayers, code);
        let output = code.concat(old);
        output.push(this.GetChecksum(output.join("")));
        return output.join("");
    }

    static GetChecksum(input) {
        let offset = 0;
        for (let i = 0; i < input.length; ++i) {
            offset += input.charCodeAt(i);
        }
        return this.Characters.charAt(offset % this.Characters.length);
    }

    static VerifyChecksum(input) {
        let offset = 0;
        for (let i = 0; i < input.length - 1; ++i) {
            offset += input.charCodeAt(i);
        }
        return this.Characters.charAt(offset % this.Characters.length) === input.charAt(input.length - 1);
    }

    static ParseGameCode(code) {
        const numPlayers = this.DeobfuscateNumber(code);
        this._seed = this.generateSimpleHash(code);
        return numPlayers;
    }

    static ObfuscateNumber(number, code) {
        const num = (code[0].charCodeAt(0) + code[1].charCodeAt(0)) % 8;
        const obfuscated = String.fromCharCode((number - 4) * 3 + 'F'.charCodeAt(0) + num);
        return obfuscated;
    }

    static DeobfuscateNumber(code) {
        const num = (code[0].charCodeAt(0) + code[1].charCodeAt(0)) % 8;
        const obfuscated = code.charCodeAt(2);
        return ((obfuscated - 'F'.charCodeAt(0) - num) / 3) + 4;
    }
}
