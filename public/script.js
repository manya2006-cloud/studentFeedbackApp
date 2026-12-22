
const feedbackForm = document.getElementById("feedbackForm");
const message = document.getElementById("message");
const feedbackList = document.getElementById("feedbackList");

// Display all feedback
function loadFeedback() {

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbackList.innerHTML = "";

    if (feedbacks.length === 0) {
        feedbackList.innerHTML =
            '<p class="empty">No feedback submitted yet.</p>';
        return;
    }

    feedbacks.forEach(function(item, index) {

        const card = document.createElement("div");
        card.className = "feedback-card";

        const name = document.createElement("p");
        name.textContent = "Name: " + item.name;

        const department = document.createElement("p");
        department.textContent = "Department: " + item.department;

        const feedback = document.createElement("p");
        feedback.textContent = "Feedback: " + item.feedback;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteFeedback(index);
        });

        card.appendChild(name);
        card.appendChild(department);
        card.appendChild(feedback);
        card.appendChild(deleteButton);

        feedbackList.appendChild(card);
    });
}

// Submit feedback
feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const department = document.getElementById("department").value;
    const feedback = document.getElementById("feedback").value.trim();

    if (!name || !department || !feedback) {
        message.textContent = "Please fill all fields.";
        return;
    }

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbacks.push({
        name: name,
        department: department,
        feedback: feedback
    });

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    message.textContent = "Feedback submitted successfully!";

    feedbackForm.reset();

    loadFeedback();
});

// Delete feedback
function deleteFeedback(index) {

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbacks.splice(index, 1);

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    loadFeedback();
}

// Load feedback when page opens
loadFeedback();
