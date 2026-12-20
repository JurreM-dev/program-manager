# bronzeOS 

![bronzeOS preview image](../../images/docs/bronzeOSPreview.webp)

## what is bronzeOS?
bronze is an inner OS system of stellarOS, just like autumnOS for example. Where autumnOS is GUI focused bronzeOS is CLI focused. 

## the goal
The goal is customizability. bronzeOS should allow users to customize their CLI commands and later even their own GUI. This will work with the CLI and GUI libraries for the bronze language 

## current commands
since there are no help commands available yet, this is currently the main guide, commands are:

FILE COMMANDS

- `mkdir <dirname>`

- `touch <filename>`

- `cd <dirname`

- `ls`

- `rm <name>`

APP COMMANDS

- `app install <app name>`

- `app open <app name>`

- `app close`

- `app list`

USER COMMANDS

- `user setname <name>`

BRONZE COMMANDS

- `compileBrz <filename>`
- `registerCLI <filename>` compiles a bronze file on load, also works for GUI

PARTICLE COMMANDS

- `particle-load`
- `parcticle-accelerate <file name>` 

STELLAVM COMMANDS

- `stellaVM-start`
-  `stellaVM-run <binary file name>`

STAR COMMANDS

- `star compile <star file name>` this compiles star source code into a .particle particle file that can be assembled into energy
- `star build <star file name>` this compiles the star file into particle, assembles particle into an energy binary, and deletes the particle file after
- `star run <star file name>` this compiles the star file into particle, assembles it into energy, runs it, and deletes the energy binary and particle file

TERMINAL COMMANDS

- `clear`

## the file system
bronzeOS uses the same file system and installed apps (programs) as normal stellarOS, saved in indexedDB using the localforage library

## host of stellaVM and particle
bronzeOS is currently the only host of particle and stellaVM

## custom CLI or GUI using bronze
using the bronze coding language docs you can create a CLI for bronzeOS. then you save it into the file system and compile it using 
`compileBrz`

you can save a CLI or GUI (or both if they're in one file) using `registerCLI`, this command compiles the file on load of the site, as of right now this is not undoable, make sure you trust the bronze code. running the command does **not** compile the file, it compiles on load of the page.