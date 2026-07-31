 const carddata = [
  {
    id: 1,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/8c6b51bc-7e1d-4490-a113-67f30325df95/NIKE+AVA+ROVER.png',
    name: "Nike Ava Rover",
    price: 145,
    style:"Street"
  },
  {
    id: 2,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/6827b5e3-5a9f-4346-ab82-837ed077d450/NIKE+GATO.png',
    name: "Nike Gato",
    price: 115
  },
  {
    id: 3,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/930c1f5c-5116-4ed4-b650-333074bbde60/NIKE+MIND+001.png',
    name: "Nike Mind 001",
    price: 95,
    style:"Casual"
  },
  {
    id: 4,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/0b098747-5422-4d8c-b45b-2bcf37493967/NIKE+MIND+002.png',
    name: "Nike Mind 002",
    price: 145
  },
  {
    id: 5,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/6f71394c-8693-42a2-9e4d-c9324595695c/NIKE+C1TY+PRM.png',
    name: "Nike C1TY Premium",
    price: 115,
    style:"Jordan"
  },
  {
    id: 6,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/2f25c092-5175-4e14-b7e2-115dd73138cd/AIR+FORCE+1+%2707+PRM.png',
    name: "Nike Air Force 1 '07 Premium",
    price: 130
  },
  {
    id: 7,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/25808ba1-bc47-44b5-a43e-4780c8a9f9fb/M+NIKE+METCON+10.png',
    name: "Nike Metcon 10",
    price: 155
  },
  {
    id: 8,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/cbceb02c-9136-42bd-bee7-1232a3efcb2d/NIKE+FREE+METCON+6.png',
    name: "Nike Free Metcon 6",
    price: 125
  },
  {
    id: 9,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/69e7d3fa-a50b-40bc-a3a5-4ca495f146a1/JORDAN+LUKA+5.png',
    name: "Nike Court Vision Low",
    price: 95
  },
  {
    id: 10,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/93ea83a3-e63c-4a97-8d52-cb58fc8f4642/JORDAN+LUKA+5+PREM.png',
    name: "Luka 5 Viper Edge",
    price: 145
  },
  {
    id: 11,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/bfe9b888-7c16-4f98-b61b-7cf249237870/AIR+MAX+95+G.png',
    name: "Nike Air Max '95 G",
    price: 210
  },
  {
    id: 12,
    imgurl: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto/51a1c528-cdb6-46c1-b63e-423c9a70f57b/AIR+MAX+90+G.png',
    name: "Nike Air Max 90 G",
    price: 145
  },
  {
    id:13,
    imgurl:'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/bd2ae43b-34bd-47ae-9379-d7b4f52fd0e1/NIKE+VOMERO+PLUS.png',
    name:'Nike Vomero Plus',
    price:180,
    style:'Running'
  },
  {
    id:14,
    imgurl:'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/853d7df2-9200-4e4f-a095-a80948d39ce3/NIKE+VOMERO+18.png',
    price:123.97,
     style:'Running'
  },
  {
    id:15,
    imgurl:'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/99775a84-afe8-4a39-b921-6d7f2fdeb83a/NIKE+VOMERO+PREMIUM.png',
    price:200,
    style:"Running"
  },
  {
    id:16,
    imgurl:'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/770bb236-05c7-4fad-a23c-cac2734a8284/AIR+ZOOM+PEGASUS+41.png',
    price:230,
    style:'Running'
  },
  {
    id: 17,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/d57dd55f-1709-45d9-b706-94dd63cc56f9/AIR+FORCE+1+%2707.png',
    name: "Nike Air Force 1 '07",
    price: 140,
    style: "LifeStyle"
  },
  {
    id: 18,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/1cab6258-492f-42ea-a4da-4b7e1132762a/NIKE+P-6000.png',
    name: "Nike P-6000",
    price: 120,
    style: "LifeStyle"
  },
  {
    id: 19,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/29ae8373-4463-48c7-9956-63300e6218c5/NIKE+DUNK+LOW.png',
    name: "Nike Dunk Low",
    price: 150,
    style: "LifeStyle"
  },
  {
    id: 20,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/f89faef6-7b8b-494d-be12-c7c9b1853134/LD-1000.png',
    name: "Nike LD-1000",
    price: 135,
    style: "LifeStyle"
  },
  {
    id: 21,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/cd6eed18-3c46-4817-a98d-5b9b22b07df2/AIR+FORCE+1+%2707+PRM.png',
    name: "Nike Air Force 1 '07 PRM",
    price: 160,
    style: "LifeStyle"
  },
  {
    id: 22,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/a71c9196-fb95-4ef0-9cb3-225d699599e3/NIKE+ZOOM+AIR+VAPOR+PRO+1+SE.png',
    name: "Nike Zoom Air Vapor Pro 1 SE",
    price: 210,
    style: "Football"
  },
  {
    id: 23,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/3bdd14ad-5650-48cb-b27c-164b1c271b44/NIKE+VAPOR+SPEED+3.png',
    name: "Nike Vapor Speed 3",
    price: 195,
    style: "Football"
  },
  {
    id: 24,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/87938e7c-0860-4e0f-9249-953f4cc8a0ed/NIKE+VAPOR+EDGE+360+UT.png',
    name: "Nike Vapor Edge 360 UT",
    price: 205,
    style: "Football"
  },
  {
    id: 25,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/a0d18fb1-f675-4d63-9113-e7c629442f21/BOOK+2.png',
    name: "Nike Book 2",
    price: 150,
    style: "BasketBall"
  },
  {
    id: 26,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/cf588d73-4974-4822-b042-70dc17c28a6e/BOOK+2.png',
    name: "Nike Book 2 Retro",
    price: 145,
    style: "BasketBall"
  },
  {
    id: 27,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/5174dec6-f22a-4fcd-acf4-76d73d2fbc97/JA+3+CNY.png',
    name: "Nike JA 3 CNY",
    price: 160,
    style: "BasketBall"
  },
  {
    id: 28,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/ebabbd86-f718-4cfd-8411-d8eb2456f85c/NIKE+MIND+001.png',
    name: "Nike Mind 001 Elite",
    price: 99,
    style: "Training and Gym"
  },
  {
    id: 29,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/5c9818bd-37e0-4535-9477-9eea9e7c3e54/NIKE+MIND+001.png',
    name: "Nike Mind 001 Pro",
    price: 105,
    style: "Training and Gym"
  },
  {
    id: 30,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/b5844208-c7ca-491a-998c-2aac99abf3eb/NIKE+MIND+002.png',
    name: "Nike Mind 002 Trainer",
    price: 110,
    style: "Training and Gym"
  },
  {
    id: 31,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/ea08d51f-4841-403c-bbc3-fc256164d05b/NIKE+MOTIVA.png',
    name: "Nike Motiva",
    price: 125,
    style: "Walking"
  },
  {
    id: 32,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/b5fc1aeb-6dbe-4af0-9371-ee138848943e/M+NIKE+PROMINA.png',
    name: "Nike Promina",
    price: 135,
    style: "Walking"
  },
  {
    id: 33,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/3bb1a237-6b87-470b-85a6-a414a3c8e81e/NIKE+JOURNEY+RUN.png',
    name: "Nike Journey Run",
    price: 130,
    style: "Walking"
  },
  {
    id: 34,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/7e9545ea-2bcf-46c2-8d5f-4c0d3af610bc/M+NIKE+PROMINA+EXTRA+WIDE.png',
    name: "Nike Promina Extra Wide",
    price: 140,
    style: "Walking"
  },
  {
    id: 35,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/43e4e5a5-bd32-4924-951d-c3b4e193fb4c/NIKE+DIAMOND+STANDOUT+MCS.png',
    name: "Nike Diamond Standout MCS",
    price: 155,
    style: "BaseBall"
  },
  {
    id: 36,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/ff86f636-e336-402a-98c0-66f47881553e/NIKE+DIAMOND+STANDOUT+MTL.png',
    name: "Nike Diamond Standout MTL",
    price: 160,
    style: "BaseBall"
  },
  {
    id: 37,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/3bc1de55-d892-49ed-8eb7-278e3fb6d364/NIKE+DIAMOND+SHOWCASE+MCS.png',
    name: "Nike Diamond Showcase MCS",
    price: 150,
    style: "BaseBall"
  }
];
carddata.push(
  {
    id: 38,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/148f87e7-507c-4517-a5e4-3e7ebc077361/AIR+MAX+95+G.png',
    name: "Nike Air Max 95 G",
    price: 210,
    style: "Golf"
  },
  {
    id: 39,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/71e84334-9866-4622-b1ce-bc240ce2291d/VICTORY+PRO+4.png',
    name: "Nike Victory Pro 4",
    price: 180,
    style: "Golf"
  },
  {
    id: 40,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/b2c8a435-8c6d-40c8-a58d-0eb9732f1b3b/NIKE+INFINITY+G+NN.png',
    name: "Nike Infinity G NN",
    price: 195,
    style: "Golf"
  }
);
carddata.push(
  {
    id: 41,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/9dae10f2-407a-4e99-ac7e-e500f408fdad/NIKE+MANOA+LEATHER.png',
    name: "Nike Manoa Leather",
    price: 165,
    style: "Boots"
  },
  {
    id: 42,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/0ca943b5-2488-4aa4-b980-cd4179ae2d3f/LUNAR+FORCE+1+DUCKBOOT.png',
    name: "Nike Lunar Force 1 Duckboot",
    price: 185,
    style: "Boots"
  },
  {
    id: 43,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/fa2f7473-a156-4636-8aa7-8b5b5eccb41a/NIKE+SFB+AIR+FIELD+UKIAH+8%22GTX.png',
    name: "Nike SFB Air Field Ukiah 8\" GTX",
    price: 190,
    style: "Boots"
  }
);
carddata.push(
  {
    id: 44,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/facbac9e-f45b-46c6-a296-92eb21f61a0e/NIKE+REACTX+REJUVEN8.png',
    name: "Nike ReactX Rejuven8",
    price: 85,
    style: "Sandals and slider"
  },
  {
    id: 45,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/4e066650-44f9-4678-9f1f-6aaccec36369/NIKE+CALM+MULE+-+REALTREE+W+NA.png',
    name: "Nike Calm Mule Realtree W",
    price: 65,
    style: "Sandals and slider"
  },
  {
    id: 46,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/058cb833-4af9-4102-8f50-a28d9fc36578/NIKE+CALM+SLIDE+-+REALTREE.png',
    name: "Nike Calm Slide Realtree",
    price: 55,
    style: "Sandals and slider"
  }
);
carddata.push(
  {
    id: 47,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/219acbd9-2f99-4867-8577-81ca6d72104c/HUARACHE+9+ELITE+TF+LAX.png',
    name: "Nike Huarache 9 Elite TF LAX",
    price: 175,
    style: "Lacrosse"
  },
  {
    id: 48,
    imgurl: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/ac43ff6b-8424-41b0-8c49-d4069e5e2ac2/HUARACHE+9+VARSITY+LAX.png',
    name: "Nike Huarache 9 Varsity LAX",
    price: 180,
    style: "Lacrosse"
  }
);

module.exports = carddata;
