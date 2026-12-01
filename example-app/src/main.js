// @capgo/capacitor-updater has no Capacitor 9 release yet. No-op stand-in for the example app until it does.
const CapacitorUpdater = {
  notifyAppReady: async () => undefined,
};
import { Capacitor } from '@capacitor/core';
import './style.css';
import { Verisoul } from '@capgo/capacitor-verisoul';

const output = document.getElementById('plugin-output');
const projectIdInput = document.getElementById('project-id');
const environmentInput = document.getElementById('environment');
const configureButton = document.getElementById('configure');
const sessionButton = document.getElementById('get-session');
const reinitializeButton = document.getElementById('reinitialize');

const setOutput = (value) => {
  output.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
};

configureButton.addEventListener('click', async () => {
  try {
    await Verisoul.configure({
      environment: environmentInput.value,
      projectId: projectIdInput.value,
    });
    setOutput('Configured');
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});

sessionButton.addEventListener('click', async () => {
  try {
    const result = await Verisoul.getSessionId();
    setOutput(result);
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});

reinitializeButton.addEventListener('click', async () => {
  try {
    await Verisoul.reinitialize();
    setOutput('Reinitialized');
  } catch (error) {
    setOutput(`Error: ${error?.message ?? error}`);
  }
});

if (Capacitor.isNativePlatform()) {
  CapacitorUpdater.notifyAppReady().catch((error) => {
    console.error('Capgo notifyAppReady failed', error);
  });
}
