// const url = "https://api.github.com/users/leigh-ross";
// const callback = (response) => console.log(response.json()); // .json() is an instance method that exists for all Response objects.
// fetch(url).then(callback);

/*
const url = "https://api.github.com/users/SallyMcGrath";
fetch(url).then((response) => response.json());

// inlining the callback in a .then() method.
getting the entire response takes a long time
*/

// const getProfile = (url) => {
//   return fetch(url)
//     .then((response) => response.json()) // This callback consumes the response string and parses it as JSON into an object.
//     .then((data) => data.html_url) // This callback takes the object and gets one property of it.
//     .then((htmlUrl) => console.log(htmlUrl)); // This callback logs that property.
// };
// getProfile("https://api.github.com/users/leigh-ross");
// getting a piece takes less time

const getProfiles = async (url) => url;

console.log(getProfiles("hello"));
// Logs a Promise.

getProfiles("hello").then((value) => console.log(value));
// Logs a value

const getProfile = async (url) => {
  // the async keyword tells us this function handles a time problem
  const response = await fetch(url);
  return response.json();
};

getProfile("https://api.github.com/users/SallyMcGrath").then(
  (response) => console.log(response)
  // logs the user data inside the promise object
);
