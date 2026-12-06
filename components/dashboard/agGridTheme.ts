// ProcurePilot dashboard — AG Grid setup (client-side).
// Registers only the community modules the dashboard grids use (instead of
// AllCommunityModule, to keep the client bundle small) and exposes the dark
// Quartz theme matched to the app's neutral-950 palette. Imported by every
// grid component. Add a module here when a grid starts using a new feature.

import {
  CellStyleModule,
  ClientSideRowModelModule,
  CsvExportModule,
  DateFilterModule,
  ModuleRegistry,
  NumberFilterModule,
  PaginationModule,
  QuickFilterModule,
  TextFilterModule,
  themeQuartz,
} from "ag-grid-community";

ModuleRegistry.registerModules([
  ClientSideRowModelModule,
  TextFilterModule,
  NumberFilterModule,
  DateFilterModule,
  QuickFilterModule,
  PaginationModule,
  CsvExportModule,
  CellStyleModule,
]);

export const dashboardTheme = themeQuartz.withParams(
  {
    backgroundColor: "#0a0a0a",
    foregroundColor: "#e5e5e5",
    headerBackgroundColor: "#171717",
    headerTextColor: "#a3a3a3",
    oddRowBackgroundColor: "#101010",
    rowHoverColor: "#1c1c1c",
    borderColor: "#262626",
    accentColor: "#10b981",
    inputBackgroundColor: "#171717",
    inputBorder: { color: "#404040" },
    fontFamily: "inherit",
    headerFontSize: 12,
    fontSize: 13,
  },
  "dark",
);
