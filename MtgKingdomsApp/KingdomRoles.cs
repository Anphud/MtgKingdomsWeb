using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace MtgKingdomsApp
{
    internal class KingdomRoles
    {
        enum Role
        { 
            King, Knight, Bandit, Renegade, Assassin
        }

        private int _numPlayers;
        private Role[] _roles;

        private static readonly Dictionary<int, Role[]> roleDivision = new Dictionary<int, Role[]>() 
        {
            { 5, new Role[]{ Role.King, Role.Knight, Role.Assassin, Role.Assassin, Role.Renegade } },
            { 6, new Role[]{ Role.King, Role.Knight, Role.Bandit, Role.Bandit, Role.Assassin, Role.Assassin } },
            { 7, new Role[]{ Role.King, Role.Knight, Role.Bandit, Role.Bandit, Role.Assassin, Role.Assassin, Role.Renegade } },
            { 8, new Role[]{ Role.King, Role.Knight, Role.Bandit, Role.Bandit, Role.Assassin, Role.Assassin, Role.Assassin, Role.Renegade } },
            { 9, new Role[]{ Role.King, Role.Knight, Role.Knight, Role.Bandit, Role.Bandit, Role.Bandit, Role.Assassin, Role.Assassin, Role.Assassin } },
        };

        public KingdomRoles(int numPlayers)
        { 
            _numPlayers = numPlayers;
            _roles = roleDivision[numPlayers].ToArray();

            RandomizeArray(ref _roles);
        }

        private void RandomizeArray<T>(ref T[] array)
        {
            for (int i = 0; i < 25; i++)
            {
                int indexA = GameCodeSystem.RandomNext() % array.Length;
                int indexB = GameCodeSystem.RandomNext() % array.Length;
                T temp = array[indexA];
                array[indexA] = array[indexB];
                array[indexB] = temp;
            }
        }

        public string GetRoleFromId(int id)
        {
            Role role = _roles[id - 1];
            if (role == Role.King) { return "king_1.png"; }

            // Exclude other numbers from same Role
            int[] validRoleIndexes = { 1, 2, 3, 4, 5 };
            RandomizeArray(ref validRoleIndexes);
            int occurrence = _roles.Take(id).Count(targetRole => targetRole == role);
            return string.Format("{0}_{1}.png", role.ToString().ToLowerInvariant(), validRoleIndexes[occurrence]);
        }
    }
}
