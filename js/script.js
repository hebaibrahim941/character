apiLink = "https://pokeapi.co/api/v2/pokemon/9" //remove last one to add your chosen one
async function fetchData(url){
    try{
        const response=await fetch(url)
        const values=await response.json();
        return values;
    }
    catch{
        console.error("page not found")
    }
}
async function addUserData(){
    let charResult=await fetchData(apiLink)
    document.querySelector(".num").innerText=charResult.id;
    document.querySelector(".name").innerText=charResult.name;
    document.querySelector(".type-grass").innerHTML=charResult.type-grass;
    document.querySelector(".type-poison").innerText=charResult.type-poison;
        }


addUserData()