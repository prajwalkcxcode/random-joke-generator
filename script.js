const joke = document.getElementById("joke");
const type = document.getElementById("type");
const answer = document.getElementById("answer");
const btn = document.getElementById("btn");
const img = document.getElementById("img");

async function getJoke() {
  const url = "https://official-joke-api.appspot.com/random_joke";
  const response = await fetch(url);
  try {
    if (!response.ok) throw new Error("No Jokes Sorry");
    const result = await response.json();

    type.innerText =
      result.type.charAt(0).toUpperCase() +
      result.type.slice(1).toLowerCase() +
      " joke";
    joke.innerText = result.setup;
    answer.innerText = result.punchline;
  } catch (error) {
    console.log(error);
  }
}

btn.addEventListener("click", () => {
  getJoke();
  img.classList.remove("hidden");
});
