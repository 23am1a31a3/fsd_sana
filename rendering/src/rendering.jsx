import React, { useState } from "react";
function Rendering() {
const [isLoggedIn, setIsLoggedIn] = useState(false);

let message;
if (isLoggedIn) {
message = <h2>Welcome Back, User!</h2>;
} else {
message = <h2>Please Login to Continue </h2>;
}
return (
<div>
<h1>If-Else Conditional Rendering</h1>
{message}
<button
onClick={() => setIsLoggedIn(!isLoggedIn)}>
{isLoggedIn ? "Logout" : "Login"}
</button>
</div>
);
}

export default Rendering