export function renderKpis(plants){
    const kpiReferences=document.getElementById('kpi-references');
    kpiReferences.textContent=plants.length;
    let totalQuantity = 0;
    let totalValue = 0;
    plants.forEach((p) => {
        totalQuantity += p.quantite;
        totalValue += p.quantite * p.prix;
    });
    const kpiQuantity= document.getElementById('kpi-quantity');
    kpiQuantity.textContent=totalQuantity;
    const kpiValue= document.getElementById('kpi-value');
    kpiValue.textContent= totalValue;
}