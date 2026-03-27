const { faker } = require('@faker-js/faker');
const env = require('./env');

function generateUser() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    phone: faker.string.numeric(10),
    password: env.loginPassword,
  };
}

module.exports = { generateUser };