using System.Collections.ObjectModel;

namespace MtgKingdomsApp;

public partial class JoinGamePage : ContentPage
{
    private int _selectedId = 0;

    private ObservableCollection<int> _playerIds = new ObservableCollection<int>();
    public ObservableCollection<int> PlayerIds { get { return _playerIds; } }
    public JoinGamePage()
    {
        InitializeComponent();
        JoinGameBtn.IsEnabled = false;
        PlayerIdPicker.IsEnabled = false;
        PlayerIdPicker.ItemsSource = PlayerIds;
    }

    private async void JoinGameBtn_Clicked(object sender, EventArgs e)
    {
        await Navigation.PushAsync(new ActiveGamePage(GameCodeInput.Text, _selectedId));
    }

    void GameCodeInput_TextChanged(object sender, TextChangedEventArgs e)
    {
        bool correctLength = GameCodeInput.Text.Length == GameCodeSystem.CodeLength;
        PlayerIdPicker.IsEnabled = correctLength && GameCodeSystem.VerifyChecksum(GameCodeInput.Text);

        if (PlayerIdPicker.IsEnabled)
        {
            int numPlayers = GameCodeSystem.DeobfuscateNumber(GameCodeInput.Text);
            _playerIds.Clear();
            for (int i = 2; i < numPlayers + 1; i++) { _playerIds.Add(i); }
            OnPropertyChanged(nameof(PlayerIds));
        }
    }

    private void PlayerIdPicker_SelectedIndexChanged(object sender, EventArgs e)
    {
        if (PlayerIdPicker.SelectedItem != null)
        {
            _selectedId = (int)PlayerIdPicker.SelectedItem;
            if (_selectedId > 1)
            {
                JoinGameBtn.IsEnabled = true;
            }
        }
        else
        {
            JoinGameBtn.IsEnabled = false;
        }
    }
}