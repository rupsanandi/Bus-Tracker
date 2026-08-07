document.addEventListener("DOMContentLoaded",() => {
    initSearchFilter();

function initSearchFilter(){
    const serachInput = document.getElementById("searchBusNumber");
    const sourceSelect = document.getElementById("searchsource");
    const destSelect = document.getElementById("searchDestination");
    const searchBtn= document.getElementById("searchBtn");

    const searchResultsContainer = document.getElementById("saerchResultContainer");
    const searchResultsContainer = document.getElementById("saerchResultCount");

    populaterDropdpwnOptions(sourceSelect,destSelect);
    if(serachInput)serachInput.addEventListener("input",filterBuses);
    if(sourceSelect)serachInput.addEventListener("change",filterBuses);
    if(destSelect)destSelect.addEventListener("change",filterBuses);
    if(searchBtn){
        searchBtn.addEventListener("click",(e) =>{
            e.preventDefault();
            filterBuses();

        });
    }


    function populaterDropdpwnOptions(sourcesElect,dataselect){
        if(!sourceSelect || !destSelect)return;
        const sources = [...new set(busData.map(b=> b.source))]();
    }







    if(searchResultCount) {
        searchResultsCount.textContent=`showing ${filterd.length} matching $filtered.length ===1 ? "bus" ;"buses"}`;
    }

    if(filterBuses.length === 0) {
        searchResultsContainer.innerHTML=`
        <tr>
        <td colspan="6" style="text-align; center;padding:40px; color:(--secondary);">
        
    }
}