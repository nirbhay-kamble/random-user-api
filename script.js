async function getUser() {
    const res= await fetch("https://randomuser.me/api/");
    const data= await res.json();

    const user= data.results[0];

    document.getElementById("avatar").src=user.picture.large;
    document.getElementById("name").innerHTML=user.name.first + user.name.last;
    document.getElementById("email").innerHTML=user.email;
    
}

getUser();