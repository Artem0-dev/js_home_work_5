// 1)

// const studentInfo = {
//   showInfo: function (job) {
//     console.group(`Інформація про ${this.name} : `);
//     console.log(`Ім'я: ${this.name}`);
//     console.log(`Спеціальність: ${job}`);
//     console.log(`Середній бал: ${this.avergMark}`);
//     console.log(`Кількість пропущенних заннять: ${this.lessons}`);
//     console.groupEnd();
//   },
// };

// const Artem = {
//   name: "Artem",
//   avergMark: 10,
//   lessons: 0,
// };

// const Olga = {
//   name: "Olga",
//   avergMark: 8,
//   lessons: 0,
// };

// const Alina = {
//   name: "Alina",
//   avergMark: 9,
//   lessons: 0,
// };

// console.log(studentInfo.showInfo.call(Artem, "Developer"));
// console.log(studentInfo.showInfo.call(Olga, "Teacher"));
// console.log(studentInfo.showInfo.call(Alina, "Doctor"));

/////////////////////////////////////////

// 2)
// const showInfo = {
//   showInfo() {
//     console.log(`Інформація про ${this.name} : ${this.info}`);
//   },
// };

// const html = {
//   name: "HTML",
//   info: "HTML, or Hypertext Markup Language, is the fundamental markup language used to create and structure content for the web, defining the meaning of text, images, and other media for display in web browsers. It works by using tags to annotate content, providing the basic structure or  for web pages. HTML is a foundational technology of the internet, often used with Cascading Style Sheets (CSS) for styling and JavaScript for interactivity. ",
// };

// const css = {
//   name: "CSS",
//   info: "CSS, or Cascading Style Sheets, is a stylesheet language used to describe the presentation of a document written in a markup language, most commonly HTML. It is a core technology of the World Wide Web, alongside HTML and JavaScript. ",
// };
// document
//   .querySelector("#html-button")
//   .addEventListener("click", showInfo.showInfo.bind(html));

// document
//   .querySelector("#css-button")
//   .addEventListener("click", showInfo.showInfo.bind(css));

//////////////////////////////////////////////////////////////

// 3 )

const banana = {
  name: "BANANA",
  priceKG: "30",
  quantity: "4.5 kg",
};

const cherry = {
  name: "CHERRY",
  priceKG: "58",
  quantity: "1.3 kg",
};

const orange = {
  name: "ORANGE",
  priceKG: "89",
  quantity: "3.4 kg",
};

const showProducts = {
  product() {
    console.group(`Інформація про ${this.name}`);
    console.log(`Назва: ${this.name}`);
    console.log(`Ціна за 1 кг: ${this.priceKG}`);
    console.log(`У наявності: ${this.quantity}`);
    console.groupEnd();
  },
};

document
  .querySelector(".banana")
  .addEventListener("click", showProducts.product.bind(banana));
document
  .querySelector(".cherry")
  .addEventListener("click", showProducts.product.bind(cherry));
document
  .querySelector(".orange")
  .addEventListener("click", showProducts.product.bind(orange));
