var user = null
function refreshPage() {
    var headig2 = document.querySelector('#heading2')
     user = JSON.parse(localStorage.getItem("LoggedIn Users"))
     console.log("user" , user); 
       if (!user){
        window.location.replace('./login.html')
        return
       }
    headig2.innerHTML = "Email = " + user.email
  showPostUi()

}



function createPost() {
    var title = document.querySelector('#title')
   var  discription = document.querySelector('#Discription')
   var select = document.querySelector('#select')


    var isPrivacy =  false;
    if(select.value == 'Public'){
        isPrivacy= true
    }


    
    var today = new Date()
    var postObject =  {
        title: title.value,
        discription: discription.value,
        privacy: isPrivacy,
        createdAt: today.toDateString() + " - " + today.toLocaleTimeString(),
        email: user.email,
        fullName: user.fristName + " " + user.lastName
        
    }
    
    // if( !title.value || !discription.value || !isPrivacy.value){
    //     return alert('required Feiled are missing')
    // }
   var getPost =  JSON.parse(localStorage.getItem('userPost'))
   if(getPost === null){
    var arr= [postObject];
    localStorage.setItem('userPost', JSON.stringify(arr))
   }
else{
    getPost.push(postObject);
     localStorage.setItem('userPost', JSON.stringify(getPost))
    

}
    alert('Post Created successfully');
    title.value= ""
    discription.value =""
 showPostUi()   
}


function showPostUi() {

    var getPost = JSON.parse(localStorage.getItem('userPost'));
    var showPostuiContainer = document.querySelector('#showPostuiContainer');

    showPostuiContainer.innerHTML = "";

    var indexNumber = 0;

    if (getPost === null) {
        showPostuiContainer.innerHTML = `
            <div class="showPostuiContainer">
                <h3>No Posts Yet!</h3>
                <p>Be the first one to share something.</p>
            </div>
        `;
        return;
    }

    for (var object of getPost) {

        if (object.privacy || object.email == user.email) {

            var privacy = "";

            if (object.privacy) {
                privacy = "Public";
            }
            else {
                privacy = "Private";
            }

            if (object.email == user.email) {

                showPostuiContainer.innerHTML += `
                    <div class="showPostuiContainer">

                        <div class="post-header">
                            <div>
                                <h3>${object.fullName}</h3>
                                <small>${object.email}</small>
                            </div>

                            <span class="privacy-badge">${privacy}</span>
                        </div>

                        <div class="post-content">
                            <h2>${object.title}</h2>
                            <p>${object.discription}</p>
                        </div>

                        <div class="post-date">
                            ${object.createdAt}
                        </div>

                        <div class="post-buttons">
                            <button class="update-btn"
                            onclick='updatePosts(${indexNumber})'>
                                Update
                            </button>

                            <button class="delete-btn"
                            onclick='deletePosts(${indexNumber})'>
                                Delete
                            </button>
                        </div>

                    </div>
                `;

            }

            else {

                showPostuiContainer.innerHTML += `
                    <div class="showPostuiContainer">

                        <div class="post-header">
                            <div>
                                <h3>${object.fullName}</h3>
                                <small>${object.email}</small>
                            </div>

                            <span class="privacy-badge">${privacy}</span>
                        </div>

                        <div class="post-content">
                            <h2>${object.title}</h2>
                            <p>${object.discription}</p>
                        </div>

                        <div class="post-date">
                            ${object.createdAt}
                        </div>

                    </div>
                `;

            }
        }

        indexNumber++;
    }
}





function deletePosts(indexNumber){

    var getPost = JSON.parse(localStorage.getItem('userPost'));

    getPost.splice(indexNumber, 1)

    localStorage.setItem('userPost', JSON.stringify(getPost))

    showPostUi()

}



function updatePosts(indexNumber) {

    var getPost = JSON.parse(localStorage.getItem('userPost'));

    var newTitle = prompt("Enter New Title", getPost[indexNumber].title);

    var newDiscription = prompt("Enter New Description", getPost[indexNumber].discription);

    if (newTitle === null || newDiscription === null) {
        return;
    }

    getPost[indexNumber].title = newTitle;
    getPost[indexNumber].discription = newDiscription;

    localStorage.setItem('userPost', JSON.stringify(getPost));

    showPostUi();
}
function logout() {
    localStorage.removeItem('LoggedIn Users');

    window.location.replace('./login.html');
}