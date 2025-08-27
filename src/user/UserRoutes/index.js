import UserLogin from "../pages/UserLogin";
import UserRegister from "~/user/pages/UserRegister";
import UserForgotPassword from "../pages/UserFotgotPassword";
// import UserHomePage from "~/user/components/UserHomePage"
// import CategoriesPage from "../components/ArticleByCategoriesPage";
// import ArticleDetailPage from "../components/ArticleDetailPage";
import UserArticleByCategories from "../pages/UserArticleByCategories";
import UserArticleDetail from "../pages/UserArticleDetail";
import UserHome from "../pages/UserHome";
import UserProfile from "../pages/UserProfile";
import UserBlog from "../pages/UserBlog";
import UserChangePass from "../pages/UserChangePass";
import Error404Page from "../components/Error404Page";
// import EducationPage from "../components/EducationPage";

const UserRoutes = [
    { path: '/home', component: UserHome },
    { path: '/register', component: UserRegister },
    { path: '/login', component: UserLogin },
    { path: '/forgot-password', component: UserForgotPassword },
    { path: '/categories/:id', component: UserArticleByCategories },
    { path: '/articles/:id', component: UserArticleDetail },
    { path: '/profile', component: UserProfile },
    { path: '/blogs', component: UserBlog },
    { path: '/changePass', component: UserChangePass },
    { path: '/blogs/:id', component: UserArticleDetail },
    { path: '/404', component: Error404Page },
  

];

export default UserRoutes;