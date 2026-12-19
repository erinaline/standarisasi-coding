
const User = require('../src/User');

describe('User Class Testing', () => {

  test('should create a valid user', () => {
    const user = new User('Budi', 'budi@gmail.com', 20);
    expect(user.name).toBe('Budi');
  });

  test('should return user name', () => {
    const user = new User('Budi', 'budi@gmail.com', 20);
    expect(user.getName()).toBe('Budi');
  });

  test('should return user email', () => {
    const user = new User('Budi', 'budi@gmail.com', 20);
    expect(user.getEmail()).toBe('budi@gmail.com');
  });

  test('should return user age', () => {
    const user = new User('Budi', 'budi@gmail.com', 20);
    expect(user.getAge()).toBe(20);
  });

  test('should reject empty name', () => {
    expect(() => new User('', 'budi@gmail.com', 20))
      .toThrow('Name required');
  });

  test('should reject whitespace name', () => {
    expect(() => new User('   ', 'budi@gmail.com', 20))
      .toThrow('Name required');
  });

  test('should reject invalid email', () => {
    expect(() => new User('Budi', 'email-salah', 20))
      .toThrow('Invalid email');
  });

  test('should reject negative age', () => {
    expect(() => new User('Budi', 'budi@gmail.com', -1))
      .toThrow('Invalid age');
  });

  test('should reject age above 150', () => {
    expect(() => new User('Budi', 'budi@gmail.com', 151))
      .toThrow('Invalid age');
  });

});
