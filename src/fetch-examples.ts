import type { MCEvent, ComponentSettings, Manager } from '@managed-components/types'

export async function handleSystemFetch(
    event: MCEvent,
    _settings: ComponentSettings,
    _manager: Manager
) {
    // @ts-expect-error
    const response = await systemFetch('https://httpbin.org/delay/3');
    const data = await response?.json();
    console.log('System fetch response data:', data);
    event.client.execute(`
      console.log('System fetch response data:', ${JSON.stringify(data)});
    `);
}

export async function handleManagerFetch(
    event: MCEvent,
    _settings: ComponentSettings,
    manager: Manager
) {
    const response = await manager.fetch('https://httpbin.org/delay/3');
    const data = await response?.json();
    console.log('Manager fetch response data:', data);
    event.client.execute(`
      console.log('Manager fetch response data:', ${JSON.stringify(data)});
    `);
}

export async function handleClientFetch(
    event: MCEvent,
    _settings: ComponentSettings,
    _manager: Manager
) {
    event.client.fetch('https://httpbin.org/delay/3');
}
