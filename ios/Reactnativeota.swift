import Foundation

@objc(Reactnativeota)
public class Reactnativeota: NSObject {

    private let storage = ReactnativeotaStorage()

    @objc
    func setUpdate(bundleVersion: String, bundlePath: String) {
        let fileManager = FileManager.default
        guard fileManager.fileExists(atPath: bundlePath) else {
            return
        }
        storage.setUpdate(bundleVersion: bundleVersion, bundlePath: bundlePath)
    }

    @objc
    func rollBackToDefaultBundle() {
        if let resourcePath = Bundle.main.path(forResource: "main", ofType: "jsbundle"){
            storage.clearJSBundlePath()
        }
    }

    @objc
    func getBundleVersion() -> String? {
        return storage.getBundleVersion()
    }

    public static func getJSBundle() -> String? {
        let storage = ReactnativeotaStorage()
        guard let filePath = storage.getBundlePath(),
              FileManager.default.fileExists(atPath: filePath)
         else {
            return nil
        }
        print("ReactnativeSampleOta: BundlePath \(filePath)")
        return filePath
    }
}