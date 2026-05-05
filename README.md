# Lab 5 - Starter

Make sure you make a PR to your own repo's main and not the class' repo!! Otherwise you will lose points!!

## Name

Yanbai Li

## Lab Partner

None

## Check Your Understanding

1. I would not use only a unit test to test the full "message" feature of a messaging application, because sending a message involves multiple parts working together, such as the input box, send button, backend/server, database, and possibly another user's screen. A unit test could test a small helper function inside the feature, but the whole feature would be better tested with an integration or end-to-end test.

2. Yes, I would use a unit test to test the "max message length" feature, because it is a small and isolated piece of logic. For example, I can test that a message with 80 characters is allowed and a message with more than 80 characters is rejected. This is a good fit for unit testing because the expected result is clear and does not require testing the whole application.
