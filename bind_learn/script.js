// const user = {
//   id: 12,
//   username: "ali",
//   age: 23,
//   showAge: function () {
//     console.log(this.age);
//   },
// };

// user.showAge();

// let showAgeFunc = user.showAge.bind(user);

// showAgeFunc();

// showAgeFunc(); //undefined

// console.log(showAgeFunc);
//////////////////////////////////

// function showAgeFunc() {
//   console.log(this.age);
// }

/////////////////////////////////

let user1 = {
  id: 1,
  username: "amin",
  age: 21,
};

let user2 = {
  id: 2,
  username: "ali",
  age: 26,
};

function showAge() {
  console.log("Your Age:", this.age);//window
}

let user1showAge = showAge.bind(user1)

let user2showAge = showAge.bind(user2)

user1showAge()
user2showAge()
