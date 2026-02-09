export const getUsers = () =>
  JSON.parse(localStorage.getItem("users")) || [];

export const setUsers = (users) =>
  localStorage.setItem("users", JSON.stringify(users));
