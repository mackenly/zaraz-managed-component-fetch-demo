import type { ComponentSettings, Manager } from '@managed-components/types'
import { handleManagerFetch, handleClientFetch, handleSystemFetch } from './fetch-examples';

/**
 * Managed Components / Zaraz provide three ways to fetch data.
 * 
 * manager.fetch():
 * Async and runs server-side. Should allow for awaiting responses.
 * @see https://managedcomponents.dev/specs/server-functionality/fetch
 * 
 * client.fetch():
 * Gets sent over to the client browser to run (so that any browser data and context
 * gets sent over on the request). Doesn't provide a way to handle the response.
 * @see https://managedcomponents.dev/specs/client/fetch
 * 
 * systemFetch():
 * MC to Cloudflare Worker overrides fetch with an error to prevent use of standard fetch but does alias
 * fetch to systemFetch which should behave the same as fetch.
 * @see https://github.com/cloudflare/managed-component-to-cloudflare-worker/blob/ac4adcebf49ecc5fb59851ce268e8cb20af64a24/src/handler.ts#L6
 *
 * This repo is designed to test these fetch implementations.
 */
export default async function (manager: Manager, settings: ComponentSettings) {
  manager.addEventListener('pageview', async event => {
    console.info('Pageview event received:', event);
    const { client } = event;
    client.execute(`
      console.log('Pageview event received:', ${JSON.stringify(event)});
    `);
  });

  manager.addEventListener('test-event', async event => {
    const type = event.payload.type;
    console.info(`Test event received: ${type}`);
    const { client } = event;
    client.execute(`
      console.log('Test event received: ${type}');
    `);

    switch (type) {
      case 'system':
        console.info('Handling system event');
        await handleSystemFetch(event, settings, manager);
        break;
      case 'manager':
        console.info('Handling manager event');
        await handleManagerFetch(event, settings, manager);
        break;
      case 'client':
        console.info('Handling client event');
        await handleClientFetch(event, settings, manager);
        break;
      default:
        console.error(`Unknown event type: ${type}`);
    }
  });
}