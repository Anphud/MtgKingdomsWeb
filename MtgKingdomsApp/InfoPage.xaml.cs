namespace MtgKingdomsApp;

public partial class InfoPage : ContentPage
{
    static string _loadedHtml = string.Empty;

    public InfoPage()
    {
        InitializeComponent();

        /*
        Task<bool> fileExists = FileSystem.AppPackageFileExistsAsync("rules.html");
        if (fileExists.GetAwaiter().GetResult())
        {
            Task<string> rulesLoaderTask = LoadRulesHtml();
            _loadedHtml = rulesLoaderTask.GetAwaiter().GetResult();
        }
        */
    }
    private async Task<string> LoadRulesHtml()
    {
        using var stream = await FileSystem.Current.OpenAppPackageFileAsync("rules.html");
        using var reader = new StreamReader(stream);
        return await reader.ReadToEndAsync();
    }

}