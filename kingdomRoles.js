// Port of KingdomRoles.cs. Call GameCodeSystem.parseGameCode first to seed the RNG.
const roleDivision = {
    5: ["King", "Knight", "Assassin", "Assassin", "Renegade"],
    6: ["King", "Knight", "Bandit", "Bandit", "Assassin", "Assassin"],
    7: ["King", "Knight", "Bandit", "Bandit", "Assassin", "Assassin", "Renegade"],
    8: ["King", "Knight", "Bandit", "Bandit", "Assassin", "Assassin", "Assassin", "Renegade"],
    9: ["King", "Knight", "Knight", "Bandit", "Bandit", "Bandit", "Assassin", "Assassin", "Assassin"],
};

class KingdomRoles {
    constructor(numPlayers) {
        this.numPlayers = numPlayers;
        this.roles = [...roleDivision[numPlayers]];
        this.randomizeArray(this.roles);
    }

    randomizeArray(array) {
        for (let i = 0; i < 25; i++) {
            const indexA = GameCodeSystem.randomNext() % array.length;
            const indexB = GameCodeSystem.randomNext() % array.length;
            [array[indexA], array[indexB]] = [array[indexB], array[indexA]];
        }
    }

    // Returns the image path for the role of player `id` (1-based).
    getRoleFromId(id) {
        const role = this.roles[id - 1];
        if (role === "King") {
            return "images/roles/king/king_1.jpg";
        }

        // Exclude other numbers from same Role
        const validRoleIndexes = [1, 2, 3, 4, 5];
        this.randomizeArray(validRoleIndexes);
        const occurrence = this.roles.slice(0, id).filter(r => r === role).length;
        const name = role.toLowerCase();
        return `images/roles/${name}/${name}_${validRoleIndexes[occurrence]}.jpg`;
    }
}
