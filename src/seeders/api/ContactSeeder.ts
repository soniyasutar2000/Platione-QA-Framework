export class ContactSeeder {

  async createContact(contact: any) {
    console.log("Contact Created", contact);
  }

  async updateContact(id: string) {
    console.log("Contact Updated", id);
  }

  async deleteContact(id: string) {
    console.log("Contact Deleted", id);
  }
}