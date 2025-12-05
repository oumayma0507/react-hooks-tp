export async function getNotifications() {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=3");
  return res.json();
}
