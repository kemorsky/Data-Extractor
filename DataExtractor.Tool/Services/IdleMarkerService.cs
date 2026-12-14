namespace DataExtractor.Tool.Services;

using DataExtractor.Tool.Dto;
using Mutagen.Bethesda;
using Mutagen.Bethesda.Plugins.Cache;
using Mutagen.Bethesda.Skyrim;

public class IdleMarkerServices : IIdleMarkerService 
{
    public CellIdleMarkerData AnalyzeCell(
        ICellGetter cell,
        ILinkCache linkCache)
    {
        var results = new CellIdleMarkerData();
          
        var groupedObjects = cell.Persistent
            .Concat(cell.Temporary)
            .OfType<IPlacedObjectGetter>()
            .Where(x => !x.Base.IsNull)
            .GroupBy(x => x.Base.FormKey);

            foreach (var group in groupedObjects)
            {
                var baseLink = group.First().Base;
                if (!baseLink.TryResolve<IIdleMarkerGetter>(linkCache, out var idleMarker))
                continue;

                var count = group.Count();

                results.IdleMarkers.Add(new IdleMarkerData
                {
                    MarkerFormKey = idleMarker.FormKey.ToString(),
                    MarkerEditorID = idleMarker.EditorID ?? "",
                    MarkerCount = count
                });

                results.TotalCount += count;
            }

            return results;
        }
    }