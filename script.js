const fallbackTitles = [
    {
        "id": 13,
        "title": "Avengers: Doomsday",
        "genre": "Action",
        "type": "Film",
        "year": 2026,
        "duration": "In cinemas 18 Dec",
        "description": "Earth's heroes face a threat so serious that old rivals and new allies must stand together.",
        "image": "aven.webp",
        "video": "Avengers__Doomsday___Final_Trailer___In_Theaters_December_18(144p).mp4"
    },
    {
        "id": 14,
        "title": "Dune: Part Three",
        "genre": "Science Fiction",
        "type": "Film",
        "year": 2026,
        "duration": "In cinemas 18 Dec",
        "description": "A new chapter unfolds as power, loyalty and the cost of change reshape life on Arrakis.",
        "image": "Dune-part-3.webp",
        "video": "Dune__Part_Three___Final_Trailer(144p).mp4"
    },
    {
        "id": 15,
        "title": "Jumanji: Open World",
        "genre": "Adventure",
        "type": "Film",
        "year": 2026,
        "duration": "In cinemas 25 Dec",
        "description": "The familiar game breaks free into the real world, bringing a fresh adventure to the whole group.",
        "image": "jemanji.webp",
        "video": "JUMANJI__OPEN_WORLD_-_New_Trailer__4K_(144p).mp4"
    },
    {
        "id": 16,
        "title": "The Angry Birds Movie 3",
        "genre": "Animation",
        "type": "Film",
        "year": 2026,
        "duration": "In cinemas 23 Dec",
        "description": "Red discovers that family life can be every bit as unpredictable as his biggest adventures.",
        "image": "Angry-birds-3.jpg",
        "video": "The_Angry_Birds_Movie_3___Official_Trailer_2__2026_Movie_(144p).mp4"
    },
    {
        "id": 17,
        "title": "Ray Gunn",
        "genre": "Animation",
        "type": "Film",
        "year": 2026,
        "duration": "Netflix 18 Dec",
        "description": "A detective in a glowing retro-futuristic city follows clues into a twisting murder mystery.",
        "image": "ray-gunn.webp",
        "video": "Ray_Gunn___Official_Trailer___Netflix(144p).mp4"
    },
    {
        "id": 18,
        "title": "Diary of a Wimpy Kid Christmas: The Getaway",
        "genre": "Animation",
        "type": "Film",
        "year": 2026,
        "duration": "Disney+ 4 Dec",
        "description": "Greg's family heads away for the holidays, where festive plans quickly turn into funny chaos.",
        "image": "dairy-whipy.webp",
        "video": "Diary_of_a_Wimpy_Kid_Christmas__The_Getaway___Streaming_December_4_on_Disney_(144p).mp4"
    },
    {
        "id": 1,
        "title": "Beyond the Unknown",
        "genre": "Adventure",
        "type": "Film",
        "year": 2026,
        "duration": "2h 08m",
        "description": "A close-knit crew follows a mysterious signal far beyond familiar space.",
        "image": "beyond-uknown.webp",
        "video": "Beyond_The_Unknown(144p).mp4"
    },
    {
        "id": 2,
        "title": "Mickey 17",
        "genre": "Science Fiction",
        "type": "Film",
        "year": 2025,
        "duration": "2h 17m",
        "description": "A disposable worker on a distant colony begins to question his repeated deaths and uncertain identity.",
        "image": "mic-17.jpg",
        "video": "Mickey_17___Official_Trailer(144p).mp4"
    },
    {
        "id": 3,
        "title": "The Americas",
        "genre": "Documentary",
        "type": "Documentary",
        "year": 2025,
        "duration": "10 episodes",
        "description": "Meet the remarkable wildlife and varied landscapes found across North and South America.",
        "image": "ameri.webp",
        "video": "Tom_Hanks_Narrates_This_Epic_10-Part_Event___First_Look___The_Americas___NBC(144p).mp4"
    },
    {
        "id": 4,
        "title": "Adolescence",
        "genre": "Drama",
        "type": "Series",
        "year": 2025,
        "duration": "4 episodes",
        "description": "A family struggles to understand how its life has changed when a teenage son is accused of a serious crime.",
        "image": "adole.webp",
        "video": "Adolescence___Official_Trailer___Netflix(144p).mp4"
    },
    {
        "id": 5,
        "title": "Mission: Impossible – The Final Reckoning",
        "genre": "Action",
        "type": "Film",
        "year": 2025,
        "duration": "2h 50m",
        "description": "Ethan Hunt and his team race around the world to stop an artificial intelligence from taking control.",
        "image": "tomcruise.webp",
    },
    {
        "id": 6,
        "title": "The Studio",
        "genre": "Comedy",
        "type": "Series",
        "year": 2025,
        "duration": "10 episodes",
        "description": "A new studio boss tries to protect creative dreams while managing demanding stars and mounting pressures.",
        "image": "stu.jpg",
    },
    {
        "id": 7,
        "title": "Ocean with David Attenborough",
        "genre": "Documentary",
        "type": "Documentary",
        "year": 2025,
        "duration": "1h 35m",
        "description": "David Attenborough reveals the ocean's wonders, the challenges it faces and the hope for recovery.",
        "image": "ocean.jpg",
        "video": "OCEAN_with_David_Attenborough___Official_Trailer(144p).mp4"
    },
    {
        "id": 8,
        "title": "Zero Day",
        "genre": "Drama",
        "type": "Series",
        "year": 2025,
        "duration": "6 episodes",
        "description": "A former US president leads a high-stakes investigation after a devastating cyberattack shakes the country.",
        "image": "day.webp",
        "video": "ZERO_DAY___Official_Trailer___Netflix(144p).mp4"
    },
    {
        "id": 9,
        "title": "Dune: Part Two",
        "genre": "Science Fiction",
        "type": "Film",
        "year": 2024,
        "duration": "2h 46m",
        "description": "Paul joins the Fremen, seeking justice while confronting the power and danger of his destiny.",
        "image": "dune.jpg",
    },
    {
        "id": 10,
        "title": "Mountain Queen: The Summits of Lhakpa Sherpa",
        "genre": "Documentary",
        "type": "Documentary",
        "year": 2024,
        "duration": "1h 44m",
        "description": "A Nepali mother and record-setting climber faces Everest once more, balancing courage, family and ambition.",
        "image": "queen.jpg",
    },
    {
        "id": 11,
        "title": "F1",
        "genre": "Drama",
        "type": "Film",
        "year": 2025,
        "duration": "2h 35m",
        "description": "A veteran driver returns to Formula One, helping a struggling team and guiding its ambitious young talent.",
        "image": "f1.jpg",
        "video": "F1®_The_Movie___Main_Trailer(144p).mp4"
    },
    {
        "id": 12,
        "title": "A Minecraft Movie",
        "genre": "Adventure",
        "type": "Film",
        "year": 2025,
        "duration": "1h 41m",
        "description": "Four unlikely friends find themselves in a block-built world and must work together to find their way home.",
        "image": "minecraft.jpg",
        "video": "A_Minecraft_Movie_-_Official_Teaser_Trailer__2025__Jack_Black,_Jason_Momoa(144p).mp4"
    }
];

let titles = [];
let activeTitleId = null;
let openInfoId = null;
let messageTimer = null;

const listKey = "netgalaxyMyList";

const catalogueGrid = document.getElementById("catalogueGrid");
const trendingGrid = document.getElementById("trendingGrid");
const myListGrid = document.getElementById("myListGrid");

const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");

const statusText = document.getElementById("catalogueStatus");
const noResults = document.getElementById("noResults");
const emptyList = document.getElementById("emptyList");
const messageBar = document.getElementById("message");

const modalBox = document.getElementById("titleModal");
const modalVideo = document.getElementById("modalVideo");
const modalListBtn = document.getElementById("modalListBtn");

const modal = modalBox ? new bootstrap.Modal(modalBox) : null;


function getSavedIds() {
    try {
        return JSON.parse(localStorage.getItem(listKey)) || [];
    } catch (error) {
        return [];
    }
}

function saveIds(ids) {
    localStorage.setItem(listKey, JSON.stringify(ids));
}

function isSaved(id) {
    return getSavedIds().includes(id);
}

function showMessage(text) {
    messageBar.textContent = text;
    messageBar.classList.remove("d-none");
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => {
        messageBar.classList.add("d-none");
    }, 2500);
}

function makeCard(title) {
    const saved = isSaved(title.id);
    const open = openInfoId === title.id;

    return `
        <div class="col-6 col-md-4 col-lg-3">
            <article class="movie" data-open="${title.id}" tabindex="0" role="button" aria-label="See details for ${title.title}">
                <div class="movie-top">
                    <img class="movie-img" src="${title.image}" alt="Poster of ${title.title}">
                    <span class="tag">${title.type}</span>
                </div>
                <div class="movie-info">
                    <h3 title="${title.title}">${title.title}</h3>
                    <p class="movie-meta">${title.genre} | ${title.year} | ${title.duration}</p>
                    <p class="movie-text ${open ? "" : "closed"}">${title.description}</p>
                    <p class="trailer-card-message d-none" data-trailer-error role="status"></p>
                    <div class="movie-buttons">
                        <button class="mybtn small" data-info="${title.id}" type="button">
                            ${open ? "Hide info" : "Show info"}
                        </button>
                        ${title.video ? `<button class="mybtn small" data-trailer="${title.id}" type="button">Play trailer</button>` : ""}
                        <button class="mybtn small dark" data-list="${title.id}" type="button">
                            ${saved ? "Remove" : "Add to list"}
                        </button>
                    </div>
                </div>
            </article>
        </div>
    `;
}

function updateInfo() {
    for (const card of document.querySelectorAll(".movie")) {
        const isOpen = Number(card.dataset.open) === openInfoId;

        card.querySelector(".movie-text").classList.toggle("closed", !isOpen);
        card.querySelector("[data-info]").textContent = isOpen ? "Hide info" : "Show info";
    }
}

function toggleInfo(id) {
    openInfoId = openInfoId === id ? null : id;
    updateInfo();
}

function renderCatalogue(items) {
    catalogueGrid.innerHTML = items.map(makeCard).join("");
    noResults.classList.toggle("d-none", items.length !== 0);
    statusText.textContent = "Showing " + items.length + (items.length === 1 ? " title" : " titles");
}

function renderTrending() {
    trendingGrid.innerHTML = titles.slice(0, 4).map(makeCard).join("");
}

function renderMyList() {
    const ids = getSavedIds();
    const savedTitles = titles.filter(title => ids.includes(title.id));

    myListGrid.innerHTML = savedTitles.map(makeCard).join("");
    emptyList.classList.toggle("d-none", savedTitles.length !== 0);
}

function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const genre = genreFilter.value;
    const filtered = [];

    for (const title of titles) {
        const textMatch =
            title.title.toLowerCase().includes(query) ||
            title.description.toLowerCase().includes(query);

        const genreMatch = genre === "all" || title.genre === genre;

        if (textMatch && genreMatch) {
            filtered.push(title);
        }
    }

    renderCatalogue(filtered);
}

function refreshAll() {
    if (catalogueGrid) applyFilters();
    if (trendingGrid) renderTrending();
    if (myListGrid) renderMyList();
}

function updateModalButton() {
    modalListBtn.textContent = isSaved(activeTitleId) ? "Remove from list" : "Add to list";
}

function toggleList(id) {
    let ids = getSavedIds();
    const title = titles.find(item => item.id === id);
    const name = title ? title.title : "Title";

    if (ids.includes(id)) {
        ids = ids.filter(savedId => savedId !== id);
        showMessage(name + " was removed from your list.");
    } else {
        ids.push(id);
        showMessage(name + " was added to your list.");
    }

    saveIds(ids);
    refreshAll();
}

function showTrailerError(card, title, video) {
    video.remove();
    card.querySelector(".movie-img").classList.remove("d-none");

    const message = card.querySelector("[data-trailer-error]");
    message.textContent = "Trailer unavailable. Add " + title.video + " to the videos folder.";
    message.classList.remove("d-none");
}

function playTrailer(id, button) {
    const title = titles.find(item => item.id === id);
    const card = button.closest(".movie");

    if (!title || !title.video || !card) return;

    const existingVideo = card.querySelector(".movie-video");

    if (existingVideo) {
        if (existingVideo.paused) {
            existingVideo.play().catch(error => {
                if (error.name !== "NotAllowedError") {
                    showTrailerError(card, title, existingVideo);
                }
            });
        } else {
            existingVideo.pause();
        }
        return;
    }

    const video = document.createElement("video");
    video.className = "movie-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = title.image;
    video.src = title.video;
    video.addEventListener("error", () => showTrailerError(card, title, video), { once: true });

    card.querySelector(".movie-img").classList.add("d-none");
    card.querySelector("[data-trailer-error]").classList.add("d-none");
    card.querySelector(".movie-top").insertBefore(video, card.querySelector(".tag"));

    video.play().catch(error => {
        if (error.name !== "NotAllowedError") {
            showTrailerError(card, title, video);
        }
    });
}

function openDetails(id) {
    const title = titles.find(item => item.id === id);

    if (!title || !modal) return;

    activeTitleId = id;

    const poster = document.getElementById("modalPoster");
    poster.src = title.image;
    poster.alt = "Poster of " + title.title;

    document.getElementById("modalGenre").textContent = title.type + " | " + title.genre;
    document.getElementById("modalTitle").textContent = title.title;
    document.getElementById("modalMeta").textContent = title.year + " | " + title.duration;
    document.getElementById("modalDescription").textContent = title.description;
    updateModalButton();

    modalVideo.classList.add("d-none");
    const trailerUnavailable = document.getElementById("trailerUnavailable");
    trailerUnavailable.classList.add("d-none");
    modalVideo.pause();
    modalVideo.removeAttribute("src");

    if (title.video) {
        modalVideo.src = title.video;
        modalVideo.load();
    } else {
        trailerUnavailable.classList.remove("d-none");
    }

    modal.show();
}


if (modalBox) {

    modalVideo.addEventListener("loadedmetadata", () => {
        modalVideo.classList.remove("d-none");
        document.getElementById("trailerUnavailable").classList.add("d-none");
    });

    modalVideo.addEventListener("error", () => {
        modalVideo.classList.add("d-none");
        document.getElementById("trailerUnavailable").classList.remove("d-none");
    });

    modalBox.addEventListener("hidden.bs.modal", () => {
        modalVideo.pause();
    });

    modalListBtn.addEventListener("click", () => {
        if (activeTitleId !== null) {
            toggleList(activeTitleId);
            updateModalButton();
        }
    });

}

document.addEventListener("click", event => {
    const trailerButton = event.target.closest("[data-trailer]");

    if (trailerButton) {
        event.stopPropagation();
        playTrailer(Number(trailerButton.dataset.trailer), trailerButton);
        return;
    }

    const infoButton = event.target.closest("[data-info]");

    if (infoButton) {
        event.stopPropagation();
        toggleInfo(Number(infoButton.dataset.info));
        return;
    }

    const listButton = event.target.closest("[data-list]");

    if (listButton) {
        event.stopPropagation();
        toggleList(Number(listButton.dataset.list));
        return;
    }

    const card = event.target.closest("[data-open]");

    if (card) {
        openDetails(Number(card.dataset.open));
    }
});

document.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-open]")) {
        event.preventDefault();
        openDetails(Number(event.target.dataset.open));
    }
});

if (searchInput && genreFilter) {
    searchInput.addEventListener("input", applyFilters);
    genreFilter.addEventListener("change", applyFilters);

    document.getElementById("clearFilters").addEventListener("click", () => {
        searchInput.value = "";
        genreFilter.value = "all";
        applyFilters();
    });
}

const signinForm = document.getElementById("signinForm");

if (signinForm) {

    signinForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("demoName");
        const email = document.getElementById("demoEmail");
        const message = document.getElementById("formMessage");

        if (name.value.trim().length < 2 || !email.checkValidity() || email.value.trim() === "") {
            message.textContent = "Please type a name (2 letters or more) and a proper email address.";
            message.className = "msg bad";
            return;
        }

        message.textContent = "Thanks " + name.value.trim() + ", the demo form worked. No account was made.";
        message.className = "msg good";
    });

}


async function loadCatalogue() {
    if (statusText) statusText.textContent = "Loading titles...";

    try {
        const response = await fetch("catalogue.json");

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("Bad data");
        }

        titles = data;
    } catch (error) {
        titles = fallbackTitles;
    }

    refreshAll();
}

if (catalogueGrid || trendingGrid || myListGrid) {
    loadCatalogue();
}
