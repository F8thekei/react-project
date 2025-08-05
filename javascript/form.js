function showInfo() {
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let color = document.getElementById("color").value.trim();

    if(!name || !age || !color || isNaN(age)){
        alert("please fill all fields correctly")
        return;
    }
    let display = document.getElementById("displayInfo");
    display.innerHTML = `Hello ${name} you are ${age} years old and your favorite color is ${color}`
    display.style.display = "block"
}
function showModal(){
        let modal = document.getElementById("modal")
        let name = document.getElementById("name").value.trim();
        let age = document.getElementById("age").value.trim();
        let color = document.getElementById("color").value.trim();

        if(!name || !age || !color || isNaN(age)){
        alert("please fill all fields correctly")
        return;
         }
         document.getElementById("modalInfo").innerHTML = `
         <strong>Name:</strong>${name}<br>
         <strong>Age:</strong>${age}<br>
         <strong>Favorite Color:</strong>${color}<br>
         `;
          modal.style.display = "flex";
    }
    function closeModal(){
        modal.style.display = "none";
    }
    window.showInfo=showInfo;
    window.showModal=showModal;
    window.closeModal=closeModal;

