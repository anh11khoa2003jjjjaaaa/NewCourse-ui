import React, { useEffect, useState } from "react";
import { Box, Grid, Typography, Card, CardContent, Avatar } from "@mui/material";
import axios from "axios";
import { Line, Pie } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Article, Person, Category, Visibility } from '@mui/icons-material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DashboardPage = () => {
  const [data, setData] = useState({
    totalArticles: 0,
    totalUsers: 0,
    totalCategories: 0,
    totalViews: 0,
    viewsByCategory: [],
    articlesByCategory: [],
  });

  const COLORS = [
    "#2196F3", "#03A9F4", "#00BCD4", "#009688", "#4CAF50", "#8BC34A", 
    "#3F51B5", "#9C27B0", "#673AB7", "#3D5AFE"
  ];    

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [articlesRes, usersRes, categoriesRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_BASE_URL}/articles/getAllNoPage`),
          axios.get(`${process.env.REACT_APP_API_BASE_URL}/users/getAllNoPage`),
          axios.get(`${process.env.REACT_APP_API_BASE_URL}/categories/getAllNoPage`),
        ]);

        const articles = articlesRes.data || [];
        const users = usersRes.data || [];
        const categories = categoriesRes.data || [];
        const viewsByCategory = calculateViewsByCategory(articles);
        const articlesByCategory = calculateArticlesByCategory(articles);

        setData({
          totalArticles: articles.length,
          totalUsers: users.length,
          totalCategories: categories.length,
          totalViews: articles.reduce((sum, article) => sum + (article.views || 0), 0),
          viewsByCategory,
          articlesByCategory,
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  const calculateViewsByCategory = (articles) => {
    const categoryViews = {};
    articles.forEach((article) => {
      const category = article.category.name || "Khác";
      const views = article.views || 0;

      if (categoryViews[category]) {
        categoryViews[category] += views;
      } else {
        categoryViews[category] = views;
      }
    });

    return Object.entries(categoryViews).map(([category, views]) => ({
      name: category,
      value: views,
    }));
  };

  const calculateArticlesByCategory = (articles) => {
    const categoryCounts = {};
    articles.forEach((article) => {
      const category = article.category.name || "Khác";
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    return Object.entries(categoryCounts).map(([category, count]) => ({
      name: category,
      value: count,
    }));
  };

  const viewsByCategoryChartData = {
    labels: data.viewsByCategory.map(item => item.name),
    datasets: [
      {
        label: "Lượt xem theo thể loại",
        data: data.viewsByCategory.map(item => item.value),
        borderColor: "#1976D2",
        backgroundColor: "rgba(25, 118, 210, 0.2)",
        pointBackgroundColor: "#1976D2",
        pointBorderColor: "#1976D2",
        pointBorderWidth: 2,
        pointRadius: 5,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const articlesByCategoryChartData = {
    labels: data.articlesByCategory.map(item => item.name),
    datasets: [
      {
        label: "Số bài viết theo thể loại",
        data: data.articlesByCategory.map(item => item.value),
        backgroundColor: data.articlesByCategory.map((_, index) => COLORS[index % COLORS.length]),
        borderWidth: 0,
      },
    ],
  };  

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: (tooltipItem) => {
            return tooltipItem.raw + " bài viết";
          },
        },
      },
    },
    layout: {
      padding: 20,
    },
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            bgcolor: "#2196F3", 
            color: "#fff", 
            borderRadius: 3, 
            boxShadow: 3, 
            '&:hover': { 
              boxShadow: 6, 
              transform: 'translateY(-5px)',
            },
            transition: 'all 0.3s ease',
          }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <Avatar sx={{
                bgcolor: "#1976D2", 
                color: "#fff", 
                width: 56, 
                height: 56, 
                marginRight: 2, 
                boxShadow: 3
              }}>
                <Article sx={{ fontSize: 30 }} />
              </Avatar>
              <div>
                <Typography variant="h6">Tổng bài viết</Typography>
                <Typography variant="h4" fontWeight="bold">{data.totalArticles}</Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            bgcolor: "#4CAF50", 
            color: "#fff", 
            borderRadius: 3, 
            boxShadow: 3, 
            '&:hover': { 
              boxShadow: 6, 
              transform: 'translateY(-5px)',
            },
            transition: 'all 0.3s ease',
          }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <Avatar sx={{
                bgcolor: "#388E3C", 
                color: "#fff", 
                width: 56, 
                height: 56, 
                marginRight: 2, 
                boxShadow: 3
              }}>
                <Person sx={{ fontSize: 30 }} />
              </Avatar>
              <div>
                <Typography variant="h6">Tổng người dùng</Typography>
                <Typography variant="h4" fontWeight="bold">{data.totalUsers}</Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            bgcolor: "#FF9800", 
            color: "#fff", 
            borderRadius: 3, 
            boxShadow: 3, 
            '&:hover': { 
              boxShadow: 6, 
              transform: 'translateY(-5px)',
            },
            transition: 'all 0.3s ease',
          }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <Avatar sx={{
                bgcolor: "#F57C00", 
                color: "#fff", 
                width: 56, 
                height: 56, 
                marginRight: 2, 
                boxShadow: 3
              }} >
                <Category sx={{ fontSize: 30 }} />
              </Avatar>
              <div>
                <Typography variant="h6">Tổng thể loại</Typography>
                <Typography variant="h4" fontWeight="bold">{data.totalCategories}</Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            bgcolor: "#F44336", 
            color: "#fff", 
            borderRadius: 3, 
            boxShadow: 3, 
            '&:hover': { 
              boxShadow: 6, 
              transform: 'translateY(-5px)',
            },
            transition: 'all 0.3s ease',
          }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <Avatar sx={{
                bgcolor: "#D32F2F", 
                color: "#fff", 
                width: 56, 
                height: 56, 
                marginRight: 2, 
                boxShadow: 3
              }} >
                <Visibility sx={{ fontSize: 30 }} />
              </Avatar>
              <div>
                <Typography variant="h6">Tổng lượt xem</Typography>
                <Typography variant="h4" fontWeight="bold">{data.totalViews}</Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
            <Typography 
            variant="h6" 
            mb={2} 
            sx={{ 
                fontWeight: 'bold', 
                color: '#1976D2',
                letterSpacing: '0.5px', 
                paddingBottom: '5px',
            }}
            >
            Lượt xem theo thể loại
            </Typography>
            <div style={{ height: "300px" }}>
            <Line data={viewsByCategoryChartData} />
            </div>
        </Grid>
        <Grid item xs={12} md={6}>
            <Typography 
            variant="h6" 
            mb={2} 
            sx={{ 
                fontWeight: 'bold', 
                color: '#1976D2',
                letterSpacing: '0.5px', 
                paddingBottom: '5px',
            }}
            >
            Số bài viết theo thể loại
            </Typography>
            <div style={{ height: "300px" }}>
            <Pie data={articlesByCategoryChartData} options={pieChartOptions} />
            </div>
        </Grid>
        </Grid>
    </Box>
  );
};

export default DashboardPage;