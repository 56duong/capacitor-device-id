export interface DeviceIdPlugin {
    /**
     * App stopped (e.g. Home button, or another screen opened over the app)
     */
    addListener(eventName: 'appClose', listenerFunc: () => void): Promise<any>;
    /**
     * App started or came back to the foreground
     */
    addListener(eventName: 'appStart', listenerFunc: () => void): Promise<any>;
    /**
     * Get device ID and information
     * @returns Promise with device information
     * @example
     * import { DeviceId } from 'capacitor-device-id';
     *
     * DeviceId.getDeviceId().then((result) => {
     *   console.log(result); // {"uniqueId":"505e998085b8cc91","manufacturer":"samsung","model":"SM-G570Y","osVersion":"8.0.0"}
     * }).catch((error) => {
     *   console.error('Error getting device ID:', error);
     * });
     */
    getDeviceId(): Promise<DeviceIdResult>;
    /**
     * Show or hide the keyboard
     * @param options { enabled: boolean } - true to show the keyboard, false to hide it
     * @returns Promise that resolves when the operation is complete
     * @example
     * import { DeviceId } from 'capacitor-device-id';
     * DeviceId.setKeyboardEnabled({ enabled: true }).then(() => {
     *   console.log('Keyboard enabled');
     * }).catch((error) => {
     *   console.error('Error setting keyboard enabled:', error);
     * });
     */
    setKeyboardEnabled(options: {
        enabled: boolean;
    }): Promise<void>;
    /**
     * Show floating overlay back button
     */
    showFloatingButton(): Promise<void>;
    /**
     * Open Android Wi-Fi settings
     */
    openWifiSettings(): Promise<void>;
    /**
     * Toggle Bluetooth on/off
     *
     * @param options.enabled
     * - true: enable Bluetooth
     * - false: disable Bluetooth
     *
     * @example
     * await DeviceId.setBluetoothEnabled({
     *   enabled: true
     * });
     *
     * await DeviceId.setBluetoothEnabled({
     *   enabled: false
     * });
     */
    setBluetoothEnabled(options: {
        enabled: boolean;
    }): Promise<void>;
    /**
     * Open TeamViewer QuickSupport
     */
    openTeamViewer(): Promise<void>;
    /**
     * Scan connected USB storage devices
     */
    scanUsb(): Promise<ScanUsbResult>;
    /**
     * USB attached event
     */
    addListener(eventName: 'usbAttached', listenerFunc: (data: ScanUsbResult) => void): Promise<any>;
    /**
     * USB detached event
     */
    addListener(eventName: 'usbDetached', listenerFunc: () => void): Promise<any>;
    /**
     * List files/folders inside a directory
     *
     * @example
     * const result = await DeviceId.listFiles({
     *   path: '/storage/601B-309F'
     * });
     *
     * console.log(result.files);
     */
    listFiles(options: {
        path: string;
    }): Promise<ListFilesResult>;
    /**
     * Read a file from USB storage
     */
    readUsbFile(options: {
        path: string;
    }): Promise<ReadUsbFileResult>;
    /**
     * Get information about a connected USB device.
     *
     * @param options.path USB device path returned by scanUsb()
     */
    getUsbDeviceInfo(options: {
        path: string;
    }): Promise<UsbDeviceInfoResult>;
    /**
     * Scan the local WiFi subnet for ESC/POS printers listening on port 9100.
     * Scans all 254 IPs in parallel — typically completes in 2–5 seconds.
     *
     * @returns List of discovered printer IPs, the subnet scanned, and a timestamp.
     *
     * @example
     * const result = await DeviceId.scanNetworkPrinters();
     * console.log(result.printers);
     * // [{ ip: "192.168.1.45", port: 9100 }, { ip: "192.168.1.102", port: 9100 }]
     *
     * @example with timeout option
     * const result = await DeviceId.scanNetworkPrinters({ timeoutMs: 5000 });
     */
    scanNetworkPrinters(options?: ScanNetworkPrintersOptions): Promise<ScanNetworkPrintersResult>;
    /**
     * Shows Screen 2 on the secondary Android display.
     *
     * The native plugin finds the available secondary display and opens a separate WebView on it.
     * The WebView loads `options.path` from the app's own web assets (same origin as Screen 1, so
     * localStorage is shared). Use a lightweight static page, not the Angular app, to keep it cheap.
     *
     * Screen 2 contract (names are fixed, the native plugin calls them):
     *   - `window.secondScreenReady()`
     *       Implement it on the page. Native polls until it exists (about 10 seconds), then calls it once
     *       and fades Screen 2 in.
     *   - `window.updateSecondScreen(data)`
     *       Implement it on the page. See `updateSecondScreen()`.
     *   - `window.SecondScreenBridge.isSecondScreen()`
     *       Injected by native into Screen 2 only. Useful if the page is a full app that must tell which
     *       screen it is on.
     *
     * Rejects if the device has no secondary presentation display, or if `path` is invalid.
     *
     * @example
     * const { displayId } = await DeviceId.showSecondScreen();
     * await DeviceId.showSecondScreen({ path: '/assets/secondary/secondary-cafe.html?lang=vi' });
     */
    showSecondScreen(options?: ShowSecondScreenOptions): Promise<ShowSecondScreenResult>;
    /**
     * Hides Screen 2 from the secondary Android display.
     *
     * The native plugin closes Screen 2 and destroys its WebView.
     *
     * Flow:
     *   Screen 1 -> Native Plugin -> Screen 2 WebView -> Closed
     *
     * @example
     * await DeviceId.hideSecondScreen();
     */
    hideSecondScreen(options?: {
        overlay?: boolean;
    }): Promise<void>;
    /**
     * Updates Screen 2.
     *
     * The native plugin sends the data to Screen 2, where it is received by `window.updateSecondScreen(data)`.
     *
     * Implement `window.updateSecondScreen(data)` on Screen 2
     * to receive data from Screen 1.
     *
     * Flow:
     *   Screen 1 -> Native Plugin -> Screen 2 WebView -> window.updateSecondScreen(data)
     *
     * Screen 1 and Screen 2 use separate WebViews, so data must
     * pass through the native plugin. The native plugin only acts
     * as a bridge.
     *
     * @example
     * await DeviceId.updateSecondScreen({ data: currentInvoice });
     */
    updateSecondScreen(options: {
        data: any;
    }): Promise<void>;
}
export interface DeviceIdResult {
    uniqueId: string;
    manufacturer: string;
    model: string;
    osVersion: string;
}
export interface UsbFile {
    name: string;
    path: string;
    isDirectory: boolean;
    size: number;
}
export interface UsbDevice {
    path: string;
    name: string;
}
export interface ScanUsbResult {
    devices: UsbDevice[];
}
export interface ListFilesResult {
    files: UsbFile[];
}
export interface ReadUsbFileResult {
    data: string;
    name: string;
    path: string;
}
export interface ScanNetworkPrintersOptions {
    /**
     * Max milliseconds to wait for the full scan to complete.
     * Default: 10000 (10 seconds)
     */
    timeoutMs?: number;
    /**
     * TCP connect timeout per IP in milliseconds.
     * Lower = faster scan, but may miss slow routers.
     * Default: 300
     */
    connectTimeoutMs?: number;
    /**
     * Port to probe. Default: 9100 (RAW/JetDirect — standard for ESC/POS printers).
     * Change to 515 for LPD or 631 for IPP if needed.
     */
    port?: number;
}
export interface PrinterDevice {
    /** IPv4 address of the discovered printer */
    ip: string;
    /** Port that responded (matches the probed port, default 9100) */
    port: number;
}
export interface ScanNetworkPrintersResult {
    /** Printers found on the network */
    printers: PrinterDevice[];
    /** Subnet that was scanned, e.g. "192.168.1" */
    subnet: string;
}
export interface ShowSecondScreenOptions {
    /**
     * Page to load on Screen 2, relative to the app root (same origin as Screen 1).
     * Must start with "/". Query strings are allowed, "//", ".." and full URLs are rejected.
     * @default "/assets/secondary/secondary.html"
     */
    path?: string;
    overlay?: boolean;
}
export interface ShowSecondScreenResult {
    displayId: number;
}
export interface UsbDeviceInfoResult {
    /** Current USB device path */
    deviceName: string;
    /** Android-assigned device ID */
    deviceId: number;
    /** USB Vendor ID */
    vendorId: number;
    /** USB Product ID */
    productId: number;
    /** USB device class */
    deviceClass: number;
    /** USB device subclass */
    deviceSubclass: number;
    /** USB device protocol */
    deviceProtocol: number;
    /** Whether the app has USB permission */
    hasPermission: boolean;
    /** USB product/model name; null if unavailable */
    productName: string | null;
    /** Manufacturer name; null if unavailable */
    manufacturerName: string | null;
    /** Device serial number; null if unavailable */
    serialNumber: string | null;
}
