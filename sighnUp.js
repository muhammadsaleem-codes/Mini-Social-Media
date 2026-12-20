function authStateCheck() {
    var getLoggedInUsers=JSON.parse(localStorage.getItem('LoggedIn Users'))

    if(getLoggedInUsers !== null){
        window.location.replace('./dashBoard.html')
        return
    }
    
}
var fristName =document.querySelector('#FristName')
var lastName =document.querySelector('#LastName')
var email =document.querySelector('#email')
var password = document.querySelector("#Password")
var gender =  document.getElementsByName('gender')


function sighnUpHandler(){
    var userValue = ""
    for(var elem of gender){
        if(elem.checked){
            userValue = elem.value
        }
    }
    var userObj = {
        fristName: fristName.value,
        lastName: lastName.value,
        email: email.value,
        password: password.value,
        gender: userValue
    }

    if(!fristName.value || !lastName.value || !email.value || !password.value || !userValue){
        return alert('Required fields are missing')
    }
    var getUserObject = JSON.parse(localStorage.getItem('userInfos'))

if(getUserObject == null){
    getUserObject = []
}

for(var i = 0; i < getUserObject.length; i++){
    if(getUserObject[i].email == email.value){
        return alert('Email already exists!')
    }
}

getUserObject.push(userObj)
localStorage.setItem('userInfos', JSON.stringify(getUserObject))


alert('sighn Up successfully ')
window.location.assign('login.html')
    }

    
