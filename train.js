//console.log('TRAIN AREA ishga tushdi!');
//console.log('train task ishga tushdi!');

//A-TASK
//☘1-sposob
function countLetter(letter, word, callback) {
    if (typeof letter !== "string" || typeof word !== "string") {
        callback("insert strings", null);
        return;
    }

    let count = 0;
    for (let i = 0; i < word.length; i++) {
        if (word[i] === letter) count++;
    }
    callback(null, count);
}

countLetter("o", "gorgeous", (err, data) => {
    if (err) console.log("ERROR:", err);
    else console.log(data); // 2
});

//☘2-sposob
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

// maslahatBering(10, (err, data) => {
//     if(err) console.log("ERROR:", err);
//     console.log("javob:", data);
// });

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
//null ni qiymatini ko'rishimiz shartmas, 
//yoki xatolik bo'lsin yoki qaytadan qiymatni ko'rsatsin

//maslahatBering("salom", (err, data) => {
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
//async function maslahatBering(a) {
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
//  .catch(err) => {
//     console.log("ERROR:", err);
//  });
// console.log("passed here 1");

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
//messy code-bir nechta narsalarni sorasak
////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
//call via asyn/await
// async function run () {
//     let javob = await maslahatBering(20);
//     console.log(javob);
//     javob = await maslahatBering(31);
//     console.log(javob);
//     javob = await maslahatBering(41);
//     console.log(javob);
// }
// run();

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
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
//      }, 5000);  
//   });  
//  }    
//}

// async function run () {
//     let javob = await maslahatBering(20);
//     console.log(javob);
//     javob = await maslahatBering(31);
//     console.log(javob);
//     javob = await maslahatBering(41);
//     console.log(javob);
// }
// run();

////☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘☘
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
//      }, 1000);  
//   });  
//  }    
//}

// async function run () {
//     let javob = await maslahatBering(20);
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