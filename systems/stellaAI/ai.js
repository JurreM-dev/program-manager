import { models } from "./modelList.js";

import { handleTool } from "./toolcalls/processor.js";

export class StellaAI {

  #trained = false;

  constructor(model_name, print) {
    this.currModelName = model_name;
    if (!models[this.currModelName]) {
      print("model not found");
      return;
    }
    this.modelLink = models[this.currModelName].link;

    this.modelType = models[this.currModelName].output;

    this.model = new Worker(new URL(this.modelLink, import.meta.url));
  }

  train(print) {
    print("starting training...");
    this.model.postMessage({ task: "train" });
    print("training is running in the background");
    this.model.onmessage = (event) => {
      const data = event.data;

      if ((data.message === "training-completed")) {
        this.#trained = true;
        print("training completed!")
      }
    };
  }

  ask(input, print) {
    if (!this.#trained) {
      print("model is not trained yet");
      return;
    }

    this.model.postMessage({ task: "run", input: input });
    this.model.onmessage = (event) => {
      const data = event.data;

      if (data.message === "run-completed") {
        if(this.modelType === "tool-call") {
          handleTool(data.output, print);
          return;
        }
        print("model output: ", data.output);
      }
    };
  }

  dispose() {
    this.model?.terminate();
  }
}
