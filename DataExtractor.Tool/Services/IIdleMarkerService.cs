namespace DataExtractor.Tool.Services;

using DataExtractor.Tool.Dto;
using Mutagen.Bethesda.Plugins.Cache;
using Mutagen.Bethesda.Skyrim;

public interface IIdleMarkerService
{
   CellIdleMarkerData AnalyzeCell(
        ICellGetter cell,
        ILinkCache linkCache);
}