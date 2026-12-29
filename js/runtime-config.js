/* Pikselowe Krainy — runtime configuration for the Android APK wrapper.
   The web build ignores this file; the APK serves it from file:///android_asset/www/ and
   may bake a default API server URL in place of the placeholder during packaging. */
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
  var stored = '';
  try { stored = localStorage.getItem('pk_api_base') || ''; } catch (err) { stored = ''; }
  var base = String(stored || def || '').replace(/\/+$/, '');
  window.PK_API_BASE = base;
})();
