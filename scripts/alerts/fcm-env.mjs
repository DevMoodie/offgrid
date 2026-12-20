#!/usr/bin/env node
// Prints the EXPO_PUBLIC_FCM_* variables an Android build needs for alert push (modules/offgrid-push), from the Firebase
// client config kept outside the repo. The values are public by design (they ship in the APK, and the API key is
// restricted to Firebase's APIs), but they stay out of the public repo so secret scanners don't flag them.
//
//   eval "$(node scripts/alerts/fcm-env.mjs)"   # before `./gradlew bundleRelease` / `assembleRelease`
//
// Reads the google-services.json the Firebase console hands out (or a flat {projectId, projectNumber, appId, apiKey}).
//
// Without them the Android build still works: it just doesn't register for push and keeps the background check.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';

const path = process.env.FCM_CLIENT_CONFIG ?? `${homedir()}/.offgrid/secrets/google-services.json`;
const raw = JSON.parse(readFileSync(path, 'utf8'));
// ponytail: takes the file's first Android app; pick by package name if the project ever holds more than one.
const app = raw.client?.[0];
const c = raw.project_info
  ? {
      projectId: raw.project_info.project_id,
      projectNumber: raw.project_info.project_number,
      appId: app?.client_info?.mobilesdk_app_id,
      apiKey: app?.api_key?.[0]?.current_key,
    }
  : raw;
const vars = {
  EXPO_PUBLIC_FCM_PROJECT_ID: c.projectId,
  EXPO_PUBLIC_FCM_PROJECT_NUMBER: c.projectNumber,
  EXPO_PUBLIC_FCM_APP_ID: c.appId,
  EXPO_PUBLIC_FCM_API_KEY: c.apiKey,
};
for (const [k, v] of Object.entries(vars)) {
  if (!v) throw new Error(`${k}: missing in ${path}`);
  console.log(`export ${k}='${String(v).replace(/'/g, '')}'`);
}
