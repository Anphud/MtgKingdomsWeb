namespace MtgKingdomsApp;

public partial class CreateGamePage : ContentPage
{
    int _selectedNumber;
    public int SelectedNumber
    {
        get { return _selectedNumber; }
        set
        {
            _selectedNumber = value;
            OnPropertyChanged(nameof(SelectedNumber));
        }
    }

    public CreateGamePage()
	{
		InitializeComponent();
        BindingContext = this;
        SelectedNumber = 5;
    }

    private async void CreateCodeBtn_Clicked(object sender, EventArgs e)
    {
        string generatedCode = GameCodeSystem.GenerateGameCode(_selectedNumber);
        await Navigation.PushAsync(new ActiveGamePage(generatedCode, 1));
    }
}