// Base class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method to display basic information
  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

// Student subclass extending Person
class Student extends Person {
  constructor(name, age, course, grade) {
    super(name, age); // Call the base class constructor
    this.course = course;
    this.grade = grade;
  }

  // Override displayInfo to include student-specific details
  displayInfo() {
    console.log(
      `Student Name: ${this.name}, Age: ${this.age}, Course: ${this.course}, Grade: ${this.grade}`
    );
  }
}

// Teacher subclass extending Person
class Teacher extends Person {
  constructor(name, age, subject, department) {
    super(name, age); // Call the base class constructor
    this.subject = subject;
    this.department = department;
  }

  // Override displayInfo to include teacher-specific details
  displayInfo() {
    console.log(
      `Teacher Name: ${this.name}, Age: ${this.age}, Subject: ${this.subject}, Department: ${this.department}`
    );
  }
}

// Create instances of Student and Teacher
const student1 = new Student('Alice', 20, 'Mathematics', 'A');
const teacher1 = new Teacher('Mr. Johnson', 45, 'Physics', 'Science');

// Demonstrate method calls
student1.displayInfo(); // Student Name: Alice, Age: 20, Course: Mathematics, Grade: A
teacher1.displayInfo(); // Teacher Name: Mr. Johnson, Age: 45, Subject: Physics, Department: Science
