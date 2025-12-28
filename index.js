const storiesBar = document.getElementById("storiesBar");
const storyViewer = document.getElementById("storyViewer");
const storyImage = document.getElementById("storyImage");
const prevStoryBtn = document.getElementById("prevStory");
const nextStoryBtn = document.getElementById("nextStory");
const closeStoryBtn = document.getElementById("closeStory");

let stories = [];
let currentIndex = 0;

fetch("stories.json")
  .then((res) => res.json())
  .then((data) => {
    stories = data;
    renderThumbnails();
  });

function renderThumbnails() {
  stories.forEach((story, index) => {
    const img = document.createElement("img");
    img.src = story.image;
    img.className = "story-thumb";
    img.onclick = () => openStory(index);
    storiesBar.appendChild(img);
  });
}
function openStory(index) {
  currentIndex = index;
  storyImage.src = stories[currentIndex].image;
  storyViewer.classList.remove("hidden");
}

function showNext() {
  if (currentIndex < stories.length - 1) {
    currentIndex++;
    storyImage.src = stories[currentIndex].image;
  }
}

function showPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    storyImage.src = stories[currentIndex].image;
  }
}
nextStoryBtn.addEventListener("click", showNext);
prevStoryBtn.addEventListener("click", showPrev);

closeStoryBtn.addEventListener("click", () => {
  storyViewer.classList.add("hidden");
});
