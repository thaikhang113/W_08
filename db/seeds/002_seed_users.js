import bcrypt from 'bcryptjs';

const users = [
  {
    username: "un01",
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    password: bcrypt.hashSync('123', 10)
  },
  {
    username: 'un02',
    name: 'Trần Thị B',
    email: 'tranthib@example.com',
    password: bcrypt.hashSync('123', 10)
  }
];

export async function seed(knex) {
  // Xoá dữ liệu cũ nếu trùng
  await knex('users').del();
  
  // thêm mới
  await knex('users').insert(users);
}