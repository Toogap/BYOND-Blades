# BYOND Blades

BYOND Blades is a remaster of the BYOND launcher.

The BYOND launcher is the app you open to find BYOND games and join them. It
works, but it looks and feels like it came from a long time ago.

BYOND Blades does the same job in a new, modern way:

- **It looks new.** Big, clear menus fill your whole screen.
- **It is easy to move around.** You can use only your keyboard, or your mouse.
- **It shows what is going on right now.** You see which games and servers
  have the most players.
- **It is quick.** Search for a game, or join the busiest server in one step.
- **It still has the old tools.** Dream Maker, Dream Daemon, and the pager are
  one key away.

This is a fan project. It is not made by the BYOND team.

![The Spotlight blade](docs/screenshots/spotlight.png)

## What can it do?

- Show you the games with the most players right now.
- Let you look at every BYOND game and search for one.
- Show you the servers that are up, and how many people are on each one.
- Join a server with one click.
- Save your favorite games so you can find them fast.
- Keep track of your friends.
- Open BYOND tools, like Dream Maker and Dream Daemon.

## The blades

There are five blades. Press a number key from 1 to 5 to jump to one.

### 1. Spotlight

See the busiest games right now. You can join the busiest server in one step.

### 2. Favorites

Your favorite games live here. You also see how many people are playing them.

![The Favorites blade](docs/screenshots/favorites.png)

### 3. Games

This is a list of all the games. You can sort it and search it.

![The Games blade](docs/screenshots/games.png)

### 4. Live Servers

Every server that is up right now, with the busiest ones first.

### 5. System

Change your settings here. You can set your BYOND name, pick a picture, and turn
sounds on or off.

![The System blade](docs/screenshots/system.png)

### The Guide

Press **G** any time to open the Guide. It has your friends and quick links to
BYOND tools.

![The Guide](docs/screenshots/guide.png)

## How to use it

You can use your mouse, or just the keyboard.

| Key | What it does |
| --- | --- |
| Left and Right arrows | Go to the next blade |
| Up and Down arrows | Move up and down a list |
| Enter | Pick the thing you are on |
| Esc | Go back |
| F | Add or remove a favorite |
| G | Open or close the Guide |
| S | Sort the game list (on the Games blade) |
| / | Search for a game |
| 1 to 5 | Jump to a blade |
| F11 | Fill the whole screen, or stop |
| Ctrl + Q | Quit |

## How to get it

BYOND Blades runs on Windows.

To play BYOND games, you also need [BYOND](https://www.byond.com/download/).

### Download it

1. Go to the [newest release](https://github.com/Toogap/BYOND-Blades/releases/latest).
2. Click **BYOND-Blades-Setup-1.0.0.exe** to download it.
3. Open the file to install the app.

Windows may say it protected your PC. This happens because the app is not
signed. Click **More info**, then **Run anyway**.

### Run it from the code

1. Get [Node.js](https://nodejs.org/).
2. Download this project. Click the green **Code** button, then **Download ZIP**.
   Unzip it.
3. Open a terminal in the `src` folder.
4. Type this and press Enter:

   ```
   npx electron .
   ```

The app opens and fills your whole screen. Press **F11** to make it smaller.

## License

You are free to use, change, and share this code. See the [LICENSE](LICENSE)
file to learn more.
