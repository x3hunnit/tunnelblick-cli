import { runAppleScript } from 'run-applescript';

export async function connect(config) {
  await runAppleScript(`tell application "Tunnelblick" to connect "${config}"`);
}

export async function disconnect(config) {
  await runAppleScript(`tell application "Tunnelblick" to disconnect "${config}"`);
}
