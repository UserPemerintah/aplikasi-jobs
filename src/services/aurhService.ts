export async function loginService(email: string, password: string) {
  if (email == "admin@gmail.com" && password == "admin") {
    return true;
  }
}
