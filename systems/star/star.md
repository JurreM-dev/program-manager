# star
## what is star?
star is a higher level language on top of particle and stellaVM, handling pointers and memory for you and deciding where to write to create higher level concepts like characters, character lists, variables and universal output functions

## where to run it
currently star can only be run in bronzeOS, just like stellaVM and particle, see the bronzeOS docs [here](../../OS/bronzeOS/bronzeOS.md)

## syntax
**first** the most simple thing in all of star: reveal()

this works just like print in python and looks for you if it's and integer, character, character list and if it is a variable reference or not

**second** int variables

int variables are very simple, you just do something like this:

`int number = 42`

and it automatically compiles it into instructions to write to stellaVM memory

**third** character variables

character variables are still simple, it is just a 1-character variable stored as it's ascii code, it has to be one character

`char letter = "A"`

for multiple characters (a string) you use a character list

**fourth** lists

as of right now lists only work for characters, which act like strings or arrays of characters

`list<char> greeting = "Hello, world!"`

this also just works with reveal(). 

to get an individual index in a reveal statement use:

`reveal(greeting[1])`

as of right now printing the first character is not possible since it is the string head.

**fifth** incrementing variables

you can increment an integer variable using:

`variableName++`

**sixth** redefining variables

this works for normal char variables and int variables using:

```star
int varName = 20
varName = 42
```

**seventh** exiting

probably even simpler than reveal

`exit`

that's it

**eight** if-statements

if-statements in star are still *very* limited, the only check possible is == and only works for 2 compared variables

```star
    int number = 20
    int checked = 20
    if(number == checked) {
        reveal("number is the checked number")
    }
```


## about the progress of star
Star is still a really small language that needs a lot of work, but it just takes some time because for example reveal() has to know all options, or list<> needs to work, and that just takes time, but it is being worked on and the eventual goal it to make it a somewhat usable language