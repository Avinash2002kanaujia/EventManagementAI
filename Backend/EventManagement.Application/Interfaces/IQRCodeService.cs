namespace EventManagement.Application.Interfaces;

public interface IQRCodeService
{
    byte[] GenerateQRCode(string text);

    Task<string> SaveQRCodeAsync(string text, string folderPath, string fileName);
}