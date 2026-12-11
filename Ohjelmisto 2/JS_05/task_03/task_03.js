'use strict';

const form = document.querySelector('form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');
const message = document.querySelector('#message');
const button = document.querySelector('button');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const query = input.value.trim();

    // Remove results from the previous search.
    results.innerHTML = '';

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

        for (const item of data) {
            const show = item.show;
            const article = document.createElement('article');

            const heading = document.createElement('h2');
            heading.textContent = show.name;
            article.appendChild(heading);

            const link = document.createElement('a');
            link.href = show.url;
            link.textContent = 'Show details';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            article.appendChild(link);

            // Some series have no image.
            const imageUrl = show.image?.medium;

            if (imageUrl) {
                const image = document.createElement('img');
                image.src = imageUrl;
                image.alt = show.name;
                article.appendChild(image);
            }

            const summary = document.createElement('div');

            // Extract the summary text without inserting external HTML.
            if (show.summary) {
                const summaryDocument = new DOMParser().parseFromString(
                    show.summary,
                    'text/html'
                );
                summary.textContent = summaryDocument.body.textContent;
            } else {
                summary.textContent = 'No summary available.';
            }

            article.appendChild(summary);
            results.appendChild(article);
        }

        message.textContent = data.length === 0
            ? 'No series found.'
            : `Found ${data.length} series.`;
    } catch (error) {
        console.error(error);
        message.textContent = 'Could not load results. Try again.';
    } finally {
        button.disabled = false;
    }
});