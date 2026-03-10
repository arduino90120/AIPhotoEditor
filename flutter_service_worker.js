'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "476612676cf39f6b658699464e7a4ba2",
"assets/AssetManifest.bin.json": "028607ce433e3271d0b88805b35d07ff",
"assets/AssetManifest.json": "63f1d0015a778b66f06850631645bcf3",
"assets/assets/bg/beach.jpg": "8d1c15582d92e619d0b4989ef7548a12",
"assets/assets/bg/city.jpg": "4fe4e54c4eb52d54ddfdb6d41ccb4f57",
"assets/assets/bg/forest.jpg": "81d618a0572f7bac0492a71bcf8f1cb9",
"assets/assets/bg/island.jpg": "4f4656d6a2c3b760b5730dcab8d36c0c",
"assets/assets/bg/lake.jpg": "66f61c3937a561218a14541267e198d6",
"assets/assets/bg/mountain.jpg": "ce282cdc73f364a571d506a1eb70f3bc",
"assets/assets/bg/overlays/beard.png": "7acb89370e38276619e15a5f434b9055",
"assets/assets/bg/overlays/glasses.png": "99626b827f5409925bf82335c724bf16",
"assets/assets/bg/overlays/hat.png": "e2e9d7b9969803b3ce0da6581170171d",
"assets/assets/bg/overlays/mustache.png": "a1e080d47845d06fc9a4aacf21892fda",
"assets/assets/bg/village.jpg": "824f6ac1d3f428f460623e963bb77e67",
"assets/assets/bg/volcano.jpg": "5e4659bc689d6b16048ba1de83e8dce5",
"assets/FontManifest.json": "37889d7661ebd38cd3d8f705630f1d46",
"assets/fonts/MaterialIcons-Regular.otf": "d34988e18cc6897b87f8249aa45d01a6",
"assets/NOTICES": "16c6baeeed4557bb50159afdeeb21b46",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "8e85de6cacf4615ca8ef8fe11ad9f91e",
"assets/packages/flex_color_picker/assets/opacity.png": "49c4f3bcb1b25364bb4c255edcaaf5b2",
"assets/packages/fluttertoast/assets/toastify.css": "a85675050054f179444bc5ad70ffc635",
"assets/packages/fluttertoast/assets/toastify.js": "56e2c9cedd97f10e7e5f1cebd85d53e3",
"assets/packages/flutter_donation_buttons/assets/coffee.png": "2159a0ac84d49abbdb353eaaf502eeb8",
"assets/packages/flutter_donation_buttons/assets/coffee2.png": "1446f4880b85af9912f34dd705a371f5",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "4769f3245a24c1fa9965f113ea85ec2a",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "3ca5dc7621921b901d513cc1ce23788c",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "a2eb084b706ab40c90610942d98886ec",
"assets/packages/gify/assets/web/js/ffmpeg-core/ffmpeg-core.js": "15a0d3700874dca81afb2021c336e7ab",
"assets/packages/gify/assets/web/js/ffmpeg-core/ffmpeg-core.wasm": "a2a8acb971d93fac857446c2f4d18f6b",
"assets/packages/gify/assets/web/js/ffmpeg.min.js": "7de3fce7d1754c3a80291e98f35d4501",
"assets/packages/gify/assets/web/js/get_gif.js": "2d4e540872c1225499166a29323d55fa",
"assets/packages/gify/assets/web/js/gif_repository_web_images_worker.dart.js": "58f6cc53391486e0a9b6d874382c48bf",
"assets/packages/gify/assets/web/js/gif_repository_web_images_worker.dart.js.deps": "6b7473b1bbc084b79a813e6470866725",
"assets/packages/gify/assets/web/js/gif_repository_web_images_worker.dart.js.map": "027c9ecbcaf340abf8b4830c6318de71",
"assets/packages/gify/assets/web/js/gif_repository_web_video_worker.dart.js": "fe1df2a5853f752cf345847f0980b314",
"assets/packages/gify/assets/web/js/gif_repository_web_video_worker.dart.js.deps": "b86ee18e4f8c9112a0d2172942b14769",
"assets/packages/gify/assets/web/js/gif_repository_web_video_worker.dart.js.map": "bfee49ccbc35ed296a536dd97cb507e7",
"assets/packages/gify/assets/web/js/video_repository_web_frame_worker.dart.js": "e274d4ac01f8205db1f8ab59817a3c23",
"assets/packages/gify/assets/web/js/video_repository_web_frame_worker.dart.js.deps": "3688e523f0e3931ac4a64f527acf7eff",
"assets/packages/gify/assets/web/js/video_repository_web_frame_worker.dart.js.map": "bbad9482de13adda15306918eba920fe",
"assets/packages/media_kit/assets/web/hls1.4.10.js": "bd60e2701c42b6bf2c339dcf5d495865",
"assets/packages/model_viewer_plus/assets/model-viewer.min.js": "dd677b435b16f44e4ca08a9f354bac24",
"assets/packages/model_viewer_plus/assets/template.html": "8de94ff19fee64be3edffddb412ab63c",
"assets/packages/pro_image_editor/lib/fonts/ProImageEditorIcons.ttf": "c8390bf80da32c5e7e3ec4e70b395aa1",
"assets/packages/pro_image_editor/lib/web/web_worker.dart.js": "cba8133d183809eaed6df906b8bda76a",
"assets/packages/pro_image_editor/lib/web/web_worker.dart.js.deps": "1b1e81a08e04475f7ec1197caf4141ed",
"assets/packages/pro_image_editor/lib/web/web_worker.dart.js.map": "db16e6597147ef1674d289aad91a42f0",
"assets/packages/simple_icons/fonts/SimpleIcons.ttf": "36006a2aee699bab11e4562e9bd81963",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "6cfe36b4647fbfa15683e09e7dd366bc",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "ba4a8ae1a65ff3ad81c6818fd47e348b",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "568875b289f0aeeb880cab7421ac2cdc",
"icons/android_ic_launcher-144x144.png": "1449da6fa16eebf314090338b69333d7",
"icons/android_ic_launcher-192x192.png": "fb47bd24fd558a02aca10eefadfb9396",
"icons/android_ic_launcher-48x48.png": "a2537df30e138cbe80d8421ad5436d0f",
"icons/android_ic_launcher-72x72.png": "63da5a85e37609b6c690a3e3f79ae82d",
"icons/android_ic_launcher-96x96.png": "8efbade20a568235270469bed93baaf7",
"index.html": "c5c5c6a1206374fed2d7b66dcd65a086",
"/": "c5c5c6a1206374fed2d7b66dcd65a086",
"main.dart.js": "15467e8f4a462aed3776da99b1ecc459",
"manifest.json": "33fb91f865c4a20399ab5324a7479fab",
"version.json": "2db9fd1c19321c3c7f3bd71a93cfeed0"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
