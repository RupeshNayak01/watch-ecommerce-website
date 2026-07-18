// JS for form validation
function validateFeedback() {
    var l1 = document.forms["feedback"]["fname"].value;
    var l2 = document.forms["feedback"]["lname"].value;
    var l3 = document.forms["feedback"]["email"].value;
    var l4 = document.forms["feedback"]["phone"].value;
    var l5 = document.forms["feedback"]["message"].value;
    
    if (l1 == "" || l2 == "" || l3 == "" || l4 == "" || l5 == ""){
        alert("Empty field found. Please fill the feedback form."); //popup message when empty field found
    }
    else {
        alert("Thank you for your feedback!"); //popup message after successful feedback submisiion
    }
}

document.addEventListener('DOMContentLoaded', () => { // Ensures that the JS code runs only after fully loading HTML document
    // JS for Dynamic greeting message with current time
    function updateGreetingClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        let greeting;

        if (hours < 12) {
            greeting = 'Good Morning!';
        } else if (hours < 18) {
            greeting = 'Good Afternoon!';
        } else {
            greeting = 'Good Evening!';
        }

        const timeString = `${hours.toString().padStart(2, '0')}:${minutes}:${seconds}`;
        document.getElementById('greetingClock').textContent = `${greeting} The time is ${timeString}.`;
    }

    setInterval(updateGreetingClock, 1000); // Update the clock every second
    updateGreetingClock(); // Initial call to display the current time and greeting immediately
});

