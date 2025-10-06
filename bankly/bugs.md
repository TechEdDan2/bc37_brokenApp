** Document your bugs here **
- BUG # 1 Starting with Auth routes. The /register route doesn't handle missing required data.  

- Wrote tests to check additional log in combinations, but this worked with no issues

- BUG # 2 I compared this the authUser function to the authenticateJWT() function in the ExpressMessagely Exercise and noticed jwt.verify(token, SECRET_KEY), not jwt.decode(token), so I wrote a test with a bad JWT. Checking a protected route /users to see if the JWT is valid. I expected to see 401 Unauthorized, but got a 200 status code. Verify checks the token with the SECRET_KEY, whereas DECODE just sees if their is a token.   

- BUG #? Not sure if this is correct, but the Original Line 41 in routes auth.js, seemed to be missing the await keyword: "let user = User.authenticate(username, password);" I went back to review my notes from lessons 30.2 and 30.3 and looked at other apps, like Express Messagely and they awaited the request to return queried data from the DB. 


