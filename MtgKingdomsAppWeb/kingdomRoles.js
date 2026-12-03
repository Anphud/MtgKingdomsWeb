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
            const temp = array[indexA];
            array[indexA] = array[indexB];
            array[indexB] = temp;
        }
    }

    getRoleFromId(id) {
        const role = this.roles[id - 1];
        if (role === 'King') {
            return 'images/roles/king/king_1.png';
        }

        // Exclude other numbers from the same Role
        const validRoleIndexes = [1, 2, 3, 4, 5];
        this.randomizeArray(validRoleIndexes);
        const occurrence = this.roles.slice(0, id).filter(targetRole => targetRole === role).length;
        return `images/roles/${role.toLowerCase()}/${role.toLowerCase()}_${validRoleIndexes[occurrence]}.png`;
    }
}

// Define roleDivision as an object (JavaScript doesn't have native enums)
const roleDivision = {
    5: ['King', 'Knight', 'Assassin', 'Assassin', 'Renegade'],
    6: ['King', 'Knight', 'Bandit', 'Bandit', 'Assassin', 'Assassin'],
    7: ['King', 'Knight', 'Bandit', 'Bandit', 'Assassin', 'Assassin', 'Renegade'],
    8: ['King', 'Knight', 'Bandit', 'Bandit', 'Assassin', 'Assassin', 'Assassin', 'Renegade'],
    9: ['King', 'Knight', 'Knight', 'Bandit', 'Bandit', 'Bandit', 'Assassin', 'Assassin', 'Assassin'],
};
