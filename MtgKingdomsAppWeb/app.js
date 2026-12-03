const app = {
    // Define your variables here
    selectedId: 0,
    playerIds: [],

    init: function () {
        // Add event listeners here
        const gameCodeInput = document.getElementById("GameCodeInput");
        const playerIdPicker = document.getElementById("PlayerIdPicker");
        const joinGameBtn = document.getElementById("JoinGameBtn");

        gameCodeInput.addEventListener("input", this.gameCodeInputHandler.bind(this));
        playerIdPicker.addEventListener("change", this.playerIdPickerHandler.bind(this));
        joinGameBtn.addEventListener("click", this.joinGameBtnHandler.bind(this));

        this.updatePlayerIdPickerOptions(playerIdPicker);
        playerIdPicker.disabled = true;
        joinGameBtn.disabled = true;
    },

    gameCodeInputHandler: function () {
        // Implement your logic here
        const gameCodeInput = document.getElementById("GameCodeInput");
        const playerIdPicker = document.getElementById("PlayerIdPicker");
        const joinGameBtn = document.getElementById("JoinGameBtn");

        const correctLength = gameCodeInput.value.length === GameCodeSystem.CodeLength;
        playerIdPicker.disabled = !(correctLength && GameCodeSystem.VerifyChecksum(gameCodeInput.value));

        if (playerIdPicker.disabled) {
            // Clear and disable the PlayerIdPicker
            this.playerIds = [];
            this.updatePlayerIdPickerOptions(playerIdPicker);
        } else {
            const numPlayers = GameCodeSystem.DeobfuscateNumber(gameCodeInput.value);
            this.playerIds = [];
            for (let i = 2; i <= numPlayers; i++) {
                this.playerIds.push(i);
            }
            this.updatePlayerIdPickerOptions(playerIdPicker);
        }
    },

    playerIdPickerHandler: function () {
        // Implement your logic here
        const playerIdPicker = document.getElementById("PlayerIdPicker");
        const joinGameBtn = document.getElementById("JoinGameBtn");

        if (playerIdPicker.value !== "") {
            this.selectedId = parseInt(playerIdPicker.value);
            joinGameBtn.disabled = this.selectedId <= 1 ? true : false;
        } else {
            joinGameBtn.disabled = true;
        }
    },

    joinGameBtnHandler: function () {
        // Implement your logic here
        const gameCodeInput = document.getElementById("GameCodeInput");
        const selectedId = this.selectedId;
        // You can perform actions here, such as navigating to a new page or handling the Join Game button click.
        // Example: window.location.href = `ActiveGamePage.html?gameCode=${gameCodeInput.value}&selectedId=${selectedId}`;
        // Replace the example with your actual logic.
        window.location.href = `active_game.html?gameCode=${gameCodeInput.value}&selectedId=${selectedId}`;
    },

    updatePlayerIdPickerOptions: function (playerIdPicker) {
        // Update the options of the PlayerIdPicker
        playerIdPicker.innerHTML = "<option value=''>Select Player Id</option>";
        for (const playerId of this.playerIds) {
            const option = document.createElement("option");
            option.value = playerId;
            option.textContent = `${playerId}`;
            playerIdPicker.appendChild(option);
        }
    },
};

// Initialize the app
app.init();
