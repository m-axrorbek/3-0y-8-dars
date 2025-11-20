// ================ 1 - Masala ==========
// Berilgan arrayga bitta qiymat qoshing.
// ================ Yechim  =============
//  function addToEnd(arr, value) {
//    arr.push(value);
//    return arr ;
//  }
//    const addEnd = [ 'behi', 'gilos']
//    addToEnd (addEnd, 'olma' );
//    console.log(addEnd);
    
//-------------------------------------------
// ------------------------------------------
// ================ 2 - Masala ==========
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()
// ================ Yechim  =============
//function removeLast(arr) {
//    console.log(arr.pop());
//  }
//const myarr = [1, 2, 3, 4, 5]
//removeLast(myarr);
//console.log(myarr);

//-------------------------------------------
// ------------------------------------------
// ================ 3 - Masala ==========
// Array boshiga yangi element qoshing.
// Foydalanish: unshift// ()
// ================ Yechim  =============
//function addToStart(arr, value) {
//    console.log(arr.unshift());
// }
//const num = [1, 2, 3, 4,]
//num.unshift(1)
//console.log(num);

//-------------------------------------------
// ------------------------------------------
// ================ 4 - Masala ==========
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()
// ================ Yechim  =============
// function removeFirst(arr) {
//     console.log(arr.shift());
// }
// const animal = ['lion', 'zebra', 'tiger',]
// animal.shift('wolf')
// console.log(animal);

//-------------------------------------------
// ------------------------------------------
// ================ 5 - Masala ==========
// Stringdagi bosh joylarni olib tashlang.
// Foydalanish: trim()
//function cleanString(str) {
//    console.log(str.trim());
//}
//const clean = '     ASSALOMU ALAYKUM     ';
//clear = clean.trim();
//console.log(clear);

//-------------------------------------------
// ------------------------------------------
// ================ 6 - Masala ==========
// Berilgan string katta harflarga otkazilsin.
// Foydalanish: toUpperCase()

//function shout(str) {
//    console.log( str.toUpperCase());    
//}
//const bigLetter = 'salom';
//const shouted = bigLetter.toUpperCase();
//console.log(shouted);

//-------------------------------------------
// ------------------------------------------
// ================ 7 - Masala ==========
//Massivda qiymat bor-yoqligini tekshiring.
// Foydalanish: includes()

//const  cars = [ 'malibu', 'cobalt', 'damas',]
//  console.log(cars.includes('malibu'));
//  console.log(cars.includes('BMW'));

//-------------------------------------------
// ------------------------------------------
// ================ 8 - Masala ==========
// Berilgan soz "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()

//const words = ['bo/ri', 'ilon', 'ayiq']
//for (const word of words) {
//  console.log(word.startsWith("a")); 
//}

//-------------------------------------------
// ------------------------------------------
// ================ 9 - Masala ==========
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()

// const pc = ['hp', "acer", "apple"]
// console.log(pc.includes("apple"));


//-------------------------------------------
// ------------------------------------------
// ================ 10 - Masala ==========
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()

//const obj = {
//    name : "Xolmatbek",
//    age : 55,
//    job : "santexnik"
//}
//console.log(Object.keys(obj));


//-------------------------------------------
// ------------------------------------------
// ================ 11 - Masala ==========
// Object ichidagi barcha qiymatlarni arrayga oвЂtkazing.
// Foydalanish: Object.values()

//const obj = {
//    name : "Xolmatbek",
//    age : 55,
//    job : "santexnik"
//}
//console.log(Object.values(obj));

//-------------------------------------------
// ------------------------------------------
// ================ 12 - Masala ==========
// String ichidagi barcha bo'sh joylarni olib tashlang.
// Foydalanish: replaceAll("  ", " ")
//const removespace = ("     ", "      ")
//console.log(removespace.replaceAll());

//-------------------------------------------
// ------------------------------------------
// ================ 13 - Masala ==========
// Arrayning teskari koвЂrinishini qaytaring.
// Foydalanish: reverse()
//const arr = [1, 2, 3, 4, 5,];
//console.log(arr.reverse());


//-------------------------------------------
// ------------------------------------------
// ================ 14 - Masala ==========
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()

//const obj = {
//    name: "Axliyor",
//    age: 16,
//    job: "hamshira"
//};
//console.log(Object.entries(obj));

//-------------------------------------------
// ------------------------------------------
// ================ 15 - Masala ==========
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()

//const obj = {
//    age : 44,
//    job : "fireman",
//    role : "user" 
//};
//console.log(obj.hasOwnProperty("admin"));


//-------------------------------------------
// ------------------------------------------
// ================ 16 - Masala ==========
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()
// console.log("String".slice(3));
 

//-------------------------------------------
// ------------------------------------------
// ================ 17 - Masala ==========
// Stringni ichidagi har bir boshliqdan keyin vergul qoshing.
// Masalan: "salom dunyo" => "salom, dunyo"

//function addComma(str) {
//    return str.split(" ").join(",");
//}
//console.log(addComma("Assalomu alaykum ")); 


//-------------------------------------------
// ------------------------------------------
// ================ 18 - Masala ==========
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qoshing.
//     ????????


//-------------------------------------------
// ------------------------------------------
// ================ 19 - Masala ==========
// Massivda oxirgi bolib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()
// const fruits = ["olma", "banan", "nok", "banan", "anor"];
// console.log(fruits.lastIndexOf("banan"));

//-------------------------------------------
// ------------------------------------------
// ================ 20 - Masala ==========
// Massivda 2-dan 5-gacha boвЂlgan elementlarni kesib oling.
// Foydalanish: slice()

//const arr = [1, 2, 3, 4, 5]
//console.log(arr.slice(4));


//-------------------------------------------
// ------------------------------------------
// ================ 21 - Masala ==========
// String ichida "javascript" soвЂzini "JS" bilan almashtiring.
// Foydalanish: replaceAll()

//const text = " javascript. javascript ";
//text = text.replaceAll("javascript", "JS");
//console.log(text);

