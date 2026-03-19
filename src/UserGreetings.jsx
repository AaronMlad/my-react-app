function UserGreetings({username = 'Guest', isLoggedIn = false}) {
    const loggedInMsg = <h2 className="welcome-msg">Welcome, {username}!</h2>
    const loggedOutMsg = <h2 className="log-in-prompt">Please log in, {username}!</h2>

    return isLoggedIn ? loggedInMsg : loggedOutMsg
}

export default UserGreetings