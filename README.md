# ngxToastIt

ngxToastIt is a simple and lightweight Angular module providing Toasts for your application.
Designed by hand. Version 2.x targets Angular 22.3+ and ngx-injector 1.x.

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

### Angular 22 development and compatibility

Use Node 24 (>=24.15) and TypeScript 6.0. Version 2.x targets Angular 22.3+ and uses the published @hangar42/ngx-injector 1.x as a normal semver peer. The workspace pins the tested registry release 1.0.0.

Verification: `npm ci --ignore-scripts`, `npm run build`, `npm test -- --coverage`, `bash scripts/verify-packed-consumer.sh`, `npm audit`. The independent consumer installs the packed toast tarball and the registry injector, without workspace paths.

The existing public Toast/ToastConfig models, enum values, ToastItService method signatures and writable RxJS subjects remain available. Existing deleteToast/resetToasts no-op semantics remain unchanged.
