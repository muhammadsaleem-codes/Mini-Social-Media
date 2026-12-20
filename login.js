function authStateCheck() {
    var getLoggedInUsers=JSON.parse(localStorage.getItem('LoggedIn Users'))

    if(getLoggedInUsers !== null){
        window.location.replace('./dashBoard.html')
        return
    }
    
}



function loginHandler() {
    var email = document.querySelector('#email')
    var password = document.querySelector("#Password")
  if(!email.value || !password.value){
    return alert("required Feilds are missing")
  }
    var getUsers = JSON.parse(localStorage.getItem('userInfos'))

    if (getUsers !== null) {
        var users = getUsers.find(function (val, index) {
            if (val.email == email.value) {
                return true
            }
        })

        if (!users) {
            return alert('Email address is Invalid')
        }

        if (users.password === password.value) {
            alert('Successfully logged In')

            localStorage.setItem("LoggedIn Users", JSON.stringify(users))

            window.location.assign('dashBoard.html')
        }
        else {
            return alert('Password is invalid')
        }
    }
    else {
        return alert('No users found')
    }
}
