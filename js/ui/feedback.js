export function setLoading(isLoading){
    const load=document.getElementById("plants-loader");
    load.hidden=!isLoading;
}