namespace MtgKingdomsApp;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private async void OnCreateGameBtnClicked(object sender, EventArgs e)
    {
        await Navigation.PushAsync(new CreateGamePage());
    }

    private async void OnJoinGameBtnClicked(Object sender, EventArgs e)
    {
        await Navigation.PushAsync(new JoinGamePage());
    }

    private async void InfoBtn_Clicked(object sender, EventArgs e)
    {
        await Navigation.PushAsync(new InfoPage());
    }
}

