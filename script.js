const songs = [
  { title: "Chill Lofi", category: "lofi", src: "songs/lofi1.mp3" },
  { title: "Night Sad Lofi", category: "sad", src: "songs/sad1.mp3" },
  { title: "Romantic Vibes", category: "romantic", src: "songs/romantic1.mp3" }
];

let currentCategory = "lofi";
let currentList = [];
let currentIndex = 0;
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const songList = document.getElementById("song-list");
const audio = document.getElementById("audio");
const nowPlaying = document.getElementById("now-playing");
const likeBtn = document.getElementById("likeBtn");

function displaySongs(list) {
  songList.innerHTML = "";
  currentList = list;

  list.forEach((song, index) => {
    const div = document.createElement("div");
    div.className = "song";
    div.innerHTML = `
      ${song.title}
      ${favorites.includes(song.title) ? "❤️" : ""}
    `;
    div.onclick = () => playSong(index);
    songList.appendChild(div);
  });
}

function filterSongs(category) {
  currentCategory = category;
  const filtered = songs.filter(s => s.category === category);
  displaySongs(filtered);
}

function searchSong() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = songs.filter(
    s => s.category === currentCategory && s.title.toLowerCase().includes(value)
  );
  displaySongs(filtered);
}

function playSong(index) {
  currentIndex = index;
  const song = currentList[index];
  audio.src = song.src;
  audio.play();
  nowPlaying.innerText = "Now Playing: " + song.title;
  updateLikeButton(song.title);
}

audio.addEventListener("ended", () => {
  currentIndex++;
  if (currentIndex < currentList.length) {
    playSong(currentIndex);
  }
});

function toggleLike() {
  const song = currentList[currentIndex];
  if (!song) return;

  if (favorites.includes(song.title)) {
    favorites = favorites.filter(f => f !== song.title);
  } else {
    favorites.push(song.title);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateLikeButton(song.title);
  displaySongs(currentList);
}

function updateLikeButton(title) {
  likeBtn.innerText = favorites.includes(title) ? "❤️ Liked" : "🤍 Like";
}

function showFavorites() {
  const favSongs = songs.filter(s => favorites.includes(s.title));
  displaySongs(favSongs);
}

filterSongs("lofi");
