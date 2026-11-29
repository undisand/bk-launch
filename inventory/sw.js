// 앱 설치 조건을 채우기 위한 최소 서비스워커. 아무것도 저장하지 않고 그대로 인터넷에서 받는다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
