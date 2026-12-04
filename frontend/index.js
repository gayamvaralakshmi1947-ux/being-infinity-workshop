var users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;
function toggleUser(){
    curId=(curId+1)%users.length;
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
}


function myRandomUser() {
    fetch("/api/users/randomuser")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var imageElement = document.getElementById("user-image");
            var nameElement = document.getElementById("user-name");
            var genderElement = document.getElementById("user-gender");
            imageElement.src = data.image;
            nameElement.innerHTML = data.name;
            genderElement.innerHTML = data.gender;
        })
        .catch(function(error) {
            console.log('Error fetching my random user:', error);
        });
}
function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var imageElement = document.getElementById("user-image");
            var nameElement = document.getElementById("user-name");
            var genderElement = document.getElementById("user-gender");
            imageElement.src = data.results[0].picture.large;
            nameElement.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            genderElement.innerHTML = data.results[0].gender;
        })
        .catch(function(error) {
            console.log('Error fetching random user:', error);
        });
}