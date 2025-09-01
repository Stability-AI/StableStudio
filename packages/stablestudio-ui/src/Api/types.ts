// These types are copied from the original @stability/stablestudio-plugin package
// to remove the dependency on it.

export type Plugin<P extends PluginTypeHelper = PluginTypeHelperDefault> = {
  manifest?: PluginManifest;
  createStableDiffusionImages?: (options?: {
    input?: StableDiffusionInput;
    count?: number;
  }) => MaybePromise<StableDiffusionImages | undefined>;
  getStableDiffusionExistingImages?: (options?: {
    limit?: number;
    exclusiveStartImageID?: ID;
  }) => MaybePromise<StableDiffusionImages[] | undefined>;
  getStableDiffusionModels?: () => MaybePromise<
    StableDiffusionModel[] | undefined
  >;
  getStableDiffusionSamplers?: () => MaybePromise<
    StableDiffusionSampler[] | undefined
  >;
  getStableDiffusionStyles?: () => MaybePromise<
    StableDiffusionStyle[] | undefined
  >;
  getStableDiffusionDefaultCount?: () => number | undefined;
  getStableDiffusionDefaultInput?: () => StableDiffusionInput | undefined;
  deleteStableDiffusionImages?: (options?: {
    imageIDs?: ID[];
  }) => MaybePromise<void>;
  getStatus?: () => MaybePromise<PluginStatus | undefined>;
  settings?: P["settings"];
  setSetting?: (
    settingKey: keyof P["settings"],
    value: string | number | boolean
  ) => void;
} & P;

export type StableDiffusionInput = {
  prompts?: StableDiffusionPrompt[];
  model?: ID;
  style?: ID;
  width?: number;
  height?: number;
  sampler?: StableDiffusionSampler;
  cfgScale?: number;
  steps?: number;
  seed?: number;
  maskImage?: StableDiffusionInputImage;
  initialImage?: StableDiffusionInputImage;
};

export type StableDiffusionPrompt = {
  text?: string;
  weight?: number;
};

export type StableDiffusionModel = {
  id: ID;
  name?: string;
  description?: string;
  image?: URLString;
};

export type StableDiffusionStyle = {
  id: ID;
  name?: string;
  description?: string;
  image?: URLString;
};

export declare type StableDiffusionSampler = {
  id: ID;
  name?: string;
};

export type StableDiffusionInputImage = {
  blob?: Blob;
  weight?: number;
};

export type StableDiffusionImages = {
  id: ID;
  exclusiveStartImageID?: ID;
  images?: StableDiffusionImage[];
};

export type StableDiffusionImage = {
  id: ID;
  createdAt?: Date;
  input?: StableDiffusionInput;
  blob?: Blob;
};

export type PluginManifest = {
  name?: string;
  icon?: URLString;
  link?: URLString;
  version?: string;
  license?: string;
  author?: string;
  description?: Markdown;
};

export type PluginStatus = {
  text?: string;
  indicator?: "success" | "error" | "warning" | "info" | "loading";
};

export type PluginSettingCommon = {
  title?: string;
  description?: Markdown;
  required?: boolean;
};

export type PluginSetting<T = any> =
  | PluginSettingString<T>
  | PluginSettingNumber<T>
  | PluginSettingBoolean<T>;

export type PluginSettingString<T = string> = PluginSettingCommon & {
  type: "string";
  value?: T;
  options?: { label: string; value: T }[];
  placeholder?: string;
  formatter?: (value: T) => string;
  parser?: (string: string) => T;
  password?: boolean;
};

export type PluginSettingNumber<T = number> = PluginSettingCommon & {
  type: "number";
  value?: T;
  placeholder?: number;
  min?: number;
  max?: number;
  step?: number;
  formatter?: (value: T) => number;
  parser?: (value: number) => T;
  variant?: "slider" | "input";
};

export type PluginSettingBoolean<T = boolean> = PluginSettingCommon & {
  type: "boolean";
  value?: T;
};

export type PluginSettings = {
  [settingKey: string]: PluginSetting;
};

export type PluginTypeHelper = { settings?: PluginSettings };
export type PluginTypeHelperDefault = { settings: undefined };

type MaybePromise<T> = T | Promise<T>;
export type ID = string;
export type URLString = string;
export type Markdown = string;
