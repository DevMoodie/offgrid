// Whether this build offers health features: medical and first-aid archives, the first-aid shortcut,
// health answers from the assistant and the plan's health card. On for both platforms: Offgrid's Google
// Play account is an organization's, the only kind allowed to distribute medical apps, and its Health
// apps declaration lists them (docs/ANDROID_PLAY.md).
//
// Fixed at build time on purpose: Play forbids turning on features after review that the app's
// declarations don't list. False makes the build without them that a personal account would need.
export const HEALTH_FEATURES = true as boolean;
