# stellaOS docs

![stellaOS preview image](../../images/docs/stellaOSPreview.webp)

## what is stellaOS?
stellaOS is the third inner OS system built for stellarOS, meant to grow to become the best.

## installing
in the main terminal run:
* `os download stellaOS`
* `os boot stellaOS`

**make sure to run `os download stellaOS` and NOT `os download stellarOS`**

## profile
in the top right corner you can make a profile, this is saved locally using indexedDB through the localforage library.

## terminal
the terminal can be opened in the top left, it uses the [terminal system](./../../systems/terminal/terminalSystem.md) and is currently the only way to install apps and make and remove files

## apps
To install an app use app-install in the terminal. After you can open it by double tapping the appeared icon or with app-open. Or use the new built-in app store.

## files
Files can be opened and edited using the fileApp. To control directories and files you use the terminal.

## notifications
stellaOS is the first system supporting notifications. These are sent in apps using the broadcast API and caught by stellaOS to display them or for communications like file open requests.

## context menu
by right clicking the context menu opens. Here you can create files, or open the terminal. And when you right click an app you can also delete it.

## settings
in the top left you can open the settings, there you can change between 3 backgrounds, this is also saved.