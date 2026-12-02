# Android OEM Compatibility

## Xiaomi HyperOS / MIUI

| Feature | Status | Details |
| --- | --- | --- |
| Xiaomi audio casting (妙播) | 🟢 | Requires MIUI 12 or later. Tap the button in the upper-right corner of the Salt Player playback screen to open it. If casting fails, check that Xiaomi's system casting components are enabled. |
| CarWith | 🟢 | Xiaomi added support in CarWith 3.3.6 on December 26, 2024. See the CarWith section of [Xiaomi's HyperOS 2 feature update (Chinese)](https://mp.weixin.qq.com/s/LFz8oKGGo88Bt2xOaKXONg). |
| MIX Flip cover display | 🟢 | |
| Rear-display music on Xiaomi 17 Pro / 18 Pro models | 🔴 | Requires Xiaomi allowlisting. Discussions have yet to produce a result. |
| MIUI / HyperOS widgets | 🔴 | On hold pending a response from Xiaomi. |
| Pinning the app on Xiaomi's in-car system | 🔴 | Requires Xiaomi allowlisting. Discussions have yet to produce a result. |

## Huawei HarmonyOS (before HarmonyOS NEXT)

| Feature | Status | Details |
| --- | --- | --- |
| Music controls | 🔴 | Requires Huawei allowlisting. Huawei is unlikely to extend support for this feature. |

## vivo OriginOS / Funtouch OS

| Feature | Status | Details |
| --- | --- | --- |
| Jovi InCar | 🟢 | vivo added support in version 4.0.7.3 on August 29, 2024. Thanks to vivo and the users who requested it. This is experimental. To display lyrics in the car, use the Bluetooth lyrics option. |
| Hi-Fi | 🔵 | Run `settings put global game_support_hifi_list com.salt.music` through ADB to add Salt Player to the Hi-Fi list. Then enable it under **Settings → Sound & vibration → Hi-Fi**. See vivo's product page for your device to check Hi-Fi support. |
| Atomic Music Player (原子随身听) | 🔴 | Requires vivo allowlisting. Discussions with vivo have yet to produce a result. |

## OPPO ColorOS

| Feature | Status | Details |
| --- | --- | --- |
| Aqua Dynamics (流体云) | 🟢 | OPPO began a phased trial on November 4, 2024. |
| Lock screen lyrics | 🔴 | We have contacted OPPO and are awaiting further progress. |

## Meizu Flyme

| Feature | Status | Details |
| --- | --- | --- |
| Status bar lyrics | 🟢 | |
| Ring light music effects (灵动光环) | 🟢 | Meizu added official support in Flyme 12.3.1.2A, released October 22, 2025. |
