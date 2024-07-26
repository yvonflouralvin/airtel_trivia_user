'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "57073ce7795a829e940b6b7908a7e24e",
"assets/AssetManifest.bin.json": "1d657ebb8a9628aace11e8eff9a26fc5",
"assets/AssetManifest.json": "815baf6e614ca183ea587a0aea446d29",
"assets/assets/abc.png": "5dea38055d550f1a4a996e83a45068c3",
"assets/assets/airtel_logo.png": "23778be269f0007f2f614ad1780c2cb4",
"assets/assets/background.png": "bf5f0547621e6ab0e3ebcc1ebd4176b7",
"assets/assets/batch1.png": "94989f5c4cb14748e9990ef163a0cbcb",
"assets/assets/batch2.png": "2926d2442b41a707a72315d8a8b213f7",
"assets/assets/batch3.png": "a352b75b4a62b33551848c302e65ca4a",
"assets/assets/beg.png": "087effb1b559f068f3d685ab41e3f293",
"assets/assets/bg1.png": "f4c5d1bdcd2f10342b7d93536624d660",
"assets/assets/bonus.png": "a78d74e3f9a27173f1396405becccdde",
"assets/assets/bonusScreen.png": "fe12ea4b15d44c3c9d7669cd3dd42311",
"assets/assets/boy.png": "17d40dbc134c76c125e76d3f77ab2de3",
"assets/assets/boyy.png": "93f76b1c46a9e2570b3edc4db7ec3524",
"assets/assets/commas.png": "1ce13d141487c82e060034f1442365f5",
"assets/assets/commas1.png": "9e724e65529c7791f621c2bbd70c7e22",
"assets/assets/fonts/Tondo_Corp_Bd.ttf": "78d94766845cf9ca4cb242a70f65b073",
"assets/assets/fonts/Tondo_Corp_Rg.ttf": "1b23f12ee1878228fa04f770456bd412",
"assets/assets/girl.png": "078b9bcdf01e939b018e7a41d9b1d282",
"assets/assets/girll.png": "47dd225a3793f49cceab2b2260cc0400",
"assets/assets/image1.png": "07bdc13e82c235331faa3e9451a3cc83",
"assets/assets/image2.png": "74a1251c7464453bea4811577f0c443e",
"assets/assets/image3.png": "b2457c6dcf8b12eb8d9c886766110d7f",
"assets/assets/logo.png": "65595ef7f7ec1453d79074b1bdf6e214",
"assets/assets/mobile_bg.png": "edf03ea4a1570303e7004c15516001d2",
"assets/assets/mobile_splash.png": "5c3392be02b110e579a59054a7709cff",
"assets/assets/name.png": "c5c8462efacc71511f33bc9c473ca1dd",
"assets/assets/person.png": "d71dab69171a6702d5bfbf1a64babaf5",
"assets/assets/quizText.png": "e42ef8ef5b8aea167b9c9813144871f9",
"assets/assets/splash_logo.png": "4f14f854fdae45b12009310a5e3d1fd3",
"assets/assets/startquiz.png": "0e18b6372b28b7fb2aeb672be57edb24",
"assets/assets/startQuizScreen.png": "6d21a38a0ccacbfddf8df7d52b95b7db",
"assets/FontManifest.json": "aa324af1e7baa1b818082630e61b63a7",
"assets/fonts/MaterialIcons-Regular.otf": "50ac7e46012440118fe805d8d7808b86",
"assets/NOTICES": "5de3285e077929e6a518632241c7e562",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/packages/flutter_arc_text/assets/README.md": "fbaed1ae60d80596d99545ef45d72803",
"assets/packages/im_stepper/assets/me.jpg": "487511e754834bdf2e6771376d59707e",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "738255d00768497e86aa4ca510cce1e1",
"canvaskit/canvaskit.js.symbols": "74a84c23f5ada42fe063514c587968c6",
"canvaskit/canvaskit.wasm": "9251bb81ae8464c4df3b072f84aa969b",
"canvaskit/chromium/canvaskit.js": "901bb9e28fac643b7da75ecfd3339f3f",
"canvaskit/chromium/canvaskit.js.symbols": "ee7e331f7f5bbf5ec937737542112372",
"canvaskit/chromium/canvaskit.wasm": "399e2344480862e2dfa26f12fa5891d7",
"canvaskit/skwasm.js": "5d4f9263ec93efeb022bb14a3881d240",
"canvaskit/skwasm.js.symbols": "c3c05bd50bdf59da8626bbe446ce65a3",
"canvaskit/skwasm.wasm": "4051bfc27ba29bf420d17aa0c3a98bce",
"canvaskit/skwasm.worker.js": "bfb704a6c714a75da9ef320991e88b03",
"favicon.png": "fd332b8bd0fb413ac0e786ebe6cfad95",
"flutter.js": "383e55f7f3cce5be08fcf1f3881f585c",
"flutter_bootstrap.js": "263fcd29ddb7416430d37e7e1ffe280e",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "ed8ac5bd0b6f442544914d1621ba67d9",
"/": "ed8ac5bd0b6f442544914d1621ba67d9",
"main.dart.js": "79eca30a1e6e82a0958b938f9ed1a51c",
"manifest.json": "bf3cdbb883e86100ad15d73462f42f7e",
"version.json": "f8b05334145a16cdfe44fe788331f5f3"};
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
