# Android release signing and Play Store build

The React Native display name is **Mise & Match**. The Android application ID is
`com.sameer447.misematch.kitchenquest`; verify that it is available in Play
Console before creating the listing. Once the app exists in Play Console, keep
this ID unchanged for all updates.

For the complete Play listing, policy, testing, and submission checklist, see
[PLAY_STORE_RELEASE_GUIDE.md](PLAY_STORE_RELEASE_GUIDE.md).

## 1. Create a private upload keystore

Use a current JDK with `keytool`. Run this from the repository root. The
command prompts for passwords and certificate details, so passwords are not
saved in shell history:

```bash
keytool -genkeypair -v \
  -keystore android/app/mise-match-upload-key.keystore \
  -storetype JKS \
  -alias mise-match-upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

Choose strong, unique passwords and keep them in a password manager. Make a
secure offline backup of the `.jks` file. Never upload it to GitHub or share it
in a chat. Check the generated key with:

```bash
keytool -list -v -keystore android/app/mise-match-upload-key.keystore -alias mise-match-upload
```

The repository ignores `*.keystore`. Check before committing:

```bash
git check-ignore android/app/mise-match-upload-key.keystore
git status --short
```

## 2. Configure Gradle signing locally

Open the user-level Gradle properties file (it is outside the repository):

```bash
mkdir -p ~/.gradle
nano ~/.gradle/gradle.properties
```

Add these properties, replacing the placeholders with the values you chose.
Do not add them to the repository's `android/gradle.properties`:

```properties
MYAPP_UPLOAD_STORE_FILE=mise-match-upload-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=mise-match-upload
MYAPP_UPLOAD_STORE_PASSWORD=replace-with-your-store-password
MYAPP_UPLOAD_KEY_PASSWORD=replace-with-your-key-password
```

Save and exit (`Ctrl+O`, Enter, `Ctrl+X` in nano). If Gradle cannot find the
keystore using the relative path, set `MYAPP_UPLOAD_STORE_FILE` to its absolute
path, such as `/Users/your-name/.../android/app/mise-match-upload-key.keystore`.

The Android release signing block reads these properties. Keep the upload key
and passwords backed up. For a new Play app, opt into Play App Signing; Google
protects the app-signing key and you retain this upload key to authenticate
uploads. If this app already exists in Play Console, do not replace its upload
key without following Google's upload-key reset process.

An earlier tracked Android Gradle configuration contained signing credentials.
Do not reuse its keystore or passwords. If Play App Signing is already enabled
for this app, request an upload-key reset before changing keys.

## 3. Build and inspect the release bundle

Increment `versionCode` in `android/app/build.gradle` for each upload. From the
repository root:

```bash
cd android
./gradlew bundleRelease
```

Upload this Android App Bundle to Play Console:

```text
android/app/build/outputs/bundle/release/app-release.aab
```

The Play upload should be the signed AAB. Play Console will validate its
signature when you upload it.

## 4. Create the Play Console app and release

1. Sign in at [Google Play Console](https://play.google.com/console/) and finish
   developer account verification.
2. Select **Create app**. Enter `Mise & Match: Kitchen Quest`, choose **Game**,
   the default language and pricing, and enter a support email.
3. Enter application ID `com.sameer447.misematch.kitchenquest`. Play Console
   will check availability. If it is taken, choose another ID before creating
   the app and update `namespace` and `applicationId` in
   `android/app/build.gradle` plus the Kotlin package declarations and paths.
4. Enroll in Play App Signing and create an **Internal testing** release using
   the `.aab`. Add tester emails, save, publish the test, and install using the
   tester opt-in link.
5. Complete the store listing with real gameplay screenshots, the 512 × 512
   icon, 1024 × 500 feature graphic, support contact, and hosted privacy policy.
6. Complete the **App content** declarations (including Data safety, ads,
   target audience, and content rating) based on the app and its SDKs.
7. Fix any Play Console checks, then start the appropriate closed or production
   release. Some personal developer accounts must complete a qualifying closed
   test before production access; follow the requirement shown in the console.

See [PLAY_STORE_RELEASE_GUIDE.md](PLAY_STORE_RELEASE_GUIDE.md) for asset paths
and the remaining listing checklist.

## Release key recovery

Losing the upload key prevents authenticated updates until you complete the
upload-key reset process in Play Console. Store a secure backup. Never commit
the key, passwords, or the contents of `~/.gradle/gradle.properties`.
