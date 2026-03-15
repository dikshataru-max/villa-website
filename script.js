document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('search-button');

    searchButton.addEventListener('click', () => {
        const location = document.getElementById('location-input').value;
        const date = document.getElementById('date-input').value;
        const guests = document.getElementById('guest-select').value;

        // You would typically send this data to a server
        // or filter a list of villas on the same page.
        console.log(`Searching for villas in: ${location}`);
        console.log(`Check-in date: ${date}`);
        console.log(`Number of guests: ${guests}`);

        // Example: Redirect to a search results page with query parameters
        // window.location.href = `/search-results.html?location=${location}&date=${date}&guests=${guests}`;
    });
});