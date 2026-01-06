package com.reactnativeotaupdater

import android.app.Application
import android.util.Log
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.annotations.ReactModule
import java.io.File

@ReactModule(name = ReactnativeotaupdaterModule.NAME)
class ReactnativeotaupdaterModule(reactContext: ReactApplicationContext) :
  NativeReactnativeotaupdaterSpec(reactContext) {

  private val sharedPreferences =
    ReactNativeOTASharedPreference(reactContext.applicationContext)

  override fun getName(): String {
    return NAME
  }

  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }

  override fun setUpdate(bundleVersion: String?, bundlePath: String?) {
    if(bundlePath == null || bundleVersion == null) {
      return
    }
    val bundleFile = File(bundlePath)
    if(bundleFile.exists().not()) {
      return
    }
    sharedPreferences.setUpdate(bundleVersion,bundlePath)
  }
  
  override fun rollBackToDefaultBundle() {
    val defaultJSBundleFilePath = "index.android.bundle"
    val assetManager = reactApplicationContext.applicationContext.assets
    val files = assetManager.list("") ?: return
    if(defaultJSBundleFilePath !in files) {
      return
    }
    sharedPreferences.clearJSBundlePath()
  }

  override fun getBundleVersion(): String? {
   return sharedPreferences.getBundleVersion()
  }

  companion object {
    const val NAME = "Reactnativeotaupdater"

    fun getJSBundle(context: Application): String? {
      val sharedPreferences = ReactNativeOTASharedPreference(context)
      val bundlePath = sharedPreferences.getBundlePath() ?: return null
      Log.d("Android", "JSBundlePath $bundlePath")
      if (File(bundlePath).exists().not()) {
        return null
      }
      return  bundlePath
    }
  }
}
