import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  multiply(a: number, b: number): number;
  setUpdate(bundleVersion: string, bundlePath: string): void;
  rollBackToDefaultBundle(): void;
  getBundleVersion(): string | null;
}

export default TurboModuleRegistry.getEnforcing<Spec>('Reactnativeotaupdater');
