export class TerminalSystem {
    #print;
    #callObj;

    stellaVm = {
        ready: false,
        VM: null
    }

    constructor(commandObj, print) {
        this.#print = print;
        this.#callObj = commandObj;
        print("stellarOS terminal operational");
    }

    #tryEnv(funcName, ...args) {
        if(!this.#callObj[funcName] || typeof this.#callObj[funcName] !== "function") {
            this.#print("environment function cannot be called in current environment");
            console.log(this.#callObj);
            return;
        }
        this.#callObj[funcName](...args);
    }

    exec(command) {
        const parts = command.split(" ");
        const keyword = parts[0];
        const args = parts.splice(1);
        if(!this.#commandObj[keyword]) {
            this.#print("command does not exist");
            return;
        }
        return this.#commandObj[keyword](args, this.#print);
    }

    #commandObj = {
        mkdir: (args) => {
            const fileName = args[0];
            mkdir(fileName, this.#print);
        },
        ls: (args) => {
            ls(args, this.#print)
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

        "stellaVM": async (args, print) => {
            if(typeof createStellaModule !== "function") {
                this.#print("current environment does not support starting stellaVM");
                return;
            }
            const fileName = args[0];
            if(!fileName) {
                this.#print("No file provided");
                return;
            }
            if(!fileName.endsWith(".energy")) {
                this.#print("File needs to be an energy file");
                return;
            }
            const content = readBin(fileName, this.#print);
            if(!content) {
                this.#print("file needs to be a proper energy binary");
                return;
            }
            const { StellaVM } = await import('./../stellaVM/JS/stellaVM.js');
            const terminalSys = this;

            function execute() {
                terminalSys.stellaVm.VM.run(content);
            }

            if(!this.stellaVm.ready) {
            const stellaVMConfig = {
                onRuntimeInitialized: function () {
                    terminalSys.stellaVm.ready = true;
                    terminalSys.stellaVm.VM = new StellaVM(
                        this,
                        print
                    )
                    execute();
                }
            }
            return createStellaModule(stellaVMConfig);
            }
            execute();
        }
    }
}