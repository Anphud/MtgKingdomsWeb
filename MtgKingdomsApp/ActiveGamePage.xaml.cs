using Microsoft.Maui.Controls;

namespace MtgKingdomsApp;

public partial class ActiveGamePage : ContentPage
{
	private string _gameCode = string.Empty;
    private string _roleImage = string.Empty;

    private bool _isImageEnlarged = false;
    private bool _isRoleRevealed = false;
    private bool _canDoAnimation = true;
    public string GameCode 
	{ 
		get { return _gameCode; }
        set
        {
            _gameCode = value;
            OnPropertyChanged(nameof(GameCode));
        }
    }

	public ActiveGamePage(string seed, int selectedPlayer)
	{
		InitializeComponent();

        GameCode = seed;
		GameCodeLabel.Text = GameCode;
		PlayerIndexLabel.Text = selectedPlayer.ToString();

        int numPlayers = 0;
        GameCodeSystem.ParseGameCode(seed, out numPlayers);
        Title = string.Format("Active Game ({0} Players)", numPlayers);

        KingdomRoles roles = new KingdomRoles(numPlayers);
        _roleImage = roles.GetRoleFromId(selectedPlayer);
	}

    private void OnImageTapped(object sender, EventArgs e)
    {
        return;

        /*
        if (_isImageEnlarged)
        {
            // If the image is currently enlarged, revert it to its original size
            RoleImageFrame.ScaleTo(1, 250, Easing.CubicInOut);
        }
        else
        {
            // If the image is not enlarged, scale it to make it larger
            RoleImageFrame.ScaleTo(1.5, 250, Easing.CubicInOut);
        }

        _isImageEnlarged = !_isImageEnlarged;
        */
    }

    private async void RevealRoleBtn_Clicked(object sender, EventArgs e)
    {
        if (!_canDoAnimation) { return; }

        _canDoAnimation = false;

        await RoleImageFrame.ScaleXTo(0, 250);
        _isRoleRevealed = !_isRoleRevealed;
        RoleImage.Source = _isRoleRevealed ? _roleImage : "card_back.jpg";
        RevealRoleBtn.Text = string.Format("{0} Role", _isRoleRevealed ? "Hide" : "Reveal");
        await RoleImageFrame.ScaleXTo(1, 250);

        _canDoAnimation = true;
    }
}