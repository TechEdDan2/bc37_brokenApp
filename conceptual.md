### Conceptual Exercise

Answer the following questions below:

- What is a JWT?
A JSON Web Token is an open web standard for authentication and authorization. It has three parts a header, Payload, and signature. The header contains information about the token and how it is encoded. The payload is the data. The signature is the header and payload wit a secret key.

- What is the signature portion of the JWT?  What does it do?
The signature is the header and payload wit a secret key.

- If a JWT is intercepted, can the attacker see what's inside the payload?
Yes, JWTs are encoded, not encrypted, so we shouldn't use sensitive information. 

- How can you implement authentication with a JWT?  Describe how it works at a high level.
This process requires both server-side steps and some client-side steps. The server is responsible for authenticating a username and password and then it issues a JWT. The client then stores this token and includes it in the authorization header for future requests. The middleware will verify that the JWT using a secret key, between all the request being made and the result being returned.   

- Compare and contrast unit, integration and end-to-end tests.
A unit test is focused on making sure individual components work. Integration tests check how parts communicate or interact with each other. End-to-End simulates how a real user would use the project.  

- What is a mock? What are some things you would mock?
A mock simulates or imitates that response we are expecting to get. We can create a function that will return a "mock" of some external dependency, so, for example, we don't have to actually get real DB data to run a test.

- What is continuous integration?
This approach focuses on constently merging small code changes frequently, rather than wait for a major feature update or version update.

- What is an environment variable and what are they used for?
Environment variables provide information about the environment that a program is running. The information is stored outside of the source code, so that they can store API keys, secret info, etc. 

- What is TDD? What are some benefits and drawbacks?
The Test Driven Development approach or practice is to write tests that will fail (red) and then write the bare minimum amount of code to pass the test (green) and then move on or refactor and then move on. The phases are red, green, and then refactor. 

- What is the value of using JSONSchema for validation?
JSONSchema define the pattern for JSON data, so this can help with error handling. 

- What are some ways to decide which code to test?
You can focus on RESTful and CRUD approaches (create, return, update, delete) to define what tests to write, and consider edge cases related to these functionalities. 

- What does `RETURNING` do in SQL? When would you use it?
The RETURNING clause retrieves the data that has been modified during an INSERT, UPDATE, or DELETE.

- What are some differences between Web Sockets and HTTP?
I had to look this one up on geeks for geeks ("WebSocket and Its DIfference from HTTP"). HTTP is used for simple requests when a request is made and then the connection is closed. WebSockets, keep the connection open to support real-time, constent exchange of data without having to make a new request each time. 

- Did you prefer using Flask over Express? Why or why not (there is no right
  answer here --- we want to see how you think about technology)?
I'm not sure. I think I felt like I understood Flask a bit more and was more comfortable using it; however, I think Express was good, too, I just need more practice. 