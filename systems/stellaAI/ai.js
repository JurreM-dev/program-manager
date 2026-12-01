export class StellaAI {

  #trained = false;

  constructor(model_name, print) {
    const models = {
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
      }
    };

    this.currModelName = model_name;
    if (!models[this.currModelName]) {
      print("model not found");
      return;
    }
    this.modelLink = models[this.currModelName].link;

    this.model = new Worker(this.modelLink);
  }

  train(print) {
    print("starting training...");
    this.model.postMessage({ task: "train" });
    print("training is running in the background");
    this.model.onmessage = (event) => {
      const data = event.data;

      if ((data.message = "training-completed")) {
        this.#trained = true;
      }
    };
  }

  run(input, print) {
    if (!this.#trained) {
      print("model is not trained yet");
      return;
    }

    this.model.postMessage({ task: "run", input: input });
    this.model.onmessage = (event) => {
      const data = event.data;

      if (data.message == "run-completed") {
        print("model output: ", data.output);
      }
    };
  }
}
