import 'dart:io';

Future<ProcessResult> openExternalUrl(Uri uri) {
  if (Platform.isWindows) {
    return Process.run('explorer.exe', [uri.toString()]);
  }
  if (Platform.isLinux) {
    return Process.run('xdg-open', [uri.toString()]);
  }
  if (Platform.isMacOS) {
    return Process.run('open', [uri.toString()]);
  }
  return Future<ProcessResult>.error(
    UnsupportedError('External URL opening is not supported on this platform.'),
  );
}
