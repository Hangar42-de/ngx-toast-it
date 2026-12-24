# ngxToastIt

ngxToastIt is a simple and lightweight Angular module providing Toasts for your application.
Designed by hand. This migration branch targets Angular 22.3+; npm latest remains the legacy 1.x release.

**Just have a look at the [Demo](https://hangar42-de.github.io/ngx-toast-it/)**

![toast examples](https://github.com/Hangar42-de/ngx-toast-it/blob/master/src/assets/toast-preview.png)

## Installation

##### Install via [NPM](http://www.npmjs.org):
  ```bash
  npm install @hangar42/ngx-toast-it
  ```
  or manually [download](https://github.com/Hangar42-de/ngx-toast-it/archive/master.zip) it.

## Usage

##### 1. Include ngxToastIt as a dependency in your desired module:
  ```javascript
  import {ToastItModule} from '@hangar42/ngx-toast-it';
  ...
  imports: [
    ToastItModule,
    ...
   ]
  ```

##### 2. Inject ToastItService in any class of the module:
  ```javascript
  constructor(private toastItService: ToastItService){}
  ```

##### 3. (Optional) Setup Config
 ```javascript
  import {ToastConfig, ToastPosition} from '@hangar42/ngx-toast-it';
  ...
  public toastConfig: ToastConfig = {
      position: ToastPosition.topRight,
      groupingThreshold: 5,
      progressBarEnabled: true
  };
  
  public someFunction(){
    this.toastItService.setConfig(this.toastConfig);
  }
  ```

##### 4. Create and fire Toast
  ```javascript
  import {Toast, ToastType} from '@hangar42/ngx-toast-it';
  ...
  public toast: Toast = {
      type: ToastType.success,
      heading: 'Great',
      subheading: 'You found the Toast Component',
      message: 'Let us know what you like about it',
      timeout: 0
    };
  ...
  public someFunction(){
      this.toastItService.createToast(this.toast);
  }
  ```


## Development

* Clone the repo or [download](https://github.com/Hangar42-de/ngx-toast-it/archive/master.zip) it
* Install dependencies: ``npm ci``
* Run ``npm run build:library``
* Run ``npm start``

## License

GPLv3 [Link](https://github.com/Hangar42-de/ngx-toast-it/blob/master/LICENSE/)

## Maintainers

- [Hangar 42](https://hangar42.de)
- [Dennis Rösner](https://rösner.de)

## npm releases

Work on `dev` and bump the version in `projects/ngx-toast-it/package.json` for a release. A push or merge to `master` builds and packs the library, then publishes a new stable version to npm. An existing version is skipped; a version older than npm's `latest` fails rather than moving the tag backwards. The demo is never published.

Configure the existing `@hangar42/ngx-toast-it` package on npm under **Settings → Trusted Publisher → GitHub Actions**: organization `Hangar42-de`, repository `ngx-toast-it`, workflow filename `publish.yml`, environment blank. Allow **npm publish** for the publisher. The workflow uses a GitHub-hosted runner and OIDC; no `NPM_TOKEN` is needed.

### Development dependency security

The Angular 8 workspace uses a patched `tar` 8.x for build tooling (not a dependency of the published package). Use Node.js 24 and npm 11 for the workspace. The legacy Angular CLI's archive-based dependency management commands (such as `ng add` and `ng update`) are not supported with this toolchain; manage dependencies via npm. This is not a general update of the Angular 8 toolchain.

## Angular 22 migration candidate

This isolated branch intentionally does not publish to npm. Use Node 24 (>=24.15) and TypeScript 6.0. The workspace vendors the exact reviewed, unpublished injector 1.0.0-beta.0 tarball only for reproducible local/CI installs. The library manifest declares the injector as a normal semver peer; it does not bundle the tarball. Replace the workspace file dependency with the registry release before publishing the stable toast 2.x candidate, regenerate the lockfile and rerun all validation.

Verification: `npm ci --ignore-scripts`, `npm run build`, `npm test -- --coverage`, `bash scripts/verify-packed-consumer.sh`, `npm audit`. The latter consumer test installs real tarballs independently from workspace paths.

The existing public Toast/ToastConfig models, enum values, ToastItService method signatures and writable RxJS subjects remain available. Existing deleteToast/resetToasts no-op semantics remain unchanged.

Vendored injector provenance: [draft PR #42](https://github.com/Hangar42-de/ngx-injector/pull/42), candidate content from branch commit 329349391ad4bfa318b397d923f72e91f1a9f919, SHA-256 `60559f2f2b17b9b1bbffbbfb63b9715d5e6f8d6501d2ec04b383991910d28e52`. The npm lockfile also pins its integrity.
