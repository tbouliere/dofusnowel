export type TileZone =
  | "was-mages"
  | "left-square"
  | "right-square"
  | "gifts"
  | "wisdom"
  | "nowel"
  | "gate"
  | "final";

export interface TileDefinition {
  id: string;
  zone: TileZone;
  label: string;
  condition: string;
  gridPosition: { row: number; col: number };
}

export interface Reservation {
  pseudo: string;
  reservedAt: string;
}

export interface TileState extends TileDefinition {
  reservation: Reservation | null;
}

export interface TilesResponse {
  tiles: TileState[];
  reservedCount: number;
  totalCount: number;
}
