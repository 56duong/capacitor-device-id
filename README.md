# capacitor-device-id

A Capacitor plugin to retrieve device id information.

## Install

### Latest Version

```bash
npm install https://github.com/56duong/capacitor-device-id
npx cap sync
```

### Specific Version (v0.0.1)

```bash
npm install https://github.com/56duong/capacitor-device-id#v0.0.1
npx cap sync
```

## Example Usage

```typescript
import { DeviceId, DeviceIdResult } from 'capacitor-device-id';

async function getDeviceInfo() {
  try {
    const result = await DeviceId.getDeviceId();
    console.log(result); // {"uniqueId":"505e998085b8cc91","manufacturer":"samsung","model":"SM-G570Y","osVersion":"8.0.0"}
  } catch (err) {
    console.error('Error getting device info:', err);
  }
}
```

## API

<docgen-index>

* [`addListener('appClose', ...)`](#addlistenerappclose-)
* [`addListener('appStart', ...)`](#addlistenerappstart-)
* [`getDeviceId()`](#getdeviceid)
* [`setKeyboardEnabled(...)`](#setkeyboardenabled)
* [`showFloatingButton()`](#showfloatingbutton)
* [`openWifiSettings()`](#openwifisettings)
* [`setBluetoothEnabled(...)`](#setbluetoothenabled)
* [`openTeamViewer()`](#openteamviewer)
* [`scanUsb()`](#scanusb)
* [`addListener('usbAttached', ...)`](#addlistenerusbattached-)
* [`addListener('usbDetached', ...)`](#addlistenerusbdetached-)
* [`listFiles(...)`](#listfiles)
* [`readUsbFile(...)`](#readusbfile)
* [`getUsbDeviceInfo(...)`](#getusbdeviceinfo)
* [`scanNetworkPrinters(...)`](#scannetworkprinters)
* [`showSecondScreen(...)`](#showsecondscreen)
* [`hideSecondScreen(...)`](#hidesecondscreen)
* [`updateSecondScreen(...)`](#updatesecondscreen)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### addListener('appClose', ...)

```typescript
addListener(eventName: 'appClose', listenerFunc: () => void) => Promise<any>
```

App stopped (e.g. Home button, or another screen opened over the app)

| Param              | Type                       |
| ------------------ | -------------------------- |
| **`eventName`**    | <code>'appClose'</code>    |
| **`listenerFunc`** | <code>() =&gt; void</code> |

**Returns:** <code>Promise&lt;any&gt;</code>

--------------------


### addListener('appStart', ...)

```typescript
addListener(eventName: 'appStart', listenerFunc: () => void) => Promise<any>
```

App started or came back to the foreground

| Param              | Type                       |
| ------------------ | -------------------------- |
| **`eventName`**    | <code>'appStart'</code>    |
| **`listenerFunc`** | <code>() =&gt; void</code> |

**Returns:** <code>Promise&lt;any&gt;</code>

--------------------


### getDeviceId()

```typescript
getDeviceId() => Promise<DeviceIdResult>
```

Get device ID and information

**Returns:** <code>Promise&lt;<a href="#deviceidresult">DeviceIdResult</a>&gt;</code>

--------------------


### setKeyboardEnabled(...)

```typescript
setKeyboardEnabled(options: { enabled: boolean; }) => Promise<void>
```

Show or hide the keyboard

| Param         | Type                               | Description                                               |
| ------------- | ---------------------------------- | --------------------------------------------------------- |
| **`options`** | <code>{ enabled: boolean; }</code> | : boolean } - true to show the keyboard, false to hide it |

--------------------


### showFloatingButton()

```typescript
showFloatingButton() => Promise<void>
```

Show floating overlay back button

--------------------


### openWifiSettings()

```typescript
openWifiSettings() => Promise<void>
```

Open Android Wi-Fi settings

--------------------


### setBluetoothEnabled(...)

```typescript
setBluetoothEnabled(options: { enabled: boolean; }) => Promise<void>
```

Toggle Bluetooth on/off

| Param         | Type                               |
| ------------- | ---------------------------------- |
| **`options`** | <code>{ enabled: boolean; }</code> |

--------------------


### openTeamViewer()

```typescript
openTeamViewer() => Promise<void>
```

Open TeamViewer QuickSupport

--------------------


### scanUsb()

```typescript
scanUsb() => Promise<ScanUsbResult>
```

Scan connected USB storage devices

**Returns:** <code>Promise&lt;<a href="#scanusbresult">ScanUsbResult</a>&gt;</code>

--------------------


### addListener('usbAttached', ...)

```typescript
addListener(eventName: 'usbAttached', listenerFunc: (data: ScanUsbResult) => void) => Promise<any>
```

USB attached event

| Param              | Type                                                                       |
| ------------------ | -------------------------------------------------------------------------- |
| **`eventName`**    | <code>'usbAttached'</code>                                                 |
| **`listenerFunc`** | <code>(data: <a href="#scanusbresult">ScanUsbResult</a>) =&gt; void</code> |

**Returns:** <code>Promise&lt;any&gt;</code>

--------------------


### addListener('usbDetached', ...)

```typescript
addListener(eventName: 'usbDetached', listenerFunc: () => void) => Promise<any>
```

USB detached event

| Param              | Type                       |
| ------------------ | -------------------------- |
| **`eventName`**    | <code>'usbDetached'</code> |
| **`listenerFunc`** | <code>() =&gt; void</code> |

**Returns:** <code>Promise&lt;any&gt;</code>

--------------------


### listFiles(...)

```typescript
listFiles(options: { path: string; }) => Promise<ListFilesResult>
```

List files/folders inside a directory

| Param         | Type                           |
| ------------- | ------------------------------ |
| **`options`** | <code>{ path: string; }</code> |

**Returns:** <code>Promise&lt;<a href="#listfilesresult">ListFilesResult</a>&gt;</code>

--------------------


### readUsbFile(...)

```typescript
readUsbFile(options: { path: string; }) => Promise<ReadUsbFileResult>
```

Read a file from USB storage

| Param         | Type                           |
| ------------- | ------------------------------ |
| **`options`** | <code>{ path: string; }</code> |

**Returns:** <code>Promise&lt;<a href="#readusbfileresult">ReadUsbFileResult</a>&gt;</code>

--------------------


### getUsbDeviceInfo(...)

```typescript
getUsbDeviceInfo(options: { path: string; }) => Promise<UsbDeviceInfoResult>
```

Get information about a connected USB device.

| Param         | Type                           |
| ------------- | ------------------------------ |
| **`options`** | <code>{ path: string; }</code> |

**Returns:** <code>Promise&lt;<a href="#usbdeviceinforesult">UsbDeviceInfoResult</a>&gt;</code>

--------------------


### scanNetworkPrinters(...)

```typescript
scanNetworkPrinters(options?: ScanNetworkPrintersOptions | undefined) => Promise<ScanNetworkPrintersResult>
```

Scan the local WiFi subnet for ESC/POS printers listening on port 9100.
Scans all 254 IPs in parallel — typically completes in 2–5 seconds.

| Param         | Type                                                                              |
| ------------- | --------------------------------------------------------------------------------- |
| **`options`** | <code><a href="#scannetworkprintersoptions">ScanNetworkPrintersOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#scannetworkprintersresult">ScanNetworkPrintersResult</a>&gt;</code>

--------------------


### showSecondScreen(...)

```typescript
showSecondScreen(options?: ShowSecondScreenOptions | undefined) => Promise<ShowSecondScreenResult>
```

Shows Screen 2 on the secondary Android display.

The native plugin finds the available secondary display and opens a separate WebView on it.
The WebView loads `options.path` from the app's own web assets (same origin as Screen 1, so
localStorage is shared). Use a lightweight static page, not the Angular app, to keep it cheap.

Screen 2 contract (names are fixed, the native plugin calls them):
  - `window.secondScreenReady()`
      Implement it on the page. Native polls until it exists (about 10 seconds), then calls it once
      and fades Screen 2 in.
  - `window.updateSecondScreen(data)`
      Implement it on the page. See `updateSecondScreen()`.
  - `window.SecondScreenBridge.isSecondScreen()`
      Injected by native into Screen 2 only. Useful if the page is a full app that must tell which
      screen it is on.

Rejects if the device has no secondary presentation display, or if `path` is invalid.

| Param         | Type                                                                        |
| ------------- | --------------------------------------------------------------------------- |
| **`options`** | <code><a href="#showsecondscreenoptions">ShowSecondScreenOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#showsecondscreenresult">ShowSecondScreenResult</a>&gt;</code>

--------------------


### hideSecondScreen(...)

```typescript
hideSecondScreen(options?: { overlay?: boolean | undefined; } | undefined) => Promise<void>
```

Hides Screen 2 from the secondary Android display.

The native plugin closes Screen 2 and destroys its WebView.

Flow:
  Screen 1 -&gt; Native Plugin -&gt; Screen 2 WebView -&gt; Closed

| Param         | Type                                |
| ------------- | ----------------------------------- |
| **`options`** | <code>{ overlay?: boolean; }</code> |

--------------------


### updateSecondScreen(...)

```typescript
updateSecondScreen(options: { data: any; }) => Promise<void>
```

Updates Screen 2.

The native plugin sends the data to Screen 2, where it is received by `window.updateSecondScreen(data)`.

Implement `window.updateSecondScreen(data)` on Screen 2
to receive data from Screen 1.

Flow:
  Screen 1 -&gt; Native Plugin -&gt; Screen 2 WebView -&gt; window.updateSecondScreen(data)

Screen 1 and Screen 2 use separate WebViews, so data must
pass through the native plugin. The native plugin only acts
as a bridge.

| Param         | Type                        |
| ------------- | --------------------------- |
| **`options`** | <code>{ data: any; }</code> |

--------------------


### Interfaces


#### DeviceIdResult

| Prop               | Type                |
| ------------------ | ------------------- |
| **`uniqueId`**     | <code>string</code> |
| **`manufacturer`** | <code>string</code> |
| **`model`**        | <code>string</code> |
| **`osVersion`**    | <code>string</code> |


#### ScanUsbResult

| Prop          | Type                     |
| ------------- | ------------------------ |
| **`devices`** | <code>UsbDevice[]</code> |


#### UsbDevice

| Prop       | Type                |
| ---------- | ------------------- |
| **`path`** | <code>string</code> |
| **`name`** | <code>string</code> |


#### ListFilesResult

| Prop        | Type                   |
| ----------- | ---------------------- |
| **`files`** | <code>UsbFile[]</code> |


#### UsbFile

| Prop              | Type                 |
| ----------------- | -------------------- |
| **`name`**        | <code>string</code>  |
| **`path`**        | <code>string</code>  |
| **`isDirectory`** | <code>boolean</code> |
| **`size`**        | <code>number</code>  |


#### ReadUsbFileResult

| Prop       | Type                |
| ---------- | ------------------- |
| **`data`** | <code>string</code> |
| **`name`** | <code>string</code> |
| **`path`** | <code>string</code> |


#### UsbDeviceInfoResult

| Prop                   | Type                        | Description                                 |
| ---------------------- | --------------------------- | ------------------------------------------- |
| **`deviceName`**       | <code>string</code>         | Current USB device path                     |
| **`deviceId`**         | <code>number</code>         | Android-assigned device ID                  |
| **`vendorId`**         | <code>number</code>         | USB Vendor ID                               |
| **`productId`**        | <code>number</code>         | USB Product ID                              |
| **`deviceClass`**      | <code>number</code>         | USB device class                            |
| **`deviceSubclass`**   | <code>number</code>         | USB device subclass                         |
| **`deviceProtocol`**   | <code>number</code>         | USB device protocol                         |
| **`hasPermission`**    | <code>boolean</code>        | Whether the app has USB permission          |
| **`productName`**      | <code>string \| null</code> | USB product/model name; null if unavailable |
| **`manufacturerName`** | <code>string \| null</code> | Manufacturer name; null if unavailable      |
| **`serialNumber`**     | <code>string \| null</code> | Device serial number; null if unavailable   |


#### ScanNetworkPrintersResult

| Prop           | Type                         | Description                               |
| -------------- | ---------------------------- | ----------------------------------------- |
| **`printers`** | <code>PrinterDevice[]</code> | Printers found on the network             |
| **`subnet`**   | <code>string</code>          | Subnet that was scanned, e.g. "192.168.1" |


#### PrinterDevice

| Prop       | Type                | Description                                                 |
| ---------- | ------------------- | ----------------------------------------------------------- |
| **`ip`**   | <code>string</code> | IPv4 address of the discovered printer                      |
| **`port`** | <code>number</code> | Port that responded (matches the probed port, default 9100) |


#### ScanNetworkPrintersOptions

| Prop                   | Type                | Description                                                                                                                   |
| ---------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **`timeoutMs`**        | <code>number</code> | Max milliseconds to wait for the full scan to complete. Default: 10000 (10 seconds)                                           |
| **`connectTimeoutMs`** | <code>number</code> | TCP connect timeout per IP in milliseconds. Lower = faster scan, but may miss slow routers. Default: 300                      |
| **`port`**             | <code>number</code> | Port to probe. Default: 9100 (RAW/JetDirect — standard for ESC/POS printers). Change to 515 for LPD or 631 for IPP if needed. |


#### ShowSecondScreenResult

| Prop            | Type                |
| --------------- | ------------------- |
| **`displayId`** | <code>number</code> |


#### ShowSecondScreenOptions

| Prop          | Type                 | Description                                                                                                                                                          | Default                                         |
| ------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **`path`**    | <code>string</code>  | Page to load on Screen 2, relative to the app root (same origin as Screen 1). Must start with "/". Query strings are allowed, "//", ".." and full URLs are rejected. | <code>"/assets/secondary/secondary.html"</code> |
| **`overlay`** | <code>boolean</code> |                                                                                                                                                                      |                                                 |

</docgen-api>
