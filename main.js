var length = +prompt("Enter password length (5 to 12)");

if (length < 5 || length > 12) {
    console.log("Invalid length! Default 8 used");
    length = 8;
}

var password = "";

for (var i = 0; i < length; i++) {
    var random = Math.floor(Math.random() * 94) + 33;
    password += String.fromCharCode(random);
}

console.log("Generated Password: " + password);