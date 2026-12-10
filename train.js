//console.log('TRAIN AREA ishga tushdi!');
//console.log('train task ishga tushdi!');
//TASK D:
//Shunday function tuzing, u 2ta string parametr ega bolsin,
//hamda agar har ikkala string bir hil harflardan iborat bolsa
//true aks holda false qaytarsin
//MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

//TASK D:
function checkContent(str1, str2) {
    if (str1.length !== str2.length) return false;
    const sort = (str) => str.split("").sort().join("");
    return sort(str1) === sort(str2);
};

console.log(checkContent("genius", "ignsoa")); //false
console.log(checkContent("uzbchess", "cbseushz")); //true

//TASK C:
//Shunday class tuzing nomi Shop, va uni constructoriga 3 hil
//mahsulot pass bolsin, hamda classning 3 ta methodi bolsin, biri qoldiq,
//biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
//MASALAN: const shop = new hop (4,5,2);
//shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud!
// shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1 ta non,
//5ta lagmon va 6 ta cola mavjud!

//TASK C:
// class Shop {
//     constructor(non, osh, pepsi) {
//         this.mahsulotlar = { non, osh, pepsi};
//     }

//     #vaqt() {
//         const now = new Date();
//         const soat = String(now.getHours()).padStart(2, "0");
//         const daqiqa = String(now.getMinutes()).padStart(2, "0");
//         return `${soat}:${daqiqa}`;
//     }

//     qoldiq() {
//         const { non, osh, pepsi } = this.mahsulotlar;
//         const natija = `hozir ${this.#vaqt()}da ${non}ta non, ${osh}ta osh va ${pepsi}ta pepsi mavjud!`;
//         console.log(natija);
//         return natija;
//     }

//     sotish(nom, miqdor) {
//         console.log(`[${this.#vaqt()}] sotish: ${nom}, ${miqdor}ta`);

//         if (!(nom in this.mahsulotlar)) {
//             console.log(`Xato: "${nom}" degan mahsulot yo'q!`);
//             return;
//         }
//         if (this.mahsulotlar[nom] < miqdor) {
//             console.log(`Xato: yetarli ${nom} yo'q! Qoldiq: ${this.mahsulotlar[nom]}ta`);
//             return;
//         }
//         this.mahsulotlar[nom] -= miqdor;
//     }

//     qabul(nom, miqdor) {
//         console.log(`[${this.#vaqt()}] qabul: ${nom}, ${miqdor}ta`);

//         if (!(nom in this.mahsulotlar)) {
//             console.log(`Xato: "${nom}" degan mahsulot yo'q!`);
//             return;
//         }
//         this.mahsulotlar[nom] += miqdor;
//     }
// }

// // Sinab ko'rish
// const shop = new Shop(4, 5, 2);
// shop.qoldiq();            
// shop.sotish("non", 3);
// shop.qabul("pepsi", 4);
// shop.qoldiq();           

// TASK B:
// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

//TASK B:
// function countDigits(str) {
//     let count = 0;
//     for (let a = 0; a < str.length; a++) {
//         if (!isNaN(Number(str[a])) && str[a] !== " ") {
//             count++;
//         }
//     }
//     return count;
// }

// console.log(countDigits("abcd567efg890")); //6

//TASK A:
//Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni 
// ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.

// Masalan: countLetter("e", "engineer")
// 'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
// 3 sonini qaytaradi

//TASK A:
// function countLetter(letter, word) {
//     let count = 0;

//     for(let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// };

// console.log(countLetter("o", "gorgeous")); //2
// console.log(countLetter("e", "Devex Academy")); //3
// console.log(countLetter("K", "Mina")) //0


//🔗Messy code
// console.log("passed here 0");
// maslahatBering(20)
//    .then((data) => {
//     maslahatBering(30)
//     .then((data) => {
//         maslahatBering(40)
//         .then((data) => {
//             console.log("javob:", data);
//         })
//         .catch((err) => {
//             console.log("ERROR:", err);
//         });
//         console.log("passed here 1");
//         console.log("javob:", data);
//     })
//     .catch((err) => {
//         console.log("ERROR:", err);
//     });
//     console.log("passed here 1");
//     console.log("javob:", data);
//    })
//    .catch((err) => {
//     console.log("ERROR:", err);
//    });
// console.log("passed here 1");



//☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘


// console.log("Jack Ma maslahatlari");
// const list = [
//     "yahshi talaba boling", //0-20
//     "togri boshliq tanlang va koproq hato qiling", // 20-30
//     "uzingizga ishlashingizni boshlang", //30-40
//     "siz kuchli bolgan narsalarni qiling", //40-50
//     "yoshlarga investitsiya qiling", //50-60
//     "endi dam oling, foydasi yoq endi", //60
// ];

// function maslahatBering(a, callback) {
//     if(typeof a !== "number") callback("insert a number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if (a > 20 && a <= 30) callback(null, list[1]);
//     else if (a > 30 && a <= 40) callback(null, list[2]);
//     else if (a > 40 && a <= 50) callback(null, list[3]);
//     else if (a > 50 && a <= 60) callback(null, list[4]);
//     else {
//             callback(null, list[5]); 
//     }      
// }

// maslahatBering("salom", (err, data) => {
//     if(err) console.log("ERROR:", err);
//     console.log("javob:", data);
// });

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
//null ni qiymatini ko'rishimiz shartmas, 
//yoki xatolik bo'lsin yoki qaytadan qiymatni ko'rsatsin

// maslahatBering("salom", (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("javob:", data);
//     }
// });


////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("javob:", data);
//     }
// });
// console.log ("passed here 1");

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
// callback functionning foydali tomoni 

// function maslahatBering(a, callback) {
//     if(typeof a !== "number") callback("insert a number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if (a > 20 && a <= 30) callback(null, list[1]);
//     else if (a > 30 && a <= 40) callback(null, list[2]);
//     else if (a > 40 && a <= 50) callback(null, list[3]);
//     else if (a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setTimeout(function () {
//             callback(null, list[5]); 
//         }, 5000);       
//     }      
// }

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
//ASYNC.then.catch
// async function maslahatBering(a) {
//     if(typeof a !== "number") throw new Error("insert a number");
//     else if(a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 60) return list[4];
//     else {
//         return list[5];    
//     }      
// }

// console.log("passed here 0");
// maslahatBering(25)
//  .then(data => {
//     console.log("javob:", data);
//  })
//  .catch((err) => {
//     console.log("ERROR:", err);
//  });
// console.log("passed here 1");

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
//messy code-bir nechta narsalarni sorasak
////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
// call via asyn/await
// async function run () {
//     let javob = await maslahatBering(20);
//     console.log(javob);
//     javob = await maslahatBering(65);
//     console.log(javob);
//     javob = await maslahatBering(41);
//     console.log(javob);
// }
// // run();

// ////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
// async function maslahatBering(a) {
//     if(typeof a !== "number") throw new Error ("insert a number");
//     else if(a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 60) return list[4];
//     else {
//        return new Promise((resolve, reject) => {
//         setTimeout(() => {
//           resolve(list[5]);
//      }, 7000);  
//   });  
//  }    
// }

// async function run () {
//     let javob = await maslahatBering(20);
//     console.log(javob);
//     javob = await maslahatBering(65);
//     console.log(javob);
//     javob = await maslahatBering(41);
//     console.log(javob);
// }
// run();

// //☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
// async function maslahatBering(a) {
//     if(typeof a !== "number") throw new Error ("insert a number");
//     else if(a <= 20) return list[0];
//     else if (a > 20 && a <= 30) return list[1];
//     else if (a > 30 && a <= 40) return list[2];
//     else if (a > 40 && a <= 50) return list[3];
//     else if (a > 50 && a <= 60) return list[4];
//     else {
//        return new Promise((resolve, reject) => {
//         setInterval(() => {
//           resolve(list[5]);
//      }, 6000);  
//   });  
//  }    
// }

// async function run () {
//     let javob = await maslahatBering(65);
//     console.log(javob);
//      javob = await maslahatBering(25);
//     console.log(javob);
// }
// run();

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
// async function maslahatBering(a, callback) {
//     if(typeof a !== "number") callback ("insert a number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if (a > 20 && a <= 30) callback(null, list[1]);
//     else if (a > 30 && a <= 40) callback(null, list[2]);
//     else if (a > 40 && a <= 50) callback(null, list[3]);
//     else if (a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setInterval(function () {
//             callback(null, list[5]); 
//         }, 1000);       
//     }      
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//     if (err) console.log("ERROR:", err);
//     else {
//         console.log("javob:", data);
//     }
// });
// console.log ("passed here 1");