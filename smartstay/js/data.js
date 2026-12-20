// data.js – the sample listings (sample data, as stated in the project report).
// To add a room, copy one block below, change the id and details, and add a photo to the images folder.
const LISTINGS = [
  {id:1,type:"Single room",area:"Lumley, Freetown",price:2000,distance:2,facilities:["Water","Electricity","Security"],
   img:"images/room-single-lumley.jpg",gallery:["images/room-single-lumley.jpg","images/bath-3.jpg","images/room-bright.jpg"],
   desc:"A clean single room with a bed, study desk and a window that lets in plenty of light. Quiet street, close to the main road for easy transport to campus.",
   landlord:"Mr. Alhaji Bangura",phone:"+232 76 000 001"},
  {id:2,type:"Shared room",area:"Congo Cross, Freetown",price:1800,distance:3,facilities:["Water","Electricity","Wi-Fi"],
   img:"images/room-shared-congo.jpg",gallery:["images/room-shared-congo.jpg","images/bath-1.jpg"],
   desc:"A bright room shared by two students. Each student has a bed, a desk and a chair. Good for friends who want to split the rent.",
   landlord:"Mrs. Isata Conteh",phone:"+232 76 000 002"},
  {id:3,type:"Single room",area:"Wilberforce, Freetown",price:2000,distance:1.5,facilities:["Water","Electricity","Security","Wi-Fi"],
   img:"images/room-single-wilberforce.jpg",gallery:["images/room-single-wilberforce.jpg","images/bath-2.jpg","images/room-desk-2.jpg"],
   desc:"A tidy single room with a wooden floor, a large window and a built-in study desk. A short walk from the campus gate.",
   landlord:"Mr. Samuel Kargbo",phone:"+232 76 000 003"},
  {id:4,type:"Self-contained",area:"Aberdeen, Freetown",price:2600,distance:4,facilities:["Water","Electricity","Security","Wi-Fi"],
   img:"images/room-self-aberdeen.jpg",gallery:["images/room-self-aberdeen.jpg","images/bath-5.jpg","images/room-cozy.jpg"],
   desc:"A spacious self-contained room with its own bathroom and toilet. Includes a bed, wardrobe and study corner. Secure compound with a gate.",
   landlord:"Mrs. Fatmata Turay",phone:"+232 76 000 004"},
  {id:5,type:"Single room",area:"Murray Town, Freetown",price:2200,distance:5,facilities:["Water","Electricity"],
   img:"images/room-single-murray.jpg",gallery:["images/room-single-murray.jpg","images/bath-4.jpg"],
   desc:"A simple, airy single room with tiled floors that stay cool. Shared bathroom with only one other room. Near the beach road.",
   landlord:"Mr. Ibrahim Sesay",phone:"+232 76 000 005"},
  {id:6,type:"Shared room",area:"Kissy, Freetown",price:1500,distance:6,facilities:["Water","Security"],
   img:"images/room-shared-kissy.jpg",pos:"50% 60%",gallery:["images/room-shared-kissy.jpg","images/bath-6.jpg"],
   desc:"The most affordable option. A shared room with bunk beds and a desk for each student. Good transport links to the city centre.",
   landlord:"Mrs. Aminata Koroma",phone:"+232 76 000 006"}
];
const money = n => "Le " + Number(n).toLocaleString("en-US");
