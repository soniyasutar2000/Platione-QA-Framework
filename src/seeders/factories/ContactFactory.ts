export class ContactFactory {

  static createHotLead() {
    return {
      name: "Hot Lead User",
      phone: "9876543210",
      status: "HOT"
    };
  }

  static createColdLead() {
    return {
      name: "Cold Lead User",
      phone: "9999999999",
      status: "COLD"
    };
  }

  static createDuplicateContact() {
    return {
      name: "Duplicate User",
      phone: "9876543210"
    };
  }
}