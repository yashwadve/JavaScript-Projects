// Search Input
const searchInput = document.getElementById("searchInput");

// Panels
const initialPanel = document.getElementById("panel-initial");
const loadingPanel = document.getElementById("panel-loading");
const resultsPanel = document.getElementById("panel-results");
const emptyPanel = document.getElementById("panel-empty");
const errorPanel = document.getElementById("panel-error");

// Results Container
const userList = document.getElementById("userList");

// State Switcher Buttons
const stateButtons = document.querySelectorAll(".state-btn");

const panels = [initialPanel, loadingPanel, resultsPanel, emptyPanel, errorPanel];

function showPanel(state) {
    panels.forEach((panel) => {
        if (panel.dataset.panel === state) {
            panel.hidden = false;
        } else {
            panel.hidden = true;
        }
    });
}

stateButtons.forEach((button) => {

    button.addEventListener("click", () => {
        const state = button.dataset.state;
        showPanel(state);

    });
});


let debounceTimer;
let latestSearch = "";

searchInput.addEventListener("input", (e) => {

    const value = e.target.value.trim();

    if (value === "") {

        if (value === "") {
            latestSearch = "";
            clearTimeout(debounceTimer);
            userList.innerHTML = "";
            showPanel("initial");
            return;
        }
    }

    showPanel("loading");

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {

        latestSearch = value;

        searchUsers(value);

    }, 500);

});

async function searchUsers(username) {

    const currentSearch = username;

    try {

        const response = await fetch(
            `https://api.github.com/search/users?q=${username}`
        );

        if (!response.ok) {
            throw new Error("Request Failed");
        }

        const data = await response.json();

        if (currentSearch !== latestSearch) {
            return;
        }

        if (data.items.length === 0) {

            showPanel("empty");

        } else {

            if (searchInput.value.trim() === "") {
                return;
            }

            renderUsers(data.items);
            showPanel("results");

        }

    } catch (error) {

        console.error(error);
        showPanel("error");

    }

}

function renderUsers(users) {

    userList.innerHTML = users
        .map(user => `
            <li class="user-card">
                <img class="user-avatar" src="${user.avatar_url}" alt="${user.login}">
                <div class="user-info">
                    <p class="user-login">${user.login}</p>
                    <p class="user-url">${user.html_url}</p>
                </div>
                <a class="user-link" href="${user.html_url}" target="_blank" rel="noopener">
                    View Profile
                </a>
            </li>
        `)
        .join("");
}



