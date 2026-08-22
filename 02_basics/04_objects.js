
// const tinederUser = new Object();  //singleton object

const tinderUser ={};    //non singleton object

tinderUser.id ="123abc"
tinderUser.name = "khushi"
tinderUser.isLoggedIn = false;

console.log(tinderUser);

console.log(Object.keys(tinderUser));     //[ 'id', 'name', 'isLoggedIn' ]
console.log(Object.values(tinderUser));    //[ '123abc', 'khushi', false ]

console.log(Object.entries(tinderUser));   //[ [ 'id', '123abc' ], [ 'name', 'khushi' ], [ 'isLoggedIn', false ] ]
console.log(tinderUser.hasOwnProperty('isLoggedIn'));  //true 


const regularUser ={
    email :"someone@gmail.com",
    fullname:{
        userfullname:{
            firstname: "rahul",
            lastname: "choudhary"
        }
    }

}
console.log(regularUser.fullname);
console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj3 = {5: "a", 6: "b"}

const obj4 = Object.assign({},obj1 ,obj2 ,obj3);
console.log(obj4);

//or

const obj5 = {...obj1 ,...obj2 ,...obj3};
console.log(obj5);

const users = [
    {
        id: 1,
        email: "khushi12@gmail.com"
    },
    {
        id: 2,
        email: "kh@gmail.com"
    },
    {

    },
    {

    }
]
console.log(users[1].email);


const course ={
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "khushi"
}

const {courseInstructor} = course;
console.log(courseInstructor);

//whats to use smaller name 
const {courseInstructor: instructor} = course;
console.log(instructor);