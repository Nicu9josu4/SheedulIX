using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AcademicManagement.Migrations
{
    /// <inheritdoc />
    public partial class ProgramCurriculumDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "AwardedTitle",
                table: "StudyPrograms",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<Guid>(
                name: "DepartmentId",
                table: "StudyPrograms",
                type: "uuid",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Domain",
                table: "StudyPrograms",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "Ects",
                table: "StudyPrograms",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "OfficialCode",
                table: "StudyPrograms",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "AppliesFromEntryYear",
                table: "Curriculums",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "AppliesToEntryYear",
                table: "Curriculums",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "ApprovalYear",
                table: "Curriculums",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Revision",
                table: "Curriculums",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "SourceUrl",
                table: "Curriculums",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "StudyForm",
                table: "Curriculums",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_StudyPrograms_DepartmentId",
                table: "StudyPrograms",
                column: "DepartmentId");

            migrationBuilder.AddForeignKey(
                name: "FK_StudyPrograms_Departments_DepartmentId",
                table: "StudyPrograms",
                column: "DepartmentId",
                principalTable: "Departments",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_StudyPrograms_Departments_DepartmentId",
                table: "StudyPrograms");

            migrationBuilder.DropIndex(
                name: "IX_StudyPrograms_DepartmentId",
                table: "StudyPrograms");

            migrationBuilder.DropColumn(
                name: "AwardedTitle",
                table: "StudyPrograms");

            migrationBuilder.DropColumn(
                name: "DepartmentId",
                table: "StudyPrograms");

            migrationBuilder.DropColumn(
                name: "Domain",
                table: "StudyPrograms");

            migrationBuilder.DropColumn(
                name: "Ects",
                table: "StudyPrograms");

            migrationBuilder.DropColumn(
                name: "OfficialCode",
                table: "StudyPrograms");

            migrationBuilder.DropColumn(
                name: "AppliesFromEntryYear",
                table: "Curriculums");

            migrationBuilder.DropColumn(
                name: "AppliesToEntryYear",
                table: "Curriculums");

            migrationBuilder.DropColumn(
                name: "ApprovalYear",
                table: "Curriculums");

            migrationBuilder.DropColumn(
                name: "Revision",
                table: "Curriculums");

            migrationBuilder.DropColumn(
                name: "SourceUrl",
                table: "Curriculums");

            migrationBuilder.DropColumn(
                name: "StudyForm",
                table: "Curriculums");
        }
    }
}
