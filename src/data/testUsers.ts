export interface TestUser {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export function createTestUser(): TestUser {
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 100000)}`;

  return {
    name: "QA Automation User",
    email: `qa.user.${uniqueId}@example.com`,
    password: "Test@12345",
    firstName: "QA",
    lastName: "Engineer",
    company: "QA Automation",
    address: "123 Test Street",
    country: "India",
    state: "West Bengal",
    city: "Kolkata",
    zipcode: "700001",
    mobileNumber: "9876543210",
  };
}
