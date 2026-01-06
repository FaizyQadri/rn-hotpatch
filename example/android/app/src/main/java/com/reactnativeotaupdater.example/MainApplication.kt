package reactnativeotaupdater.example

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.facebook.react.defaults.DefaultReactNativeHost
import com.reactnativeotaupdater.ReactnativeotaupdaterModule

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList = PackageList(this).packages,
      // Parameter name must be jsBundleFilePath
      jsBundleFilePath = ReactnativeotaupdaterModule.getJSBundle(this)
    )
  }

  override val reactNativeHost = object : DefaultReactNativeHost(this) {
    override fun getPackages() = PackageList(this).packages

    override fun getJSMainModuleName() = "index"

    override fun getUseDeveloperSupport() = com.facebook.react.BuildConfig.DEBUG

    // Still include this for backward compatibility
    override fun getJSBundleFile(): String? =
      ReactnativeotaupdaterModule.getJSBundle(this@MainApplication) ?: super.getJSBundleFile()
  }

  override fun onCreate() {
    super.onCreate()
    loadReactNative(this)
  }
}
