# Mise & Match: Kitchen Quest — Play Store release guide

## Project release settings

- Play Store title: `Mise & Match: Kitchen Quest` (27 characters)
- Android application ID: `com.sameer447.misematch.kitchenquest` (keep this unchanged after the Play app is created)
- Current version: `1.1.0` / version code `4`
- Target SDK: Android 16 / API 36
- Play upload icon: `docs/store-assets/mise-match-icon.png` (512 × 512 PNG)
- Editable icon artwork: `docs/store-assets/mise-match-icon.svg`
- Play feature graphic: `docs/store-assets/mise-match-feature-graphic.png` (1024 × 500 PNG)
- Editable feature graphic: `docs/store-assets/mise-match-feature-graphic.svg`
- Privacy policy page: `https://sameer447.github.io/ChefsQuest/privacy-policy.html`

## 1. Generate and protect the upload key

From the repository root, create a private upload key. `keytool` prompts for
the passwords and identity fields, so they do not appear in shell history:

```bash
keytool -genkeypair -v \
  -keystore android/app/mise-match-upload-key.keystore \
  -storetype JKS \
  -alias mise-match-upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

Choose strong passwords and keep them in a password manager. Make a secure
offline backup of the `.keystore` file. Verify it with:

```bash
keytool -list -v -keystore android/app/mise-match-upload-key.keystore -alias mise-match-upload
git check-ignore android/app/mise-match-upload-key.keystore
```

The Android signing passwords were removed from the tracked
`android/gradle.properties`. Keep the upload key and passwords private, never
in the repository.

Open your local Gradle properties file:

```bash
mkdir -p ~/.gradle
nano ~/.gradle/gradle.properties
```

Add the following properties there (replace the example values with your real
values). The key path is relative to `android/app`:

```properties
MYAPP_UPLOAD_STORE_FILE=mise-match-upload-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=mise-match-upload
MYAPP_UPLOAD_STORE_PASSWORD=replace-with-your-store-password
MYAPP_UPLOAD_KEY_PASSWORD=replace-with-your-key-password
```

An earlier tracked Android Gradle configuration contained signing credentials.
Do not reuse that keystore or those passwords as the upload key. If the app has
already been enrolled in Play App Signing, request an upload-key reset in Play
Console before switching keys; otherwise, use the newly generated key above.

Enroll in Play App Signing when creating the Play app. Google holds the app-signing key; your private upload key signs the AAB you submit.

## 2. Build the Play App Bundle

From the repository root:

```bash
cd android
./gradlew bundleRelease
```

The file to upload is:

```text
android/app/build/outputs/bundle/release/app-release.aab
```

Do not run `clean`, `run-android`, or another Gradle build at the same time. The Android config currently targets API 36, which meets the current Play submission requirement. Increase `versionCode` for every later upload; keep the same application ID for updates.

## 3. Create or select the Play Console app

1. Sign in to [Google Play Console](https://play.google.com/console/) and finish developer account verification.
2. Create an app using `Mise & Match: Kitchen Quest`, select **Game**, choose the default language and free/paid status, and provide a support email.
3. Use package name `com.sameer447.misematch.kitchenquest`. Play Console will check availability when you create the app. If it is unavailable, choose a new ID before creating the app and update the Gradle namespace/application ID and Kotlin package declarations.
4. Accept Play App Signing and let Google generate the app-signing key unless you have a deliberate existing-key migration plan.

## 4. Complete the store listing and policy declarations

Under **Grow users > Store presence > Main store listing**, add:

- App title: `Mise & Match: Kitchen Quest`
- Short description: `Find ingredients, solve 100 recipe puzzles, and earn stars in your kitchen.`
- Full description:

  ```text
  Step into Mise & Match: Kitchen Quest, a cozy ingredient-finding puzzle.

  Each round gives you a recipe and a 4x4 grid of ingredients mixed with silly distractions. Find the ingredients the recipe needs, avoid mistakes, and finish the challenge to earn stars.

  Cook your way through 100 recipe challenges, from simple snacks to more elaborate dishes. Complete levels to unlock recipe cards and track your kitchen progress.

  WHAT YOU'LL DO
  • Scan each grid for the ingredients a recipe needs
  • Play 100 recipe-themed challenges
  • Avoid distractions and retry a round when needed
  • Earn up to three stars based on your mistakes
  • Unlock recipe cards as you progress
  • Adjust music, sound effects, and haptic feedback in Settings

  Choose a recipe, focus on the ingredients, and see how many stars you can earn.
  ```
- The 512 × 512 PNG app icon at `docs/store-assets/mise-match-icon.png`
- The 1024 × 500 feature graphic at `docs/store-assets/mise-match-feature-graphic.png`
- Current phone screenshots that show real gameplay (not included yet)
- The public privacy policy URL above

Capture 4 real phone screenshots to meet the promotional recommendation shown
in Play Console: home screen, recipe/level selection, ingredient grid gameplay,
and the level-complete screen. Keep each screenshot within the dimensions and
file-size limits shown in the console; do not upload mockups that imply UI or
features the app does not contain. A store video is optional.

Under **Monitor and improve > Policy and programs > App content**, complete the privacy policy, Data safety, ads, target-audience, content-rating, and any other declarations shown for the app. Answer from the actual app behavior and SDKs. If selecting children as a target audience, review Google Play Families requirements before proceeding. Make sure the hosted privacy page uses the new app name and is publicly accessible.

## 5. Test and submit

1. Upload the AAB to **Testing > Internal testing** and install it from the tester opt-in link.
2. Check first launch, navigation icons, sound and haptics, progress persistence, recipe unlocks, share/export, and multiple Android screen sizes.
3. If your Play developer account is a personal account created after November 13, 2023, complete a closed test with at least 12 opted-in testers continuously for 14 days, then apply for production access.
4. Create a production release, upload the same reviewed AAB, add release notes, review Play Console's checks, and submit for review. Use a staged rollout if you want to limit initial exposure.

Google Play can change its review and account requirements. Check the current Play Console dashboard before submission.

## Official references

- [Create and set up your Play Console app](https://support.google.com/googleplay/android-developer/answer/9859152)
- [Use Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756)
- [Testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Android app signing](https://developer.android.com/studio/publish/app-signing)
