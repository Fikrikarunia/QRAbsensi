import 'bootstrap';
import { mount } from 'svelte';
import Welcome from './Pages/Welcome.svelte';

const appElement = document.getElementById('app');

if (appElement) {
    mount(Welcome, {
        target: appElement,
        props: {
            auth: appElement.dataset.auth === 'true',
            loginUrl: appElement.dataset.loginUrl,
            dashboardUrl: appElement.dataset.dashboardUrl
        }
    });
}
