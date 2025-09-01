import { createStore } from "zustand";
import {
  Plugin,
  StableDiffusionInput,
  StableDiffusionImages,
} from "./types";
import { GlobalState } from "~/GlobalState";

type Api = Plugin;

export namespace Api {
  export const get = () => {
    return State.use.getState();
  };

  export function use<Selection = State>(
    selector: (state: Api) => Selection = (state) => state as Selection
  ) {
    const store = State.use;
    return GlobalState.useStore(store, selector);
  }
}

type State = Api;

namespace State {
  const FAL_API_KEY = import.meta.env.VITE_FAL_API_KEY;

  export const use = createStore<State>(() => ({
    settings: undefined,

    createStableDiffusionImages: async (options?: {
      input?: StableDiffusionInput;
      count?: number;
    }): Promise<StableDiffusionImages | undefined> => {
      if (!options?.input) {
        return;
      }

      const prompt = options.input.prompts?.[0]?.text ?? "";

      try {
        const response = await fetch("https://fal.run/fal-ai/flux/dev", {
          method: "POST",
          headers: {
            Authorization: `Key ${FAL_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: prompt,
            // TODO: Map other options from StableDiffusionInput to the FAL API body
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        // Map the FAL API response to the StableDiffusionImages type
        const imageBlobs = await Promise.all(
          result.images.map(async (image: { url: string }) => {
            const response = await fetch(image.url);
            return await response.blob();
          })
        );

        const images: StableDiffusionImages = {
          id: "fal-" + Date.now(),
          images: imageBlobs.map((blob, index) => ({
            id: `fal-img-${index}-${Date.now()}`,
            blob: blob,
            input: options.input,
            createdAt: new Date(),
          })),
        };

        return images;
      } catch (error) {
        console.error("Error generating image with FAL API:", error);
        // Optionally, you can show a notification to the user
        return undefined;
      }
    },

    // Mock implementations for other plugin functions
    getStableDiffusionModels: async () => [],
    getStableDiffusionSamplers: async () => [],
    getStableDiffusionStyles: async () => [],
    getStableDiffusionDefaultCount: () => 1,
    getStableDiffusionDefaultInput: () => ({
      width: 1024,
      height: 1024,
      steps: 30,
      cfgScale: 7,
      seed: 0,
      prompts: [{ text: "", weight: 1 }],
    }),
    getStableDiffusionExistingImages: async () => [],
    deleteStableDiffusionImages: async () => {},
    getStatus: async () => ({
      indicator: "success",
      text: "Connected",
    }),
    setSetting: () => {},
  }));
}
