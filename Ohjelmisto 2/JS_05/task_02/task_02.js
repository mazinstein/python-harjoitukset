'use strict';

const form = document.querySelector('form');
const input = document.querySelector('#query');
const message = document.querySelector('#message');
const button = document.querySelector('button');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const query = input.value.trim();

    if (query === '') {
        message.textContent = 'Enter a series name.';
        return;
    }

    button.disabled = true;
    message.textContent = 'Loading...';

    try {
        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);
        message.textContent = 'Results printed to the console.';
    } catch (error) {
        console.error(error);
        message.textContent = 'Could not load results. Try again.';
    } finally {
        button.disabled = false;
    }
});