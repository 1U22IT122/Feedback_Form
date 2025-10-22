document.getElementById("feedbackForm").addEventListener("submit", function(event){
    event.preventDefault();
    alert("Thank you! Your feedback has been submitted successfully.");
    this.reset();
});