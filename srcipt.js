const users = [
  {
    name: "Aman Chaudhary",
    pic: "https://images.unsplash.com/photo-1773240306707-2a07fc569fde?w=600&auto=format&fit=crop&q=60",
    bio: "silent chaos in a loud world | not for everyone"
  },
  {
    name: "Anshul Verma",
    pic: "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
    bio: "building dreams with code | frontend lover"
  },
  {
    name: "Sneha Sharma",
    pic: "https://img.freepik.com/free-photo/young-woman-blue-sweater-autumn-park_1303-11368.jpg?semt=ais_hybrid&w=740&q=80",
    bio: "design speaks louder than words | UI soul"
  },
  {
    name: "Vikas Yadav",
    pic: "https://images.unsplash.com/photo-1712097244802-f114ec50289c?w=600&auto=format&fit=crop&q=60",
    bio: "backend brain | logic over emotions"
  },
  {
    name: "Pooja Singh",
    pic: "https://media.istockphoto.com/id/1313502972/photo/portrait-of-beautiful-woman-having-fun.jpg?s=612x612&w=0&k=20&c=DHGWp3wIoSlpjK9xFdARpgpyo4t-hIzuqOSx5ZyRsHA=",
    bio: "creating pixels with passion | creative mind"
  },
  {
    name: "Karan Malhotra",
    pic: "https://plus.unsplash.com/premium_photo-1663047203636-5dcc8fb6eb81?w=600&auto=format&fit=crop&q=60",
    bio: "debugging life one bug at a time"
  },
  {
    name: "Neha Gupta",
    pic: "https://img.freepik.com/free-photo/young-beautiful-woman-pink-warm-sweater-natural-look-smiling-portrait-isolated-long-hair_285396-896.jpg",
    bio: "coffee + code = happiness"
  },
  {
    name: "Arjun Mehta",
    pic: "https://static.vecteezy.com/system/resources/thumbnails/005/346/410/small/close-up-portrait-of-smiling-handsome-young-caucasian-man-face-looking-at-camera-on-isolated-light-gray-studio-background-photo.jpg",
    bio: "full stack explorer | always learning"
  }
];

const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".inp");

  const msg = document.createElement("h2");
  msg.style.color = "white";
  msg.style.textAlign="center";
  msg.style.marginTop = "40px";
  msg.style.fontWeight = "bold";
  cardsContainer.after(msg);

function createCard(user) {
  return `
    <div class="card">
        <img src="${user.pic}" class="bg-img">

        <div class="blurred-layer"
             style="background-image:url(${user.pic})">
        </div>

        <div class="content">
            <h3>${user.name}</h3>
            <p>${user.bio}</p>
        </div>
    </div>
  `;
}


function showUsers(arr) {
  cardsContainer.innerHTML = arr.map(createCard).join("");
}

showUsers(users);

inp.addEventListener("input", () => {

  const value = inp.value.toLowerCase().trim();

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(value)
  );

  showUsers(filtered);

  if(filtered.length === 0){
    msg.textContent=`User Not Found`
    msg.style.display = "block";
  }else{
    msg.style.display = "none";
  }
});