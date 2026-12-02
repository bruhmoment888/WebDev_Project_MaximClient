function validateForm(event) {
    event.preventDefault();  
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    if (name == "" || email == "") {
	    alert("Name and email are required");
        return;
    }
    else{
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
        alert("Please enter a valid email address");
        return;
    }
  }
}