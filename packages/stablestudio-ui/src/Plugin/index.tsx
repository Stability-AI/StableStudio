import { Api } from "~/Api";
import * as Types from "~/Api/types";

// Re-export the Api namespace as Plugin to maintain the existing contract
// with the rest of the UI. Components will still call `Plugin.use()` etc.
export const Plugin = Api;

// Re-export all the types that were previously imported from the plugin package.
// This ensures that components that were importing types from this file
// (or from the plugin package indirectly) will continue to work.
export type PluginManifest = Types.PluginManifest;
export type PluginStatus = Types.PluginStatus;
export type PluginSettings = Types.PluginSettings;
export type PluginSetting<T> = Types.PluginSetting<T>;
export type StableDiffusionInput = Types.StableDiffusionInput;
export type StableDiffusionImages = Types.StableDiffusionImages;
export type StableDiffusionImage = Types.StableDiffusionImage;
export type StableDiffusionModel = Types.StableDiffusionModel;
export type StableDiffusionSampler = Types.StableDiffusionSampler;
export type StableDiffusionStyle = Types.StableDiffusionStyle;
export type ID = Types.ID;
export type URLString = Types.URLString;
export type Markdown = Types.Markdown;
