---
article: false
articleUpdate: false
---

# Audio

In Salt Player's audio settings, you can choose a preferred output sample rate and inspect the current playback format. Salt Player requests your preferred rate from iOS. The system audio configuration and the connected device determine the actual output.

## Sample Rate Settings

Open **Settings → Audio** and tap the current value next to **Sample Rate**.

- **Automatic** requests a rate based on the current source. The request can change as you switch tracks, and the output device may use a different rate
- **Fixed sample rate** requests a specific rate from 44.1 kHz to 768 kHz. The list shows the rates you can request, and support depends on the output device

If the requested rate is unavailable on the current audio route, the system may use another rate. After switching speakers, Bluetooth headphones, or USB audio devices, check **Audio Output Information** for the actual output reported by iOS.

## Sample Rate and Sound Quality

Sample rate is the number of audio samples taken per second, measured in hertz (Hz). For example, 44.1 kHz means 44,100 samples per second. Sample rate and bit depth are distinct parameters, and sound quality depends on more than sample rate alone.

Playing a 44.1 kHz source at a higher output rate cannot recover detail that the original recording does not contain. It still contains the same original recording information.

If the source and output rates differ, the playback chain converts the sample rate. Mixing, volume adjustments, and audio effects can also alter the audio data even when the sample rates match.

## Output Devices

### Built-in Speakers

The available output rates depend on the device hardware and system audio configuration. iOS can honor a preferred sample rate if the hardware supports it.

Supported rates vary across iPhone and iPad models. High-rate sources can be converted to a rate the active output supports, including when you select a higher preferred rate.

### Bluetooth Audio

iOS and the connected device negotiate the Bluetooth transmission format using a codec and protocol they both support. The sample rate setting leaves this negotiation to the system. A Bluetooth link that uses lossy encoding stays lossy even when playing a lossless file.

**Actual Output** shows the sample rate reported by the iOS audio session. To determine whether Bluetooth transmission is lossless or high resolution, check what the devices and connection support. The iOS sample rate does not indicate the Bluetooth transmission format or the operating rate of the headphones' DAC.

### USB Audio

When you connect an external digital-to-analog converter (DAC) or an audio interface over USB, the available sample rates depend on both the device and iOS support for the connection and audio format.

On iPhone or iPad, output above 48 kHz requires a compatible external DAC or an audio device with built-in conversion. The device's maximum rate describes its capabilities. Choose a rate based on your source and output. Requests for 384 kHz or 768 kHz only take effect when both the system and the device support them.

Connect the device, start playback, and compare the requested rate with **Actual Output** under **Audio Output Information**. If the external device displays its sample rate, you can compare that value too. The external device may process audio further after receiving it from iOS.

## Read Audio Output Information

The audio screen shows the source format, app mixer format, and system output separately.

| Item | Meaning |
| --- | --- |
| Audio Stream | Sample rate and channel count of the current source. |
| Requested Rate | Preferred output sample rate. In automatic mode, Salt Player chooses it based on the source. |
| Mixer | Sample rate and channel count at the app's mixing stage. |
| Output Device | Name of the device on the current system audio route. |
| Actual Output | Current sample rate and output channel count reported by the iOS audio session. These may differ from the requested settings. |

Use **Actual Output** to confirm the system audio format. Identifying the Bluetooth codec, final DAC bit depth, or whether playback stays lossless end to end requires information from other parts of the playback chain.

## References

- [Apple's guide to requesting audio session preferences](https://developer.apple.com/library/archive/qa/qa1631/_index.html) explains how to check actual values after activating the audio session
- [Apple's `preferredSampleRate` documentation](https://developer.apple.com/documentation/avfaudio/avaudiosession/preferredsamplerate) explains preferred and actual sample rates
- [Apple's guide to lossless audio](https://support.apple.com/en-us/118295) lists external DAC requirements and lossless audio support by connection
