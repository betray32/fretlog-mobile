<p align="center"><img src="docs/banner.svg" alt="Fretlog mobile: your setup diary, at the bench" width="100%"></p>

**Fretlog mobile** is the iOS and Android version of [Fretlog](https://github.com/betray32/fretlog-web), the setup diary for guitars. Log strings, tuning, action, relief and pickup height right where you work, in English, Spanish or Portuguese.

> The app has not been published yet. The [reference](docs/REFERENCE.md#before-publishing) lists what is left.

## Made for the phone

- **Safer storage.** The diary is also saved to a private file inside the app after every change.
- **Easy sharing.** JSON, Excel and PDF exports open in the system share sheet.
- **Native feel.** Haptic feedback, Android back button and room for notches.
- **Private.** Your data stays on the device unless you share it.

## Get started

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
npm install
npm run build
npm run serve
```

Then open <http://127.0.0.1:5190> to try it in a browser, without the native features.

| Command | Result |
| --- | --- |
| `npm run sync` | Copies `www/` into the native projects |
| `npm run android` | Opens the project in Android Studio |
| `npm run ios` | Opens the project in Xcode (on a Mac) |
| `npm run icons` | Regenerates icons and splash screens |

## Learn more

The app is built with [Capacitor 7](https://capacitorjs.com) and supports Android 6.0 and iOS 14 or newer. The [reference](docs/REFERENCE.md) covers the project layout, native builds and releases.

Fretlog is not affiliated with any string maker. Brand names belong to their owners.

## License

Released under the [MIT License](LICENSE).
