import React from "react"

// function Login(){

  
//     let isLogged=true;
// if(isLogged){
//     return <button>logout</button>
// }
// else{
//     return <button>login</button>
// }
// }



//terinary operator


// function Login(){
    // let marks=80;
    // return(
    //     <div>
    //         {marks>=35? <h1>pass</h1>:<h1>fail</h1>}
    //     </div>
    // );



    //logical And


    // let isLoggedIn=true;
    // return(
    //     <div>
    //         <h1>welcome</h1>
    //         {isLoggedIn && <h2>Dashboard</h2>}
    //     </div>
    // )
// }




//element variables
function Login() {
    let isLoggedIn = true;

    let message;

    if (isLoggedIn) {
        message = <h1>Welcome User</h1>;
    } else {
        message = <h1>Please Login</h1>;
    }

    return (
        <div>
            {message}
        </div>
    );
}





export default Login;