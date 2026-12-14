namespace DataExtractor.Tool.Dto;

public class CellIdleMarkerData
{
    public int TotalCount { get; set; }
    public List<IdleMarkerData> IdleMarkers { get; set; } = new();
}

public class IdleMarkerData
{
    public string MarkerFormKey { get; set; } = "";
    public string MarkerEditorID { get; set; } = "";
    public int MarkerCount { get; set; }
}