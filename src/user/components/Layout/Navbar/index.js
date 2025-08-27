import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem, Avatar, IconButton } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import Logo from "~/admin/AdminImg/logo/logoNoBackground.png";
// import { useUser } from "~/user/components/Context/UserContext";
import { ArrowDropDown, ArrowDropUp } from '@mui/icons-material';
import { blue } from '@mui/material/colors';

const useStyles = makeStyles((theme) => ({
    appBar: {
        backgroundColor: theme.palette.primary.main,
        boxShadow: 'none',
    },
    toolbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        textDecoration: 'none',
        fontWeight: 'bold',
    },
    logoImage: {
        width: 140,
        filter: 'brightness(1.2)',
    },
    menuLinks: {
        display: 'flex',
        gap: theme.spacing(3),
    },
    link: {
        textDecoration: 'none',
        color: 'inherit',
        fontWeight: 500,
    },
    activeLink: {
        // textDecoration: 'underline',
        paddingTop:'1px',
        textDecorationColor: '#FFFFFF',
        fontWeight: 'normal',
        color: 'inherit',
        
    },

    userSection: {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(1),
    },
}));

const Navbar = () => {
    const classes = useStyles();
    const location = useLocation();
    const [anchorEl, setAnchorEl] = useState(null);
    const [anchorExtraEl, setAnchorExtraEl] = useState(null);
    const [account, setAccount] = useState(null);
    const [user, setUser] = useState(null);
    const [categories, setCategories] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(5);
    const [hasMore, setHasMore] = useState(true);
    const token = localStorage.getItem('authToken');
    const [role, setRole] = useState(null);
   

    // const { userct: users } = useUser();
    // const { userct, logout } = useUser();
    useEffect(() => {
        // Fetch categories first
        const fetchCategories = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/categories/getAllNoPage`);
                const newCategories = response.data;
                setCategories(newCategories);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };

        // Fetch account and user data based on token
        const fetchUserData = async () => {
            try {
                const decodedToken = jwtDecode(token);
                const userRole = decodedToken["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
                setRole(userRole);
                console.log(userRole);
                const userIdFromToken = decodedToken.UserId;
                // Fetch account data using userId
                const accountResponse = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/accounts/getById/${userIdFromToken}`);
                const accountData = accountResponse.data;
                setAccount(accountData);

                // Fetch user data using userId from account
                const userResponse = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/users/getById/${accountData.userId}`);
                const userData = userResponse.data;
                setUser(userData);
                console.log("userdata",userData);
            } catch (error) {
                console.error("Người dùng chưa đăng nhập:", error);
            }
        };

        fetchCategories();
        fetchUserData();
        const interval = setInterval(fetchUserData, 2000);

        // Xóa interval khi component bị unmount
        return () => clearInterval(interval);
    }, [page, rowsPerPage, token]);



    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        console.log("userid: ",jwtDecode(token).UserId);
        setAnchorEl(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    const handleExtraMenuOpen = (event) => {
        setAnchorExtraEl(event.currentTarget);
    };

    const handleExtraMenuClose = () => {
        setAnchorExtraEl(null);
    };

    const isActive = (path) => location.pathname === path;

    const mainCategories = categories.slice(0, 5);
    const extraCategories = categories.slice(5);

    return (
        <AppBar position="static" className={classes.appBar}>
            <Toolbar className={classes.toolbar}>
                {/* Logo */}
                <Typography variant="h6" className={classes.logo} component={Link} to="/">
                    <div className={classes.logo} style={{ padding: 0 }}>
                        <img src={Logo} alt="Logo" className={classes.logoImage} />
                    </div>
                </Typography>

                {/* Menu Links */}
                <div className={classes.menuLinks}>
                    <Typography
                        component={Link}
                        to="/home"
                        className={`${classes.link} ${isActive('/home') ? classes.activeLink : ''}`}
                        sx={{ fontSize:'18.5px'}}
                    >
                        Trang chủ
                    </Typography>

                    {/* Dynamic Category Links */}
                    {mainCategories.map((category) => (
                        <Typography
                            key={category.id}
                            component={Link}
                            to={`/categories/${category.id}`}
                            className={`${classes.link} ${isActive(`/categories/${category.id}`) ? classes.activeLink : ''}`}
                            sx={{ fontSize: '18.5px' }}
                        >
                            {category.name}
                        </Typography>
                    ))}

                    {extraCategories.length > 0 && (
                        <div>
                            <Typography
                                className={classes.link}
                                onClick={(event) => setAnchorExtraEl(anchorExtraEl ? null : event.currentTarget)}
                                sx={{ fontSize: '18.5px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            >
                                Khác {anchorExtraEl ? <ArrowDropUp /> : <ArrowDropDown />}
                            </Typography>
                            <Menu
                                anchorEl={anchorExtraEl}
                                open={Boolean(anchorExtraEl)}
                                onClose={() => setAnchorExtraEl(null)}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'center',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'center',
                                }}
                                PaperProps={{
                                    style: {
                                        width: '180px',
                                        marginTop: '8px',
                                        borderRadius: '8px',
                                        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                                    },
                                }}
                            >
                                {extraCategories.map((category) => (
                                    <MenuItem
                                        key={category.id}
                                        component={Link}
                                        to={`/categories/${category.id}`}
                                        onClick={() => setAnchorExtraEl(null)}
                                        sx={{
                                            color: '#007BFF',
                                            padding: '10px 16px',
                                            fontSize: '16px',
                                        }}
                                    >
                                        {category.name}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </div>
                    )}

                    <Typography
                        component={Link}
                        to="/blogs"
                        className={`${classes.link} ${isActive('/blogs') ? classes.activeLink : ''}`}
                        sx={{ fontSize:'18.5px'}}
                    >
                        Tin phổ biến
                    </Typography>
                </div>

                {/* User Section */}
                {user ? (
                    <div className={classes.userSection}>
                        <Typography sx={{ fontSize:'18.5px'}}>Xin chào, {user.name}</Typography>
                        <IconButton onClick={handleMenuOpen}>
                            <Avatar src={user.avatar} alt={user.name} />
                        </IconButton>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleMenuClose}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                        >
                            {/* Nếu quyền là Admin, thêm mục Quay về trang Admin */}
                            {role === 'Admin' && (
                                <MenuItem component={Link} to="/admin/dashboard" onClick={handleMenuClose}>
                                    Quay về trang Admin
                                </MenuItem>
                            )}
                            {/* Các mục menu chung */}
                            <MenuItem component={Link} to="/profile" onClick={handleMenuClose}>
                                Thông tin cá nhân
                            </MenuItem>
                            <MenuItem component={Link} to="/changePass" onClick={handleMenuClose}>
                                Đổi mật khẩu
                            </MenuItem>
                            <MenuItem onClick={handleLogout}>
                                Đăng xuất
                            </MenuItem>
                        </Menu>

                    </div>
                ) : (
                    <Button component={Link} to="/login" color="inherit">
                        Đăng nhập
                    </Button>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
