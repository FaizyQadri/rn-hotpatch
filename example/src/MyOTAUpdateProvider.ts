import {
  getBundleVersion,
  type OtaUpdate,
  type OtaUpdateProvider,
} from 'react-native-reactnativeotaupdater';
import RNFS from 'react-native-fs';
import { Platform } from 'react-native';
import { version } from '../package.json';
import CryptoJS from 'crypto-js';
import { unzip } from 'react-native-zip-archive';

export default class MyOTAUpdateProvider implements OtaUpdateProvider {
  isUserApplicableForUpdate(): boolean {
    return true;
  }

  async getOtaUpdate(): Promise<OtaUpdate | null> {
    try {
      const bundleInfo: BundleInfo | null = await this.getUpdate();
      if (bundleInfo === null) {
        console.log(bundleInfo, '21');
        return null;
      }
      const currentBundleVersion = getBundleVersion();
      if (
        currentBundleVersion !== null &&
        currentBundleVersion >= bundleInfo.bundle_version
      ) {
        return null;
      }
      console.log(currentBundleVersion, 'currentBundleVersion');
      let compressBundlePath = '';
      if (Platform.OS === 'android') {
        compressBundlePath = RNFS.DocumentDirectoryPath + '/index.bundle.zip';
      } else if (Platform.OS === 'ios') {
        compressBundlePath = RNFS.DocumentDirectoryPath + '/main.jsbundle.zip';
      }
      console.log('BhimReactNativeOt Download Start');
      const file = RNFS.downloadFile({
        connectionTimeout: 40000,
        readTimeout: 40000,
        backgroundTimeout: 40000,
        fromUrl: bundleInfo.bundle_url,
        toFile: compressBundlePath,
      });
      const isFileDownloadSuccess = (await file.promise).statusCode === 200;
      console.log('OTA Download Complete', isFileDownloadSuccess);
      if (!isFileDownloadSuccess) {
        return null;
      }
      //   const fileHash = await this.getBundleHash(compressBundlePath);
      //   if (fileHash === null) {
      //     console.log('Compute File Hash Failed');
      //     return null;
      //   }
      //   if (fileHash !== bundleInfo.bundle_hash) {
      //     console.log('Compute File Hash mismatch');
      //     return null;
      //   }
      const decompressBundlePath = await this.getDecompressedBundlePath(
        compressBundlePath
      );
      if (decompressBundlePath === null) {
        console.log('decompress Bundle failed');
        return null;
      }
      const bundleFileName = bundleInfo.bundle_url
        .split('/')
        .at(-1)
        ?.replace('.zip', '');
      const update: OtaUpdate = {
        bundleVersion: bundleInfo.bundle_version,
        bundlePath: decompressBundlePath + `/${bundleFileName}`,
      };
      return update;
    } catch (error: any) {
      console.log('OTA Download Faile', error);
    }
    return null;
  }

  async getUpdate(): Promise<BundleInfo | null> {
    try {
      const response = await fetch('http://192.168.0.119:8080/ota.json');
      console.log(response, 'response');

      if (!response.ok) throw new Error('Failed to fetch OTA config');

      const updates: OTAConfig = await response.json();

      if (Platform.OS !== 'android' && Platform.OS !== 'ios') {
        return null;
      }

      const PlatformUpdates = updates[Platform.OS as 'android' | 'ios'];
      console.log(PlatformUpdates, 'platform');

      return PlatformUpdates?.[version]?.[0] ?? null;
    } catch (error: any) {
      console.error('Error fetching OTA update', error);
      return null;
    }
  }

  async getBundleHash(bundlePath: string) {
    try {
      const fileData = await RNFS.readFile(bundlePath, 'base64');
      const hash = CryptoJS.SHA256(
        CryptoJS.enc.Base64.parse(fileData)
      ).toString();
      console.log('Hash For', bundlePath, hash);
      return hash;
    } catch (error) {
      console.error('Failed to get hash of bundle path', error);
      return null;
    }
  }

  async getDecompressedBundlePath(
    compressBundlePath: string
  ): Promise<string | null> {
    try {
      return await unzip(compressBundlePath, RNFS.DocumentDirectoryPath);
    } catch (error) {
      console.error('Failed to Unzip', error);
      return null;
    }
  }
}

interface OTAConfig {
  android: PlatformBundles;
  ios: PlatformBundles;
}

interface PlatformBundles {
  [appversion: string]: BundleInfo[];
}

interface BundleInfo {
  bundle_version: string;
  bundle_url: string;
  bundle_hash: string;
}
