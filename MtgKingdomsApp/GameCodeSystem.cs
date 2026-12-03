using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MtgKingdomsApp
{
    internal class GameCodeSystem
    {
        public static int CodeLength = 5;
        const string Characters = "ABCDEFGHIJKLMNPQRSTUVWXYZ123456789";

        public static int _seed = 123456789;
        public static int Seed { private get { return _seed; } set { _seed = value; } }
        public static int RandomNext()
        {
            // Linear congruential generator
            // https://stackoverflow.com/questions/3062746/special-simple-random-number-generator
            _seed = Math.Abs(75 * _seed + 74) % (1 << 16);
            return _seed;
        }
        public static int GenerateSimpleHash(string seed)
        {
            int hash = 0;
            foreach (char c in seed)
            {
                hash = (hash << 5) - hash + c;
            }
            return Math.Abs(hash);
        }

        private static string GenerateRandomAlphanumericSeed(int length)
        {
            StringBuilder result = new StringBuilder(length);
            Random random = new Random();

            for (int i = 0; i < length; i++)
            {
                result.Append(Characters[random.Next(Characters.Length)]);
            }

            return result.ToString();
        }

        public static string GenerateGameCode(int numPlayers)
        { 
            char[] code = GenerateRandomAlphanumericSeed(CodeLength - 2).ToCharArray();
            char old = code[2];
            code[2] = ObfuscateNumber(numPlayers, code);
            var output = code.Append(old).ToArray();
            output = output.Append(GetChecksum(new string(output))).ToArray();
            return new string(output);
        }

        public static char GetChecksum(string input)
        {
            int offset = 0;
            for (int i = 0; i < input.Length; ++i)
            {
                offset += input[i];
            }
            return Characters[offset % Characters.Length];
        }

        public static bool VerifyChecksum(string input)
        {
            int offset = 0;
            for (int i = 0; i < input.Length - 1; ++i)
            {
                offset += input[i];
            }

            return Characters[offset % Characters.Length] == input.Last();
        }

        public static void ParseGameCode(string code, out int numPlayers)
        { 
            numPlayers = DeobfuscateNumber(code);
            _seed = GenerateSimpleHash(code);
        }

        static char ObfuscateNumber(int number, char[] code)
        {
            int num = (code[0] + code[1]) % 8;
            char obfuscated = (char)((number - 4) * 3 + 'F' + num);
            return obfuscated;
        }

        public static int DeobfuscateNumber(string code)
        {
            int num = (code[0] + code[1]) % 8;
            int obfuscated = (int)(code[2]);
            return ((obfuscated - 'F' - num) / 3) + 4;
        }
    }
}
