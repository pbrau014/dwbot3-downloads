# Third-party materials for DWBot3 0.1.16

See the [component notices](THIRD-PARTY-NOTICES.md) and [Apache 2.0 license](LICENSE-APACHE-2.0.txt). Installed components also include their own license files. You do not need these development archives to run a tournament.

| Download | Contents |
|---|---|
| [Runtime notices](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBot3-0.1.16-runtime-notices.zip) | License texts and attribution files for the runtime and native libraries |
| [Organizer XML libraries](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBot3-0.1.16-lxml-sources.zip) | lxml, its build inputs, hashes and Windows build recipe |
| [Image library sources](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBot3-0.1.16-native-sources.zip) | Native and Rust source archives and Cargo dependency lockfile |
| [Image library build recipes](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/DWBot3-0.1.16-sharp-recipes.zip) | Sharp, sharp-libvips and build-win64-mxe source snapshots |

Compare downloads with [SHA256SUMS.txt](https://github.com/pbrau014/dwbot3-downloads/releases/download/v0.1.16/SHA256SUMS.txt). The component licenses govern the corresponding materials. These archives are separate from the DWBot application code.


## Working with the XML library sources

Verify the ZIP checksum before extraction. Extract it to a new folder. From that folder run `python -I -B verify-lxml-offline.py` to check the original build record, recipe and six inputs without downloading anything. Stop if a check fails.

To compile from these archives, use Windows x64 with CPython 3.15.2, Visual Studio 2022 C++ tools (MSVC 14.44.35207), the Windows 10.0.26100.0 SDK, and a short writable workspace. Run `python -I -B verify-lxml-offline.py --build C:\work\xml-output` with a new output directory under an existing folder. The original build recipe includes a network downloader. This wrapper uses its local extraction and build functions instead. Compare the resulting wheel and offline-result.json with organizer-lxml-build.json. Toolchain and timestamp changes can affect binary hashes.

## Image library materials

The three recipe archives contain Sharp, sharp-libvips and the Windows MXE build tree. Use the matching versions from these snapshots and the native and Rust inputs, including Cargo.lock. Follow the build instructions inside the snapshots. Keep any modified library in a separate development copy and retain the original signed installation for recovery. Changes to a signed binary invalidate its signature.
