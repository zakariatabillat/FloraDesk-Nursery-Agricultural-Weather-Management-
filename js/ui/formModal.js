export function initFormModal(){
    const btn=document.getElementById('add-btn');
    const dialogue=document.getElementById('plant-dialog');
    btn.addEventListener('click',()=>dialogue.showModal());
    const closeX=document.getElementById('plant-dialog-close');
    const annuler=document.getElementById('plant-cancel');
    closeX.addEventListener('click',()=>dialogue.close());
    annuler.addEventListener('click',()=>dialogue.close());
}