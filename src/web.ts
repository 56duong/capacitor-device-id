import { WebPlugin } from '@capacitor/core';

import type { DeviceIdPlugin, DeviceIdResult, ScanUsbResult, ShowSecondScreenOptions, ShowSecondScreenResult, UsbDeviceInfoResult } from './definitions';

export class DeviceIdWeb extends WebPlugin implements DeviceIdPlugin {

  async getDeviceId(): Promise<DeviceIdResult> {
    throw new Error('getDeviceId is not supported on web');
  }

  async setKeyboardEnabled(): Promise<void> {
    throw new Error('setKeyboardEnabled is not supported on web');
  }

  async showFloatingButton(): Promise<void> {
    throw new Error('showFloatingButton is not supported on web');
  }

  async openWifiSettings(): Promise<void> {
    throw new Error('openWifiSettings is not supported on web');
  }

  async setBluetoothEnabled(): Promise<void> {
    throw new Error('setBluetoothEnabled is not supported on web');
  }

  async openTeamViewer(): Promise<void> {
    throw new Error('openTeamViewer is not supported on web');
  }

  scanUsb(): Promise<ScanUsbResult> {
    throw new Error('scanUsb is not supported on web');
  }

  async listFiles(): Promise<any> {
    throw new Error('listFiles is not supported on web');
  }

  async readUsbFile(): Promise<any> {
    throw new Error('readUsbFile is not supported on web');
  }

  async getUsbDeviceInfo(_options: {path: string;}): Promise<UsbDeviceInfoResult> {
    throw new Error('getUsbDeviceInfo is not supported on web');
  }

  async scanNetworkPrinters(): Promise<any> {
    throw new Error('scanNetworkPrinters is not supported on web');
  }

  async showSecondScreen(_options?: ShowSecondScreenOptions): Promise<ShowSecondScreenResult> {
    throw new Error('showSecondScreen is not supported on web');
  }

  async hideSecondScreen(): Promise<void> {
    throw new Error('hideSecondScreen is not supported on web');
  }

  async updateSecondScreen(_options: {
    data: any;
  }): Promise<void> {
    throw new Error('updateSecondScreen is not supported on web');
  }

}