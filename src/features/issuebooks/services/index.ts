import Client from "../../../api";
const client = new Client();

class IssueBooksService {
  async getAllIssuedBooks() {
    const response = await client.admin.issueBooks.getAll();
    return response.data; 
  }
  async getIssuedBookById(id: string) {
    const response = await client.admin.issueBooks.getById(id);
    return response.data;
  }

  async issueBook(data: any) {
    const response = await client.admin.issueBooks.create(data);
    return response.data;
  }

  async updateIssuedBook(id: string, data: any) {
    const response = await client.admin.issueBooks.update(id, data);
    return response;
  }
  async returnBook(id: string) {
    const response = await client.admin.issueBooks.return(id);
    return response;
  }
  async deleteIssuedBook(id: string) {
    const response = await client.admin.issueBooks.delete(id);
    return response;
  }
}

export default new IssueBooksService();