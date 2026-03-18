const http = require('http');

const API_URL = 'http://localhost:5000/api';

async function request(endpoint, method = 'GET', body = null, token = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  
  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${API_URL}${endpoint}`, options);
  const data = await res.json();
  return { status: res.status, data };
}

async function runTests() {
  console.log('--- Starting API Tests ---');

  // 1. Register Admin
  const adminReg = await request('/auth/register', 'POST', {
    name: 'Admin User', email: `admin${Date.now()}@test.com`, password: 'password', role: 'admin'
  });
  console.log('Register Admin:', adminReg.status === 201 ? 'PASS' : 'FAIL', adminReg.data);
  const adminToken = adminReg.data.token;

  // 2. Register Student
  const studentReg = await request('/auth/register', 'POST', {
    name: 'Student User', email: `student${Date.now()}@test.com`, password: 'password', role: 'student'
  });
  console.log('Register Student:', studentReg.status === 201 ? 'PASS' : 'FAIL');
  const studentToken = studentReg.data.token;

  // 3. Admin creates course
  const courseRes = await request('/courses', 'POST', {
    title: 'Node.js Mastery', description: 'Learn Node.js', price: 100
  }, adminToken);
  console.log('Admin Create Course:', courseRes.status === 201 ? 'PASS' : 'FAIL', courseRes.data);
  const courseId = courseRes.data?.id;

  // 4. Student views courses
  const getCourses = await request('/courses', 'GET', null, studentToken);
  console.log('Student View Courses:', getCourses.status === 200 ? 'PASS' : 'FAIL');

  // 5. Student enrolls
  if (courseId) {
    const enrollRes = await request('/enrollments', 'POST', { courseId }, studentToken);
    console.log('Student Enroll Course:', enrollRes.status === 201 ? 'PASS' : 'FAIL');
  } else {
    console.log('Student Enroll Course: SKIP (No Course ID)');
  }

  // 6. Admin Dashboard Stats
  const statsRes = await request('/admin/stats', 'GET', null, adminToken);
  console.log('Admin Dashboard Stats:', statsRes.status === 200 ? 'PASS' : 'FAIL', statsRes.data);
  
  console.log('--- Tests Completed ---');
}

runTests().catch(console.error);
