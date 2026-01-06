#import "Reactnativeotaupdater.h"
#import "Reactnativeotaupdater-Swift.h" 

@implementation Reactnativeotaupdater

Reactnativeota *otaHandler;

- (NSNumber *)multiply:(double)a b:(double)b {
    NSNumber *result = @(a * b);

    return result;
}

- (void)setUpdate:(NSString *)bundleVersion bundlePath:(NSString *)bundlePath {
    [otaHandler setUpdateWithBundleVersion:bundleVersion bundlePath:bundlePath];
}

- (void)rollBackToDefaultBundle {
    [otaHandler rollBackToDefaultBundle];
}

- (NSString *)getBundleVersion {
    return [otaHandler getBundleVersion];
}

- (NSNumber *)multiply:(double)a b:(double)b {
    return @(a * b);
}

// Static method for AppDelegate to use
+ (NSURL *)getBundleURL {
    NSString *path = [Reactnativeota getJSBundle];
    if (path) {
        return [NSURL fileURLWithPath:path];
    }
    return nil;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params 
{
    return std::make_shared<facebook::react::NativeReactnativeotaupdaterSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"Reactnativeotaupdater";
}

@end
