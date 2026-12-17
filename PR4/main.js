// Спільний базовий прототип для сутностей, які мають список курсів (Teacher та Student)
const courseHolderPrototype = {
  getCourses() {
    return [...this.courses];
  },
  hasCourse(course) {
    return this.courses.includes(course);
  },
  listCourseTitles() {
    return this.courses.map((course) => course.title);
  },
};

// 1. Course: назва курсу, список студентів, методи для додавання студентів
function Course(title) {
  this.title = title;
  this.students = [];
}

Course.prototype.addStudent = function (student) {
  if (!(student instanceof Student)) {
    console.warn(`[Course "${this.title}"] Додавати можна лише об'єкти типу Student.`);
    return false;
  }

  if (this.students.includes(student)) {
    console.log(`Студент "${student.name}" уже записаний на курс "${this.title}".`);
    return false;
  }

  this.students.push(student);

  // Двостороння синхронізація: додаємо курс студенту, якщо його там ще немає
  if (!student.courses.includes(this)) {
    student.courses.push(this);
  }

  console.log(`Студента "${student.name}" додано до курсу "${this.title}".`);
  return true;
};

Course.prototype.getStudents = function () {
  return [...this.students];
};

// 2. Teacher: ім'я викладача, список курсів, методи для додавання курсів
function Teacher(name) {
  this.name = name;
  this.courses = [];
}

// Прототипне наслідування спільних методів
Teacher.prototype = Object.create(courseHolderPrototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (course) {
  if (!(course instanceof Course)) {
    console.warn(`[Teacher "${this.name}"] Додавати можна лише об'єкти типу Course.`);
    return false;
  }

  if (this.courses.includes(course)) {
    console.log(`Викладач "${this.name}" уже веде курс "${course.title}".`);
    return false;
  }

  this.courses.push(course);
  console.log(`Викладачу "${this.name}" додано курс "${course.title}".`);
  return true;
};

// 3. Student: ім'я студента, список курсів, метод перегляду курсів
function Student(name) {
  this.name = name;
  this.courses = [];
}

// Прототипне наслідування спільних методів
Student.prototype = Object.create(courseHolderPrototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function () {
  if (this.courses.length === 0) {
    console.log(`Студент "${this.name}" ще не записаний на жоден курс.`);
    return [];
  }

  const titles = this.listCourseTitles();
  console.log(`Курси студента "${this.name}": ${titles.join(", ")}`);
  return titles;
};

// ==========================================
// Демонстрація роботи програми та тестів
// ==========================================

console.log("=== 1. Створення тестових об'єктів ===");
const jsCourse = new Course("JavaScript та ООП");
const nodeCourse = new Course("Node.js та Backend");
const dbCourse = new Course("Бази даних SQL");

const teacherIvan = new Teacher("Іван Коваленко");
const teacherOlena = new Teacher("Олена Мельник");

const studentAndriy = new Student("Андрій Шевченко");
const studentMaria = new Student("Марія Бондаренко");
const studentOleh = new Student("Олег Ткаченко");

console.log("\n=== 2. Додавання курсів викладачам ===");
teacherIvan.addCourse(jsCourse);
teacherIvan.addCourse(nodeCourse);
teacherIvan.addCourse(jsCourse); // Перевірка захисту від дублікатів

teacherOlena.addCourse(dbCourse);

console.log("\n=== 3. Додавання студентів на курси ===");
jsCourse.addStudent(studentAndriy);
jsCourse.addStudent(studentMaria);
jsCourse.addStudent(studentAndriy); // Перевірка захисту від дублікатів

nodeCourse.addStudent(studentAndriy);
dbCourse.addStudent(studentMaria);

console.log("\n=== 4. Перегляд курсів студентами ===");
studentAndriy.viewCourses();
studentMaria.viewCourses();
studentOleh.viewCourses(); // Студент без курсів

console.log("\n=== 5. Перевірка прототипного наслідування та списків ===");
console.log("Чи наслідує Student спільний прототип:", Object.getPrototypeOf(Student.prototype) === courseHolderPrototype);
console.log("Чи наслідує Teacher спільний прототип:", Object.getPrototypeOf(Teacher.prototype) === courseHolderPrototype);
console.log("Курси викладача Івана:", teacherIvan.listCourseTitles());
console.log("Студенти на курсі JS:", jsCourse.getStudents().map((s) => s.name));
