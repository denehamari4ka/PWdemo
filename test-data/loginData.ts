export const invalidLogins = [
  {
    id: "TC-201",
    name: "wrong password",
    email: "user@test.com",
    password: "wrong123",
    error: "...",
  },
];

export const blockedLogins = [
  { id: "TC-202", name: "empty email", email: "", password: "123456" },
  {
    id: "TC-203",
    name: "empty password",
    email: "user@test.com",
    password: "",
  },
  {
    id: "TC-204",
    name: "invalid email format",
    email: "not-an-email",
    password: "123456",
  },
];
