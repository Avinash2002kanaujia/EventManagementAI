using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EventManagement.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddQRCodePath : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "QRCodePath",
                table: "Payments",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "QRCodePath",
                table: "Payments");
        }
    }
}
