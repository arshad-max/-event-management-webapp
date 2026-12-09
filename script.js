
// Predefined Events
let events = [
    {
        id: 1,
        name: "Tech Innovation Summit",
        date: "2026-12-20",
        description: "A conference about modern technology and innovation."
    },
    {
        id: 2,
        name: "Web Development Workshop",
        date: "2026-12-15",
        description: "Learn HTML, CSS and JavaScript."
    },
    {
        id: 3,
        name: "University Sports Day",
        date: "2026-11-20",
        description: "A day full of sports and activities."
    }
];

// Get HTML Elements
const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

// Display Events
function displayEvents(eventArray) {

    eventList.innerHTML = "";

    eventArray.forEach(function(event) {

        const card = document.createElement("div");
        card.className = "event-card";

        // Check whether event is in the past
        const today = new Date().toLocaleDateString("en-CA");
        
        if (event.date < today) {
            card.classList.add("past-event");
        }

        const title = document.createElement("h3");
        title.textContent = event.name;

        const date = document.createElement("p");
        date.textContent = "Date: " + event.date;

        const description = document.createElement("p");
        description.textContent = event.description;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Delete Event
        deleteButton.addEventListener("click", function() {

            events = events.filter(function(item) {
                return item.id !== event.id;
            });

            displayEvents(events);
        });

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(description);
        card.appendChild(deleteButton);

        eventList.appendChild(card);
    });
}

// Sort Events by Date
function sortEvents() {

    events.sort(function(a, b) {
        return new Date(a.date) - new Date(b.date);
    });

    displayEvents(events);
}

// Add New Event
eventForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    // Validate Form
    if (name === "" || date === "" || description === "") {

        message.textContent = "Please fill in all fields!";
        message.style.color = "red";

        return;
    }

    // Create New Event
    const newEvent = {
        id: Date.now(),
        name: name,
        date: date,
        description: description
    };

    events.push(newEvent);

    // Clear Form
    eventForm.reset();

    message.textContent = "Event added successfully!";
    message.style.color = "green";

    // Sort and Display
    sortEvents();
});

// Search Events
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredEvents = events.filter(function(event) {

        return event.name.toLowerCase().includes(searchValue) ||
               event.date.includes(searchValue);

    });

    displayEvents(filteredEvents);
});

// Initial Display
sortEvents();
