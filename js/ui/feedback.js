export function setLoading(isLoading){
    const load=document.getElementById("plants-loader");
    load.hidden=!isLoading;
}

export function showError(message) {
    const error=document.getElementById("plants-error");
    error.textContent=message;
    error.hidden = false;
}