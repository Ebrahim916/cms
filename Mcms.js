document.addEventListener("DOMContentLoaded", function () {
    const checkbox = document.getElementById("checkbox");
    const body = document.body;
    const addContactBtn = document.getElementById("add-contact-btn");
    const closeFormBtn = document.getElementById("close-form");
    const contactFormContainer = document.getElementById("contact-form-container");
    const settingsBtn = document.getElementById("settings-btn");
    const settingsPanel = document.querySelector(".settings-panel");
    const addContactForm = document.getElementById("add-contact-form");
    const contactsContainer = document.querySelector(".contact-list");

    const allContactsTab = document.querySelector(".sidebar ul li:nth-child(1)");
    const favoritesTab = document.querySelector(".sidebar ul li:nth-child(2)");
    const familyTab = document.querySelector(".sidebar ul li:nth-child(3)");
    const workTab = document.querySelector(".sidebar ul li:nth-child(4)");
    const friendsTab = document.querySelector(".sidebar ul li:nth-child(5)");

    const searchBox = document.getElementById("search-input");
    

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    // Check Local Storage for saved theme
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        checkbox.checked = true;
    } else {
        body.classList.add("light-mode");
        checkbox.checked = false;
    }

    // Listen for the checkbox change to toggle the theme
    checkbox.addEventListener("change", function () {
        body.classList.toggle("dark-mode", checkbox.checked);
        body.classList.toggle("light-mode", !checkbox.checked);
        localStorage.setItem("theme", checkbox.checked ? "dark" : "light");
    });

    // Show the contact form when the Add Contact button is clicked
    addContactBtn.addEventListener("click", function () {
        contactFormContainer.style.display = "block";
    });

    // Hide the contact form when the Close button is clicked
    closeFormBtn.addEventListener("click", function () {
        contactFormContainer.style.display = "none";
    });

    // Toggle the settings panel when the settings button is clicked
    settingsBtn.addEventListener("click", function () {
        settingsPanel.classList.toggle("open");
    });

    // Function to display contacts with filtering by category or search term
    function displayContacts(filter = "all", searchTerm = "") {
        contactsContainer.innerHTML = "";

        let filteredContacts = contacts;

        // Apply category filter
        if (filter === "favorites") {
            filteredContacts = contacts.filter(contact => contact.isFavorite);
        } else if (filter === "Family") {
            filteredContacts = contacts.filter(contact => contact.category === "Family");
        } else if (filter === "Work") {
            filteredContacts = contacts.filter(contact => contact.category === "Work");
        } else if (filter === "Friends") {
            filteredContacts = contacts.filter(contact => contact.category === "Friends");
        }

        // Apply search term filter
        if (searchTerm) {
            filteredContacts = filteredContacts.filter(contact => {
                return contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    contact.phoneNo.includes(searchTerm);
            });
        }

        // Sort contacts alphabetically
        filteredContacts.sort((a, b) => a.name.localeCompare(b.name));

        // Show "No contacts found" if no contacts match the filter
        if (filteredContacts.length === 0) {
            contactsContainer.innerHTML = "<p>No contacts found</p>";
        } else {
            filteredContacts.forEach((contact, index) => {
                displayContact(contact, index);
            });
        }
    }
    displayContacts();


    // Function to create and show a contact card
    function displayContact(contact, index) {
        const contactDiv = document.createElement("div");
        contactDiv.classList.add("contacts");
        contactDiv.innerHTML = `
            <div class="avatar">${contact.name.charAt(0)}</div>
            <div class="names">${contact.name}</div>
            <div class="actions">
                <i class="fa-regular fa-heart ${contact.isFavorite ? 'fa-solid' : ''}" data-index="${index}"></i>
                <i class="fa-solid fa-trash" data-index="${index}"></i>
            </div>
        `;

        contactsContainer.appendChild(contactDiv);
    }

    // Function to save contacts to localStorage
    function saveContacts() {
        localStorage.setItem("contacts", JSON.stringify(contacts));
    }

    // Event listener for form submission
    addContactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phoneNo = document.getElementById("phone_no").value;
        const country = document.getElementById("country-contact").value;
        const category = document.getElementById("contact-category").value;

        const newContact = { name, email, phoneNo, country, category, isFavorite: false };

        contacts.push(newContact);
        saveContacts();

        displayContacts();

        addContactForm.reset();
        document.getElementById("contact-form-container").style.display = "none";
    });

    // Handle favorite toggle and delete actions
    contactsContainer.addEventListener("click", function (e) {
        const index = e.target.getAttribute("data-index");
        if (e.target.classList.contains("fa-heart")) {
            contacts[index].isFavorite = !contacts[index].isFavorite;
            saveContacts();
            displayContacts();
        } else if (e.target.classList.contains("fa-trash")) {
            contacts.splice(index, 1);
            saveContacts();
            displayContacts();
        }
    });

    // Tab switching event listeners
    allContactsTab.addEventListener("click", () => displayContacts("all"));
    favoritesTab.addEventListener("click", () => displayContacts("favorites"));
    familyTab.addEventListener("click", () => displayContacts("Family"));
    workTab.addEventListener("click", () => displayContacts("Work"));
    friendsTab.addEventListener("click", () => displayContacts("Friends"));

    // Listen for search input change
    searchBox.addEventListener("input", function () {
        const searchTerm = searchBox.value.trim();
        displayContacts("all", searchTerm); // Pass search term to the displayContacts function
    });

    // Load and display contacts on page load
    displayContacts();
});
