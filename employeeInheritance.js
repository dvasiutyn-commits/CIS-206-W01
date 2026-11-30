class Employee {
  constructor(name = "", idNumber = 0, department = "", position = "") {
    this.name = name;
    this.idNumber = idNumber;
    this.department = department;
    this.position = position;
  }

  setName(name) {
    this.name = name;
  }

  setIdNumber(idNumber) {
    this.idNumber = idNumber;
  }

  setDepartment(department) {
    this.department = department;
  }

  setPosition(position) {
    this.position = position;
  }

  getName() {
    return this.name;
  }

  getIdNumber() {
    return this.idNumber;
  }

  getDepartment() {
    return this.department;
  }

  getPosition() {
    return this.position;
  }
}

// Inherited class
class Manager extends Employee {
  constructor(name, idNumber, department, position, bonus) {
    super(name, idNumber, department, position);
    this.bonus = bonus;
  }

  // New method
  getBonus() {
    return this.bonus;
  }

  // Overriding a method
  getPosition() {
    return "Manager - " + this.position;
  }
}

// Create a Manager object
let manager1 = new Manager("John Smith", 12345, "IT", "Team Leader", 5000);

// Display manager information
console.log("Manager Information");
console.log("Name:", manager1.getName());
console.log("ID:", manager1.getIdNumber());
console.log("Department:", manager1.getDepartment());
console.log("Position:", manager1.getPosition());
console.log("Bonus:", manager1.getBonus());