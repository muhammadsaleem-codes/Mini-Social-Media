

function fetchUserData(params) {
var  FristName  = document.querySelector('#FristName')
var  LastName = document.querySelector('#LastName')
var  gender = document.querySelector('#gender')
var  email = document.querySelector('#email')
var  password = document.querySelector('#password')
    // console.log( "FristName", FristName);
    // console.log("lastName", LastName);
    // console.log('email',email);
    // console.log("gender",gender);
    // console.log("password",password);

    var getLoggedInUser = JSON.parse(localStorage.getItem('LoggedIn Users'))
    

    FristName.value= getLoggedInUser.fristName
    LastName.value=getLoggedInUser.lastName
    gender.value=getLoggedInUser.gender
    email.value=getLoggedInUser.email
    password.value=getLoggedInUser.password
}



function updateProfile() {
    var FristName = document.querySelector('#FristName')
    var LastName = document.querySelector('#LastName')
    var gender = document.querySelector('#gender')
    var password = document.querySelector('#password')
    var email = document.querySelector('#email')

    var object = {
        fristName: FristName.value,
        lastName: LastName.value,
        gender: gender.value,
        email: email.value,
        password: password.value
    }

    localStorage.setItem('LoggedIn Users', JSON.stringify(object))

    var users = JSON.parse(localStorage.getItem('userInfos'))

    var findValue = users.findIndex(function (user) {
        if (user.email === email.value) {
            return true
        }
    })

        users.splice(findValue, 1, object)
        localStorage.setItem('userInfos', JSON.stringify(users))
        alert('Profile Updated Successfully')
}



function logout() {
    localStorage.removeItem('LoggedIn Users');

    window.location.replace('./login.html');
}