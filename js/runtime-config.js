/* Pikselowe Krainy — runtime configuration for the Android APK wrapper.
   The web build ignores this file; the APK serves it from file:///android_asset/www/ and
   has the API server URL baked in at build time. Players cannot view or change it. */
(function () {
  'use strict';
  var isApk = false;
  try {
    isApk = location.protocol === 'file:' || /PikseloweKrainyAPK/i.test(navigator.userAgent || '');
  } catch (err) { isApk = false; }
  if (!isApk) return;
  window.PK_APK = true;
  var def = '__PK_DEFAULT_API_BASE__';
  if (def.indexOf('__PK_') === 0) def = '';
  window.PK_API_BASE = String(def || '').replace(/\/+$/, '');
})();
