
function showMyPosts() {

    var user = JSON.parse(localStorage.getItem("LoggedIn Users"));

    if (!user) {
        window.location.replace("./login.html");
        return;
    }

    var getPost = JSON.parse(localStorage.getItem("userPost"));

    var myPostsContainer = document.querySelector("#myPostsContainer");

    myPostsContainer.innerHTML = "";

    if (getPost === null || getPost.length === 0) {

        myPostsContainer.innerHTML = `
            <div class="showPostuiContainer">
                <h3>No Posts Yet!</h3>
                <p>You haven't created any posts.</p>
                <a href="./dashBoard.html">Create Your First Post</a>
            </div>
        `;

        return;
    }

    var myPostCount = 0;

    for (var index = 0; index < getPost.length; index++) {

        var object = getPost[index];

        if (object.email == user.email) {

            myPostCount++;

            var privacy = "";

            if (object.privacy) {
                privacy = "Public";
            }
            else {
                privacy = "Private";
            }

            myPostsContainer.innerHTML += `
                <div class="showPostuiContainer">

                    <div class="post-header">

                        <div>
                            <h3>${object.fullName}</h3>
                            <small>${object.email}</small>
                        </div>

                        <span class="privacy-badge">
                            ${privacy}
                        </span>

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
                        onclick="updateMyPost(${index})">
                            Update
                        </button>

                        <button class="delete-btn"
                        onclick="deleteMyPost(${index})">
                            Delete
                        </button>

                    </div>

                </div>
            `;
        }
    }

    if (myPostCount === 0) {

        myPostsContainer.innerHTML = `
            <div class="showPostuiContainer">
                <h3>No Posts Yet!</h3>
                <p>You haven't created any posts.</p>
                <a href="./dashBoard.html">Create Your First Post</a>
            </div>
        `;

    }
}


// DELETE MY POST

function deleteMyPost(indexNumber) {

    var getPost = JSON.parse(localStorage.getItem("userPost"));

    var user = JSON.parse(localStorage.getItem("LoggedIn Users"));

    if (getPost[indexNumber].email !== user.email) {
        return alert("You cannot delete this post!");
    }

    getPost.splice(indexNumber, 1);

    localStorage.setItem("userPost", JSON.stringify(getPost));

    showMyPosts();

}


// UPDATE MY POST

function updateMyPost(indexNumber) {

    var getPost = JSON.parse(localStorage.getItem("userPost"));

    var user = JSON.parse(localStorage.getItem("LoggedIn Users"));

    if (getPost[indexNumber].email !== user.email) {
        return alert("You cannot update this post!");
    }

    var newTitle = prompt("Enter New Title", getPost[indexNumber].title);

    var newDiscription = prompt(
        "Enter New Description",
        getPost[indexNumber].discription
    );

    if (newTitle === null || newDiscription === null) {
        return;
    }

    getPost[indexNumber].title = newTitle;
    getPost[indexNumber].discription = newDiscription;

    localStorage.setItem("userPost", JSON.stringify(getPost));

    showMyPosts();

}


// LOGOUT

function logout() {

    localStorage.removeItem("LoggedIn Users");

    window.location.replace("./login.html");

}
