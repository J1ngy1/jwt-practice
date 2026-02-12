const API = "http://localhost:5000";

export async function signup(username, password) {
  return fetch(API + "/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
}

export async function login(username, password) {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  return res.json();
}

export async function getProfile(token) {
  const res = await fetch(API + "/user/me", {
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  return res;
}

export async function refreshToken(refreshToken) {
  const res = await fetch(API + "/auth/refresh", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: refreshToken }),
  });

  return res.json();
}
