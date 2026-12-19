export const models = {
      "stellaV0-0-1": {
        link: "models/v-0-1/stellaV0-0-1.js",
        output: "scoreObj",
        input: {attack: null, defense: null, speed: null}
      },
      "stellaV0-0-2": {
        link: "models/v-0-1/stellaV0-0-2.js",
        output: "image",
        width: 5,
        height: 7,
        input: {A: null, B: null, variation: null}
      },
      "stellaV0-0-3": {
        link: "models/v-0-1/stellaV0-0-3.js",
        output: "text",
        input: {prompt: ""}
      },
      "stellaV1-letters": {
        link: "models/V1/stellaV1-letters.js",
        output: "image",
        width: 5,
        height: 7,
        input: {prompt: ""}
      },
      "stellaV1-questions": {
        link: "models/V1/stellaV1-questions.js",
        output: "text",
        input: {prompt: ""}
      },
      "stellaV1-colors": {
        link: "models/V1/stellaV1-colors.js",
        output: "hsl-color",
        input: {color: ""}
      },
      "stellaV1-tools": {
        link: "models/V1/stellaV1-tools.js",
        output: "tool-call",
        input: {prompt: ""}
      },
      "stellaV1.1-colors": {
        link: "models/V1-1/stellaV1.1-colors.js",
        output: "rgb-color",
        input: {color: ""}
      },
};