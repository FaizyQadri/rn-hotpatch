import Reactnativeotaupdater from './NativeReactnativeotaupdater';
import type { OtaUpdateProvider, OtaUpdate } from './OtaUpdateProvider';

let otaUpdateProvider: OtaUpdateProvider | null = null;

export function multiply(a: number, b: number): number {
  return Reactnativeotaupdater.multiply(a, b);
}

export function init(provider: OtaUpdateProvider): void {
  otaUpdateProvider = provider;
}

export async function applyOTAIfApplicable(): Promise<void> {
  if (!otaUpdateProvider) {
    return;
  }

  if (!otaUpdateProvider.isUserApplicableForUpdate()) {
    return;
  }

  const otaUpdate = await otaUpdateProvider.getOtaUpdate();
  if (!otaUpdate) {
    return;
  }

  Reactnativeotaupdater.setUpdate(
    otaUpdate.bundleVersion,
    otaUpdate.bundlePath
  );
}

export function rollBackToDefaultBundle(): void {
  Reactnativeotaupdater.rollBackToDefaultBundle();
}

export function getBundleVersion(): string | null {
  return Reactnativeotaupdater.getBundleVersion();
}

export type { OtaUpdateProvider, OtaUpdate };
