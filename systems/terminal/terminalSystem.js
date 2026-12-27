import appList from './../../programs.json' with { 'type': 'json'};

export class TerminalSystem {
  #print;
  #callObj;

  stellaVm = {
    ready: false,
    VM: null,
  };

  particle = {
    ready: false,
    accelerator: null,
  };

  constructor(commandObj, print) {
    this.#print = print;
    this.#callObj = commandObj;
    print("stellarOS terminal operational");
  }

  #tryEnv(funcName, ...args) {
    if (
      !this.#callObj[funcName] ||
      typeof this.#callObj[funcName] !== "function"
    ) {
      this.#print(
        "environment function cannot be called in current environment",
      );
      console.log(this.#callObj);
      return;
    }
    this.#callObj[funcName](...args);
  }

  exec(command) {
    const parts = command.split(" ");
    const keyword = parts[0];
    const args = parts.splice(1);
    if (!this.#commandObj[keyword]) {
      this.#print("command does not exist");
      return;
    }
    return this.#commandObj[keyword](args, this.#print);
  }

  #commandObj = {
    help: () => {
      this.#print("Welcome to the terminal system!");
      this.#print("available commands are:");
      Object.keys(this.#commandObj).forEach((command) => {
        this.#print(`- ${command}`);
      })
    },
    mkdir: (args) => {
      const fileName = args[0];
      mkdir(fileName, this.#print);
    },
    ls: (args) => {
      ls(args, this.#print);
    },
    rm: (args) => {
      const fileName = args[0];
      rm(fileName, this.#print);
    },
    touch: (args) => {
      const fileName = args[0];
      touch(fileName, this.#print);
    },
    cd: (args) => {
      const dirName = args[0];
      cd(dirName, this.#print);
    },
    mv: (args) => {
      const fileName = args[0];
      const path = args[1];
      mv(fileName, path, this.#print);
    },
    cp: (args) => {
      const fileName = args[0];
      const path = args[1];
      cp(fileName, path, this.#print);
    },

    "app-install": (args) => {
      const appName = args[0];
      this.#tryEnv("installApp", appName);
    },
    "app-open": (args) => {
      const appName = args[0];
      this.#tryEnv("openApp", appName);
    },
    "program-list": () => {
      const list = appList.programs;
      Object.values(list).forEach((item) => {
        if(item.version !== "v0.0.0" && !item.version.startsWith("x")) {
          this.#print(`- ${item.name}`);
        }
      })
    },
    "app-list": () => {
      const list = appList.programs;
      Object.values(list).forEach((item) => {
        if(item.version !== "v0.0.0" && !item.version.startsWith("x")) {
          this.#print(`- ${item.iconEmoji} ${item.name}`);
        }
      })
    },

    stellaVM: async (args, print) => {
      if (typeof createStellaModule !== "function") {
        this.#print("current environment does not support starting stellaVM");
        return;
      }
      const fileName = args[0];
      if (!fileName) {
        this.#print("No file provided");
        return;
      }
      if (!fileName.endsWith(".energy")) {
        this.#print("File needs to be an energy file");
        return;
      }
      const content = readBin(fileName, this.#print);
      if (!content) {
        this.#print("file needs to be a proper energy binary");
        return;
      }
      const { StellaVM } = await import("./../stellaVM/JS/stellaVM.js");
      const terminalSys = this;

      function execute() {
        terminalSys.stellaVm.VM.run(content);
      }

      if (!this.stellaVm.ready) {
        const stellaVMConfig = {
          onRuntimeInitialized: function () {
            terminalSys.stellaVm.ready = true;
            terminalSys.stellaVm.VM = new StellaVM(this, print);
            execute();
          },
        };
        return createStellaModule(stellaVMConfig);
      }
      execute();
    },
    "particle-accelerate": async (args, print) => {
      if (typeof createParticleModule !== "function") {
        this.#print(
          "current environment does not support starting particle accelerator",
        );
        return;
      }
      const fileName = args[0];
      if (!fileName) {
        this.#print("No file provided");
        return;
      }
      if (!fileName.endsWith(".particle")) {
        this.#print("File needs to be a particle file ending in .particle");
        return;
      }
      const content = readFile(fileName, this.#print);
      if (!content) {
        this.#print("file needs to be a proper particle file");
        return;
      }

      const { ParticleAccelerator } =
        await import("./../particle-accelerator/JS/particle-accelerator.js");
      const terminalSys = this;

      function execute() {
        const binary = terminalSys.particle.accelerator.assemble(content);
        if (binary.success === false) {
          terminal.println("ERROR, error in particle assembling");
          return;
        }
        writeBinary(fileName.split(".")[0] + ".energy", binary.result, print);
        terminalSys.#print("succesfully accelerated particle into energy!");
      }

      if (!this.particle.ready) {
        const ParticleConfig = {
          onRuntimeInitialized: function () {
            terminalSys.particle.ready = true;
            terminalSys.particle.accelerator = new ParticleAccelerator(
              this,
              print,
            );
            execute();
          },
        };
        return createParticleModule(ParticleConfig);
      }
      execute();
    },
    "compile-star": async (args, print) => {
      const fileName = args[0];
      if (!fileName) {
        this.#print("No file provided");
        return;
      }
      if (!fileName.endsWith(".star")) {
        this.#print("File needs to be a .star file");
        return;
      }
      const content = readFile(fileName, this.#print);
      if (!content) {
        this.#print("file needs to be a proper star file");
        return;
      }

      const { star } = await import("./../star/kotlin/build/starCompiler.mjs");

      const compiledCode = star(print, content);
      writeFile(`${fileName.split(".")[0]}.particle`, compiledCode, print);
      print("succesfully compiled star code into particle");
    },

    "creature-generate": async (args, print) => {
      const { creatureGenerator } = await import("./../creature-generator/creatureGenerator.js");
      const generator = new creatureGenerator();
      const generated = args[0];
      if(generated === "cat") {
        const cat = await generator.catGenerator(print);
        console.log(cat);
      } else if(generated === "dog") {
        const dog = await generator.dogGenerator(print);
        console.log(dog);
      }
    }
  };
}
