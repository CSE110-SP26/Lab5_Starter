// unit.test.js

import {
  isPhoneNumber,
  isEmail,
  isStrongPassword,
  isDate,
  isHexColor,
} from '../code-to-unit-test/unit-test-me';

// isPhoneNumber
test('(123) 456-7890 is a valid phone number', () => {
  expect(isPhoneNumber('(123) 456-7890')).toBe(true);
});
test('123-456-7890 is a valid phone number', () => {
  expect(isPhoneNumber('123-456-7890')).toBe(true);
});
test('12345 is not a valid phone number', () => {
  expect(isPhoneNumber('12345')).toBe(false);
});
test('abc-def-ghij is not a valid phone number', () => {
  expect(isPhoneNumber('abc-def-ghij')).toBe(false);
});

// isEmail
test('user@example.com is a valid email', () => {
  expect(isEmail('user@example.com')).toBe(true);
});
test('test@mail.org is a valid email', () => {
  expect(isEmail('test@mail.org')).toBe(true);
});
test('missingatsign.com is not a valid email', () => {
  expect(isEmail('missingatsign.com')).toBe(false);
});
test('user@.com is not a valid email', () => {
  expect(isEmail('user@.com')).toBe(false);
});

// isStrongPassword
test('Abcd1234 is a strong password', () => {
  expect(isStrongPassword('Abcd1234')).toBe(true);
});
test('hello_World1 is a strong password', () => {
  expect(isStrongPassword('hello_World1')).toBe(true);
});
test('1startsWithNumber is not a strong password', () => {
  expect(isStrongPassword('1startsWithNumber')).toBe(false);
});
test('hi is not a strong password (too short)', () => {
  expect(isStrongPassword('hi')).toBe(false);
});

// isDate
test('12/25/2023 is a valid date', () => {
  expect(isDate('12/25/2023')).toBe(true);
});
test('1/1/2000 is a valid date', () => {
  expect(isDate('1/1/2000')).toBe(true);
});
test('13-06-2023 is not a valid date (wrong separator)', () => {
  expect(isDate('13-06-2023')).toBe(false);
});
test('2023/12/25 is not a valid date (wrong order)', () => {
  expect(isDate('2023/12/25')).toBe(false);
});

// isHexColor
test('#ff0000 is a valid hex color', () => {
  expect(isHexColor('#ff0000')).toBe(true);
});
test('abc is a valid 3-character hex color', () => {
  expect(isHexColor('abc')).toBe(true);
});
test('gggggg is not a valid hex color', () => {
  expect(isHexColor('gggggg')).toBe(false);
});
test('#12345 is not a valid hex color (5 digits)', () => {
  expect(isHexColor('#12345')).toBe(false);
});