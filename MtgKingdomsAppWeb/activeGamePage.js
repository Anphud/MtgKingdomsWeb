// JavaScript object to handle functionality on the Active Game Page
const activeGamePage = {
    gameCode: "",
    roleImageSrc: "",
    isImageEnlarged: false,
    isRoleRevealed: false,
    canDoAnimation: true,

    init: function () {
        // Retrieve query parameters from the URL
        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);

        // Get gameCode and selectedId from query parameters
        this.gameCode = urlParams.get("gameCode") || "";
        this.selectedId = parseInt(urlParams.get("selectedId")) || 0;

        // Set initial text values
        const gameCodeLabel = document.getElementById("GameCodeLabel");
        const playerIndexLabel = document.getElementById("PlayerIndexLabel");
        gameCodeLabel.textContent = this.gameCode;
        playerIndexLabel.textContent = this.selectedId.toString();

        const numPlayers = GameCodeSystem.ParseGameCode(this.gameCode);

        // Set page title
        document.title = `Active Game (${numPlayers} Players)`;

        // Add event listener for the image tap
        const roleImageFrame = document.getElementById("RoleImageFrame");
        roleImageFrame.addEventListener("click", this.onImageTapped.bind(this));

        // Add event listener for the Reveal Role button click
        const revealRoleBtn = document.getElementById("RevealRoleBtn");
        revealRoleBtn.addEventListener("click", this.revealRoleBtnHandler.bind(this));

        var roles = new KingdomRoles(numPlayers);
        roleImageSrc = roles.getRoleFromId(this.selectedId);
    },

    onImageTapped: function () {
        if (this.isImageEnlarged) {
            // If the image is currently enlarged, revert it to its original size
            this.scaleImage(1);
        } else {
            // If the image is not enlarged, scale it to make it larger
            this.scaleImage(1.5);
        }

        this.isImageEnlarged = !this.isImageEnlarged;
    },

    scaleImage: function (scaleFactor) {
        const roleImageFrame = document.getElementById("RoleImageFrame");
        roleImageFrame.style.transition = "transform 0.25s ease-in-out";
        roleImageFrame.style.transform = `scale(${scaleFactor})`;
    },

    revealRoleBtnHandler: async function () {
        if (!this.canDoAnimation) return;

        this.canDoAnimation = false;

        const roleImageFrame = document.getElementById("RoleImageFrame");
        const roleImage = document.getElementById("RoleImage");
        const revealRoleBtn = document.getElementById("RevealRoleBtn");

        roleImageFrame.style.transition = "transform 0.25s ease-in-out";
        await this.rotateImage(roleImageFrame, 90);

        this.isRoleRevealed = !this.isRoleRevealed;
        roleImage.src = this.isRoleRevealed ? roleImageSrc : "images/card_back.jpg";
        roleImage.style.transform = `scaleX(${this.isRoleRevealed ? -1 : 1})`;
        revealRoleBtn.textContent = `${this.isRoleRevealed ? "Hide" : "Reveal"} Role`;

        await this.rotateImage(roleImageFrame, this.isRoleRevealed ? 180 : 0);

        this.canDoAnimation = true;
    },

    rotateImage: function (element, degrees) {
        return new Promise((resolve) => {
            element.style.transform = `rotateY(${degrees}deg)`;
            element.addEventListener("transitionend", () => {
                resolve();
            }, { once: true });
        });
    },
};

// Initialize the Active Game Page
activeGamePage.init("YourSeedValue", 1); // Replace "YourSeedValue" and 1 with your actual data
