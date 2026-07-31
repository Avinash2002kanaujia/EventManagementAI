using EventManagement.Application.Interfaces;
using QRCoder;

namespace EventManagement.Infrastructure.Services;

public class QRCodeService : IQRCodeService
{
    public byte[] GenerateQRCode(string text)
    {
        using var generator = new QRCodeGenerator();
        using var data = generator.CreateQrCode(text, QRCodeGenerator.ECCLevel.Q);

        var qrCode = new PngByteQRCode(data);

        return qrCode.GetGraphic(20);
    }

    public async Task<string> SaveQRCodeAsync(string text, string folderPath, string fileName)
    {
        var bytes = GenerateQRCode(text);

        if (!Directory.Exists(folderPath))
            Directory.CreateDirectory(folderPath);

        var fullPath = Path.Combine(folderPath, fileName);

        await File.WriteAllBytesAsync(fullPath, bytes);

        return fullPath;
    }
}