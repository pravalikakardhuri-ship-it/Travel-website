document.getElementById("bookingForm")?.addEventListener("submit", function(e) {
e.preventDefault();
let name = document.getElementById("name").value;
let destination = document.getElementById("destination").value;
if (name === "" || destination === "") {
alert("Please fill all fields");
} else {
alert(`Thank you ${name}, your trip to ${destination} is booked!`);
}
});


// Gallery Modal
function openModal(src) {
document.getElementById("modal").style.display = "block";
document.getElementById("modalImg").src = src;
}
function closeModal() {
document.getElementById("modal").style.display = "none";
}