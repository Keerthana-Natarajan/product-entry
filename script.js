        //login 
    document.getElementById("loginForm").addEventListener("submit",(msg)=>{
        msg.preventDefault();
    
        let username =document.getElementById("username").value.trim();
        let password = document.getElementById("password").value.trim();


        if(username==="admin" && password==="admin@123"){
            alert("login successfull")
            window.location.href = "dashboard.html";
        }
         else {
            alert("Invalid username or password!");
        }

    })


 
       
   