export type LocationData = {
  id: number;
  image?: string;
  editorID: string;
  formKey: string;
  name: string;
  parentLocation: string;
  region: string;
  keywords: string[];
  cells: CellData[];
  betacomments: BetacommentData[];
  locationCategory: string;
  locationType: string;
  status: string;
  relatedQuestName: string;
  relatedQuestUrl: string;
  inhabitingNpcs: NpcData[];
  inhabitants: string[];
  hasQuest: boolean;
  vikunjaLink: string;
  notes: string;
  // wishlist: string;
};

export type CellData = {
  id: number;
  editorID: string;
  formKey: string;
  gridX: number;
  gridY: number;
  loot: Loot;
  markers: Markers;
}

export type BetacommentData = {
  id: number;
  cell: string;
  referenceFormKey: string;
  rawReference: string;
  comment: string;
}

export type Loot = {
  totalValue: number;
}

export type Markers = {
  totalCount: string;
  idleMarkers: IdleMarkers[];
}

export type IdleMarkers = {
  markerFormKey: string;
  markerEditorID: string;
  markerCount: number;
}

export type NpcData = {
  name: string;
  url: string;
}

export type LocationFilters = {
  query: string;
  statuses: string[];
  keywords: string[];
  locationCategories : string[];
  locationTypes: string[];
  parentLocationsCities: string[];
  parentLocations: string[];
  inhabitants: string[];
  hasQuest: boolean;
};

export type User = {
  id: string;
  nickName: string;
  name: string;
  email: string;
};

// export type FilterId =
//     | "locationCategories"
//     | "cities"
//     | "counties"
//     | "locationTypes"
//     | "statuses"
//     | "inhabitants";