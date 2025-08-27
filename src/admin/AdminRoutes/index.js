import AdminArticles from '~/admin/pages/AdminArticles';
import AdminUsers from '~/admin/pages/AdminUsers';
import AdminCategory from '~/admin/pages/AdminCategory';
import AdminAccounts from '~/admin/pages/AdminAccounts';
import AdminDashboard from '~/admin/pages/AdminDashboard';

const AdminRoutes = [
    { path: '/admin/articles', component: AdminArticles },
    { path: '/admin/users', component: AdminUsers },
    { path: '/admin/category', component: AdminCategory },
    { path: '/admin/accounts', component: AdminAccounts },
    { path: '/admin/dashboard', component: AdminDashboard },
];

export default AdminRoutes;