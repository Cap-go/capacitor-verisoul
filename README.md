# @capgo/capacitor-verisoul

Detect fake accounts and fraud in your Capacitor app with Verisoul's native SDKs, and send a session ID to your backend for risk checks.

<a href="https://capgo.app/?ref=plugin_verisoul"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-verisoul" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_verisoul">➡️ Get started for free</a></h2>
  <p>14-day unlimited free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_verisoul) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-verisoul` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-verisoul to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_verisoul) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_verisoul)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-verisoul/main/assets/github-social-preview.png" alt="@capgo/capacitor-verisoul for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Setup**: `configure()` with your Verisoul environment and project ID.
- **Sessions**: `getSessionId()` returns the session to verify on your server.
- **Fresh start**: `reinitialize()` resets signal collection and starts a new session.
- **Touch signals**: `recordTouchEvent()` forwards touch events for behavioral analysis on Android. It is a no-op on iOS.
- **Platforms**: iOS and Android. Uses the Verisoul iOS and Android SDKs. Not available on web.

## Compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\*       | v9.\*.\*                | ✅          |
| v8.\*.\*       | v8.\*.\*                | On demand   |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (for example, plugin v9 for Capacitor 9).

## Migrating from v8 to v9

v9 of `@capgo/capacitor-verisoul` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-verisoul@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

## Installation

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-verisoul` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
npm install @capgo/capacitor-verisoul
npx cap sync
```

## iOS setup

Verisoul recommends enabling App Attest for stronger iOS device checks. Add the capability in Xcode and include the entitlement that matches your environment:

```xml
<key>com.apple.developer.devicecheck.appattest-environment</key>
<string>production</string>
```

Use `development` for test builds.

## Android setup

The plugin adds the Verisoul Maven repository and required network permissions. If your app build cannot resolve `ai.verisoul:android`, add this repository to your app root Gradle repositories:

```groovy
maven { url = uri("https://us-central1-maven.pkg.dev/verisoul/android") }
```

## Usage

```ts
import { Verisoul } from '@capgo/capacitor-verisoul';

await Verisoul.configure({
  environment: 'prod',
  projectId: 'YOUR_PROJECT_ID',
});

const { sessionId } = await Verisoul.getSessionId();

await Verisoul.reinitialize();
```

On Android, forward touch events when you need Verisoul touch-signal collection:

```ts
await Verisoul.recordTouchEvent({
  x: 120,
  y: 240,
  action: 'down',
});
```

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Related & complementary Capgo plugins

- [`@capgo/capacitor-app-attest`](https://github.com/Cap-go/capacitor-app-attest) ([docs](https://capgo.app/docs/plugins/app-attest/)) — Verisoul managed behavioral & device fraud-prevention sessions. Turnkey third-party fraud platform alternative to rolling your own backend verification with `capacitor-app-attest`.

<!-- capgo-related-plugins:end -->

## API

<docgen-index>

* [`configure(...)`](#configure)
* [`getSessionId()`](#getsessionid)
* [`reinitialize()`](#reinitialize)
* [`recordTouchEvent(...)`](#recordtouchevent)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)
* [Type Aliases](#type-aliases)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### configure(...)

```typescript
configure(options: ConfigureOptions) => Promise<void>
```

Initialize Verisoul. Call this once, early in app startup.

| Param         | Type                                                          |
| ------------- | ------------------------------------------------------------- |
| **`options`** | <code><a href="#configureoptions">ConfigureOptions</a></code> |

--------------------


### getSessionId()

```typescript
getSessionId() => Promise<SessionIdResult>
```

Return the current Verisoul session identifier.

The value may take a few seconds to become available after `configure()`.

**Returns:** <code>Promise&lt;<a href="#sessionidresult">SessionIdResult</a>&gt;</code>

--------------------


### reinitialize()

```typescript
reinitialize() => Promise<void>
```

Reset Verisoul signal collection and create a fresh session.

Use this when account context changes, for example after logout/login.

--------------------


### recordTouchEvent(...)

```typescript
recordTouchEvent(options: RecordTouchEventOptions) => Promise<void>
```

Forward a touch event to Verisoul.

Android uses this for bot-detection touch signals. iOS resolves without
work because the iOS SDK does not expose a matching public API.

| Param         | Type                                                                        |
| ------------- | --------------------------------------------------------------------------- |
| **`options`** | <code><a href="#recordtoucheventoptions">RecordTouchEventOptions</a></code> |

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version.

On web, resolves with `{ version: 'web' }`.

On a native binary built before this method existed (9.1.0), the call rejects with
code `UNIMPLEMENTED`: treat that as a plugin version older than 9.1.0.
A binary without this plugin also rejects with `UNIMPLEMENTED`, so check
`Capacitor.isPluginAvailable('Verisoul')` first: when it returns `false`, the
binary has no plugin version and every Verisoul method fails.

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

**Since:** 9.1.0

--------------------


### Interfaces


#### ConfigureOptions

| Prop              | Type                                                                | Description                                                                                                |
| ----------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **`environment`** | <code><a href="#verisoulenvironment">VerisoulEnvironment</a></code> | Verisoul project environment. Use `prod` or `production` for production traffic and `sandbox` for testing. |
| **`projectId`**   | <code>string</code>                                                 | Verisoul project identifier.                                                                               |


#### SessionIdResult

| Prop            | Type                | Description                                                                                                         |
| --------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **`sessionId`** | <code>string</code> | Verisoul session identifier. Send this value to your backend before calling Verisoul's server-side assessment APIs. |


#### RecordTouchEventOptions

| Prop         | Type                                                                | Description                                                                                                                                                                      |
| ------------ | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`x`**      | <code>number</code>                                                 | Touch X coordinate in view pixels.                                                                                                                                               |
| **`y`**      | <code>number</code>                                                 | Touch Y coordinate in view pixels.                                                                                                                                               |
| **`action`** | <code><a href="#verisoultouchaction">VerisoulTouchAction</a></code> | Touch action. Android forwards this to the native Verisoul SDK. iOS currently ignores this method because the Verisoul iOS SDK does not expose the same public touch-event hook. |


### Type Aliases


#### VerisoulEnvironment

<code>'dev' | 'sandbox' | 'staging' | 'prod' | 'production'</code>


#### VerisoulTouchAction

<code>'down' | 'up' | 'move' | 0 | 1 | 2</code>

</docgen-api>
