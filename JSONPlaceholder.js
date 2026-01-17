
    function getPost(index){
        let req=new XMLHttpRequest()
        req.open("GET","https://jsonplaceholder.typicode.com/posts?userId="+index)
        req.responseType="json"
        req.send()
        req.onload=function(){
            if(req.status>=200 && req.status<300){
                let posts=req.response

                document.getElementById("post").innerHTML=""

                for(p of posts){
                    let content=`
                    <div class="post">
                        <h3>${p.title}</h3>
                        <h4>${p.body}</h4>
                    </div>
                    `
                    document.getElementById("post").innerHTML+=content
                }
                
            }

        }
    }


  function getUser(){
        let req=new XMLHttpRequest()
        req.open("GET","https://jsonplaceholder.typicode.com/users")
        req.responseType="json"
        req.send()

        req.onload=function(){
            if(req.status>=200 && req.status<300){
                let posts=req.response

                document.getElementById("account").innerHTML=""

                for(p of posts){
                    let content=`
                     <div class="account" onclick="getPost(${p.id})">
                        <!-- user list here -->
                        <h3>${p.name}</h3>
                        <p>${p.email}</p>
                     </div>
                    `
                    document.getElementById("account").innerHTML+=content
                }
                
            }else{
                alert("error")}

        }
    }

    getUser()

    
    

/*
    function getUse(){
        let array;
    
        let user=new XMLHttpRequest()
        user.open("GET","https://jsonplaceholder.typicode.com/posts")
        user.responseType="json"
        user.send()

        user.onload=function(){
            let users = xhr.response;
            let sidebar = document.getElementById("sidebar");

            for(u of users){
                let create=document.createElement("div")


            }

        

            
        }



    }
    getUse()*/