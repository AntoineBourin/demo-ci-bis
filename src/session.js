// Session de l'utilisateur. La variable token est privée au module.
let token = "dev-token";

export function getToken() {
  return token;
}

export function expireSession() {
  token = null;
}
