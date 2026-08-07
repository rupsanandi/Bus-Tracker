document.addEventListener("DOMcontentLoaded",() => {
    initModelistner();

});

function initModelistner(){
    const modaloverlay=document.getElementById("busModaloverlay");
    const closeBtn = document.getElementById("busModalcloseBtn");
    const closeFooterBtn = document.getElementById("busModalCloseFooterBtn");

    if (closeBtn) closeBtn.addEventListener("click",(e) => {

    })
}



function openBusModal(busId){
    const bus = busData.find(b =>b.id === busId);

    if(!bus)return;
    const modaloverlay = document.getElementById("busModaloverlay");
   const modalContent = document.getElementById("busModalcontent");
   const modalTitle = document.getElementById("busModalcontent");
   const modalContent = document.getElementById("busModalcontent");























































<div style="background-color: var(--bg); padding :14px; border-radius: 6px; border:1 px solid var(--border);">
    <div style="font-size:13px; font-weight: 600px; color: var(--secondary);margin-bottom:6px;">SERVICE SCHEDULE & PLATFORM</div>
    <div style="display:flex;justify-content:space-between font-size: 14px; color: var(--text);>
    <span><strong>Deparature:</strong>
</div>
