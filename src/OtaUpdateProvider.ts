export interface OtaUpdateProvider {
  /**
   * A method to define if check (@link getOtaUpdate) is to be executed.
   * You can use this method to define if a user is supposed to get OTA Updates.
   */
  isUserApplicableForUpdate(): boolean;

  /**
   * A method to define to get the OTA update.
   * @returns null if no OTA update is available.
   */
  getOtaUpdate(): Promise<OtaUpdate | null>;
}

export interface OtaUpdate {
  bundleVersion: string;
  bundlePath: string;
}
