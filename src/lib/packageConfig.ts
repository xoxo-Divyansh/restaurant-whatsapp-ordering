import { activePackage, packages, type PackageKey } from "@/config/packages";

export function getPackageConfig(packageKey: PackageKey = activePackage.key) {
  return packages[packageKey];
}

export function isFeatureEnabled(
  feature: keyof typeof activePackage.features,
  packageKey: PackageKey = activePackage.key,
) {
  return packages[packageKey].features[feature];
}

