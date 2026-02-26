import { createRouter, createWebHistory } from 'vue-router'

// --- Components Users & Auth ---
import UserIndex from '../components/Users/Index.vue'
import UserCreate from '../components/Users/CreateUser.vue'
import UserEdit from '../components/Users/EditUser.vue'
import UserShow from '../components/Users/ShowUser.vue'
import Login from '../components/Login.vue'

// --- Components Blogs ---
import BlogIndex from '../components/Blogs/Index.vue'
import BlogCreate from '../components/Blogs/CreateBlog.vue'
import BlogEdit from '../components/Blogs/EditBlog.vue'
import BlogShow from '../components/Blogs/ShowBlog.vue'

// --- Components Courses ---
import CourseIndex from '../components/Courses/Index.vue'
import CourseShow from '../components/Courses/ShowCourse.vue'
import CourseCreate from '../components/Courses/CreateCourse.vue'
import CourseEdit from '../components/Courses/EditCourse.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    { path: '/login', name: 'login', component: Login },

    // --- Users Routes (Admin) ---
    { path: '/users', name: 'users', component: UserIndex, meta: { requiresAuth: true } },
    { path: '/user/create', name: 'users-create', component: UserCreate }, // เปิดให้สมัครสมาชิกได้ (ไม่ต้อง Login)
    { path: '/user/edit/:userId', name: 'user-edit', component: UserEdit, meta: { requiresAuth: true } },
    { path: '/user/:userId', name: 'user', component: UserShow, meta: { requiresAuth: true } },

    // --- Blog Routes (Admin) ---
    { path: '/blogs', name: 'blogs', component: BlogIndex, meta: { requiresAuth: true } },
    { path: '/blog/create', name: 'blog-create', component: BlogCreate, meta: { requiresAuth: true } },
    { path: '/blog/edit/:blogId', name: 'blog-edit', component: BlogEdit, meta: { requiresAuth: true } },
    { path: '/blog/:blogId', name: 'blog-show', component: BlogShow, meta: { requiresAuth: true } },

    // --- Course Routes ---
    // User ทั่วไปเข้าหน้านี้ไม่ได้ ต้อง Login ก่อน
    { path: '/courses', name: 'courses', component: CourseIndex, meta: { requiresAuth: true } },
    { path: '/course/create', name: 'course-create', component: CourseCreate, meta: { requiresAuth: true } },
    { path: '/course/edit/:courseId', name: 'course-edit', component: CourseEdit, meta: { requiresAuth: true } },
    { path: '/course/:courseId', name: 'course-show', component: CourseShow, meta: { requiresAuth: true } }
  ]
})

// Navigation Guard: ตรวจสอบสิทธิ์ก่อนเปลี่ยนหน้า
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('jwt');

  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!token) {
      next({ 
        name: 'login', 
        query: { redirect: to.fullPath } 
      }); 
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router