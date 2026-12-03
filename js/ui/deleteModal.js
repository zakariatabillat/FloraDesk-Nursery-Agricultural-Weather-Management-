export function initDeleteModal(){
    const grid=document.getElementById('plant-grid');
    grid.addEventListener('click',(e) => {
        if(e.target.dataset.action !== "delete"){
            return;
        }
        const card = e.target.closest('.plant-card');
        const id = Number(card.dataset.id);
        console.log(id)
    });
}
   
