# stellarOS (program-manager)

![stellarOS preview image](./images/docs/stellarOSPreview.png)

## introduction: what is stellarOS?
stellarOS started as a project to make a terminal and apps inside of the web, as a webOS.
That is what it still is today, but stellarOS now also lets you boot an inner OS like autumn OS or stellaOS! Please note stellarOS is not the same thing as the inner OS [stellaOS](OS/stellaOS/stellaOS.md)!

## programs
programs were the very first core of stellarOS, these are basically just apps, the main programs I advice experimenting with are:

- calculator
- skyDocs
- timer

(for more use `program list`)

these are very simple apps. to install a program just run:
`program install <program name>`

## file system
stellarOS also has a terminal based file system. This is saved as an object in browser storage fully locally, using localforage, a library built on top of indexedDB.
Current supported commands:
- mkdir
- rm
- touch
- cd
- ls

with ls you can also use the --all to show hidden files.

## OS
**os** is the inner OS system, that brings extra functionality and a dashboard to stellarOS, this is still very experimental and also one of the things I am currently working on! As of right now there is only one OS: autumnOS
>how to download and boot an OS?

download:

`os download <os name>`

booting:

`os boot <os name>`

you can only have one os installed at a time and can only boot what is currently installed.
>how to set a default OS?

you can actually make an OS your standard! If you do so when you open stellarOS it will ask if you want to open your default OS, and if you confirm it will automatically open!
for this use:

`os standardize <os name>`

## languages used
In this project there have been used several languages, they are listed down here:

- html, css, javascript
- kotlin (compiled into webAssembly using gradle)
- C (compiled into webAssembly using emscripten)
- C# (transpiled into javascript using Transpose)
- LOLCODE (using a wasm-compiled version of lci)
- python (using pyodide and pyScript)
- coffeescript (compiled into webAssembly)
- Q# (wasm-compiled using npm's qsharp-lang)
- shell (used to build above languages)

![Languages](languages.svg)

## main libraries used
In this project several javascript libraries have been used.

- localforage
- anime.js
- DOMPurify
- htm + preact
- codeMirror
- quill.js
- Phaser.js
- Brain.js
- marked.js

## more docs:

* [autumnOS docs](OS/autumnOS/autumnOS.md)
* [bronzeOS docs](OS/bronzeOS/bronzeOS.md)
* [stellaOS docs](OS/stellaOS/stellaOS.md)
* [eclipse docs](eclipse/eclipse.md)
* [moon game engine docs](projects/game-engine/moon-game-engine.md)
* [bronze language docs](projects/bronze/bronzeLang.md)
* [stellaVM docs](systems/stellaVM/stellaVM.md)
* [star docs](systems/star/star.md)
* [stellaAI docs](systems/stellaAI/stellaAI.md)
* [quantum lab docs](projects/quantum-lab/quantumLab.md)

## current focus

Main focus really is underlying systems, apps, stellaVM and more deeper features.
