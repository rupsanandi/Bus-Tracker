const busData = [
{
    id:"201",
    busNumber: "201",
    route: "City Center to Airport",
    source: "City Center",
    destination:"Airport",
    currentStop: "Main Street",
    nextStop: "VIP Road",
    departureTime: "10:30 AM",
    arrival: "11:15 AM",
    platform: "Platform A",
    etaMinutes: 5,
    status: "On Time",
    driverName:"Rahul Sharma",
    availableSeats: 14,
    totalSeats: 40,
    frequency: "Every 10 minutes"
},

{
    id:"115",
    busNumber: "115",
    route: "Railway Station to Mall",
    source: "Railway",
    destination:"Mall",
    currentStop: "Central Crossing",
    nextStop: "Market Road",
    departureTime: "09:45 AM",
    arrival: "10:30 AM",
    platform: "Platform B",
    etaMinutes: 8,
    status: "On Time",
    driverName:"Amit Verma",
    availableSeats: 9,
    totalSeats: 40,
    frequency: "Every 20 minutes"
},

{
    id:"78",
    busNumber: "78",
    route: "University to Station",
    source: "University",
    destination:"Station",
    currentStop: "Science Block",
    nextStop: "Library Stop",
    departureTime: "11:00 AM",
    arrival: "11:40 AM",
    platform: "Platform C",
    etaMinutes: 12,
    status: "Delayed",
    driverName:"Sanjay Kumar",
    availableSeats: 18,
    totalSeats: 40,
    frequency: "Every 10 minutes"
},

{
    id:"42",
    busNumber: "42",
    route: "Airport to Hospital",
    source: "Airport",
    destination:"Hospital",
    currentStop: "Terminal Gate",
    nextStop: "Ring Road",
    departureTime: "12:15 PM",
    arrival: "01:00 PM",
    platform: "Platform D",
    etaMinutes: 6,
    status: "On Time",
    driverName:"Vikash Singh",
    availableSeats: 21,
    totalSeats: 40,
    frequency: "Every 30 minutes"
},

{
    id:"305",
    busNumber: "305",
    route: "Downtown to West End",
    source: "Downtown",
    destination:"West End",
    currentStop: "Business Square",
    nextStop: "West Market",
    departureTime: "01:30 PM",
    arrival: "02:20 PM",
    platform: "Platform E",
    etaMinutes: 4,
    status: "On Time",
    driverName:"Arjun Das",
    availableSeats: 11,
    totalSeats: 40,
    frequency: "Every 15 minutes"
},

{
    id:"88",
    busNumber: "88",
    route: "North Gate to South Hub",
    source: "North Gate",
    destination:"South Hub",
    currentStop: "Lake View",
    nextStop: "City Park",
    departureTime: "03:00 PM",
    arrival: "03:55 PM",
    platform: "Platform F",
    etaMinutes: 15,
    status: "Delayed",
    driverName:"Manoj Roy",
    availableSeats: 6,
    totalSeats: 40,
    frequency: "Every 25 minutes"
}

];

function getStatusBadge(status){
    let badgeclass= "badge-sucess";
    if(status==="Delayed") badgeclass="badge-warning";
    if(status==="Cancelled") badgeclass="badge-warning";
    return <span class="bridge ${badgeClass}">$(status)</span>;
}

document.addEventListener("DocumentLoaded", () => {
    iniMobileMenu();
    initLiverClock();
    initFAQAccordion();
    renderLiveBussattusTable();
    renderLiveBusScheduleTable();
    startLivestatussimulation();
  
});

function intMobileMenu(){
    const menuToogle=document.getElementById("mobileMenuBtn");
    const navlinks=document.getElementById("NavLinks");
    if(menubtn && navlinks){
        menuToggole.addEventListener("click",()=>  {
            navlinks.classList.toggle("show");
        });
    }
}


