document.addEventListener('DOMContentLoaded', function () {
    // Initialize the map and set its view to a default location and zoom
    const tulsaCoords = [36.1540, -95.9928];
    const map = L.map('map').setView(tulsaCoords, 6); // Centered on Tulsa, OK

    // Add a tile layer to the map (e.g., OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
 
    const searchInput = document.getElementById('store-search-input');
    const storeList = document.getElementById('store-list');
    let allStores = [];
    let allMarkers = [];

    // Fetch store data from the JSON file
    fetch('/stores.json')
        .then(response => response.json())
        .then(stores => {
            allStores = stores;
            // On initial load, display all stores in the list
            displayStores(allStores);
            // Keep the map centered on Tulsa initially, don't fit all markers
            map.setView(tulsaCoords, 6);
        })
        .catch(error => {
            console.error('Error fetching store data:', error);
            storeList.innerHTML = '<p>Could not load store locations.</p>';
        });
 
    /**
     * Prevents orphaned last words in store names by replacing the last space
     * with a non-breaking space. e.g., "B & T Tape Shoppe II"
     * becomes "B & T Tape Shoppe&nbsp;II"
     */
    function preventOrphan(name) {
        const lastSpaceIndex = name.lastIndexOf(' ');
        if (lastSpaceIndex > -1 && lastSpaceIndex < name.length - 1) {
            return name.substring(0, lastSpaceIndex) + '&nbsp;' + name.substring(lastSpaceIndex + 1);
        }
        return name;
    }
    function displayStores(stores) {
        // Clear existing list and markers
        storeList.innerHTML = '';
        allMarkers.forEach(marker => map.removeLayer(marker));
        allMarkers = [];

        if (stores.length === 0) {
            storeList.innerHTML = '<p>No stores match your search.</p>';
            return;
        } 

        stores.forEach(store => {
            // Add marker to the map
            const marker = L.marker([store.lat, store.lng])
                .bindPopup(`<b>${store.name}</b><br>${store.address}<br>${store.city}, ${store.state} ${store.zip}<br>${store.phone}`);
            allMarkers.push(marker);

            // Create a list item for the store 
            const storeItem = document.createElement('div');
            storeItem.className = 'store-item';
            storeItem.innerHTML = ` 
                <b>${preventOrphan(store.name)}</b><br>
                ${store.address}<br>
                ${store.city}, ${store.state} ${store.zip}<br>
                ${store.phone}
            `;
 
            // Add click event to the list item
            storeItem.addEventListener('click', () => {
                map.flyTo([store.lat, store.lng], 14);
                marker.openPopup();
            });

            storeList.appendChild(storeItem);
        });
 
        // Add all markers to the map at once
        const markerGroup = L.featureGroup(allMarkers).addTo(map);

        // Fit map to show all markers if there's more than one, otherwise center on the single marker
        // Only fit bounds if it's a search result, not the initial load
        const isSearch = searchInput.value.length > 0;
        if (isSearch) {
            if (stores.length > 1) {
                map.fitBounds(markerGroup.getBounds().pad(0.1));
            } else if (stores.length === 1) {
                map.setView([stores[0].lat, stores[0].lng], 13);
            }
        }
    }
 
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length === 0) { // If search is cleared, show all stores again
            displayStores(allStores);
            map.setView(tulsaCoords, 6); // and reset map to Tulsa
            return;
        }
        const filteredStores = allStores.filter(store => {
            const fullStoreInfo = `${store.name} ${store.address} ${store.city} ${store.state} ${store.zip} ${store.phone}`.toLowerCase();
            return fullStoreInfo.includes(searchTerm);
        });
        displayStores(filteredStores);
    });
});