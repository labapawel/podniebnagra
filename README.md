# Podniebnagra

Originally generated with Angular CLI 7.3.0; migrated to Angular 21.2.27 and CLI/build 21.2.33 for security fixes, including router advisories GHSA-ff3f-86qr-9cv3 and GHSA-62vg-58rm-qff7.

## Requirements and installation

Use Node.js 20.19+, 22.12+, or 24.x (within those major versions), with npm. Node 24 is recommended. Run `npm ci` to install the committed lockfile. TypeScript 5.9 is required by Angular 21. See the [Angular compatibility table](https://angular.dev/reference/versions).

The app retains NgModules and explicitly enables Zone.js change detection. Components explicitly set `standalone: false`. The build uses the supported application builder and modern browser targets; Internet Explorer support and core-js 2 have been removed. Moment is imported as a module rather than also loaded as a global script.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `npm run build` for a production build. Deploy the contents of `dist/podniebnagra/browser/` (the application builder adds the `browser` subdirectory). Use `npm run build -- --configuration development` for a development build. The old `--prod` flag is no longer supported.

## Running unit tests

Run `npm test` for a single run of the retained component tests using Angular's Vitest runner and jsdom. Run `npm test -- --watch` for watch mode. The former welcome-page assertions now check the actual game UI. HTTP requests are mocked in component tests.

## Running end-to-end tests

The obsolete Protractor runner and its dependency tree were removed during the security migration. The old `e2e/` files are retained as historical references; they assert the removed Angular welcome page and are not an executable test suite. There is currently no browser end-to-end runner. The old `ng e2e` and `ng lint` commands are unavailable; TSLint/codelyzer are also retired. Karma configuration and its webpack test bootstrap are retained only as historical references and are not used by Vitest.

## Dependency security validation

Run `npm audit` and `npm ls node-forge compression @angular/router tar --all`. Removing the legacy builders, Karma and Protractor eliminates their obsolete dependency paths, including bundled `fsevents` tar. Do not override the router independently of the Angular framework: all Angular framework packages must remain on matching patched versions.

The modern CLI's npm tooling still requests tar 7, so `overrides.tar` requires patched tar `^8.1.8`. The lockfile resolves tar 8.1.8; modern fsevents 2 has no bundled tar. node-forge and compression are absent from this dependency tree. Targeted npm audit validation on 2026-12-14 found no advisories for these four packages; the full development dependency audit still has 21 other findings (4 high, 14 moderate, 3 low).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
# podniebnagra
