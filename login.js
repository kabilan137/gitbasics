function check() {
    let us;
    let pass;
    let pr;
    let u="Kabilan";
    let p="123";
     us = document.getElementById('names').value;
    pass = document.getElementById('pwd').value;
    if(!document.getElementsByTagName("p")[0]){
     pr=document.createElement("p");
          document.body.appendChild(pr); 
          pr.style.textAlign="center"
    }
    const x = document.getElementsByTagName("p")[0];
    if (us == u &&pass == p) {
        x.innerText="Login successfully";
    } else {
        x.innerText="Incorrect username or password";
       
    } 
    if(us && pass){
clearFieldsInForm();
    }
}
function clearFieldsInForm() {
    document.getElementById('names').value = null;
    document.getElementById('pwd').value = null;

}
