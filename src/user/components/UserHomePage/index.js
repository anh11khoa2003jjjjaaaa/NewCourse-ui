import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import MostViews from '~/user/components/MostViewsPage';

const UserHomePage = () => {
  const [articles, setArticles] = useState([]);
  const [images, setImages] = useState({});
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch danh sách bài viết
  const fetchArticles = async (pageNumber = 1, pageSize = 10) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/articles/getAll?pageNumber=${pageNumber}&pageSize=${pageSize}`
      );
      setArticles(response.data.articles || []);
    } catch (error) {
      setError('Lỗi khi tải danh sách bài viết');
    }
  };

  // Fetch hình ảnh cho từng bài viết
  const fetchImages = async (articleId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/image/getImagesByArticleId/${articleId}`
      );
      return response.data.map((image) => ({
        ...image,
        fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`,
      }));
    } catch (error) {
      console.error(`Lỗi khi tải hình ảnh cho bài viết ${articleId}:`, error);
      return [];
    }
  };

  const incrementViews = async (articleId) => {
    try {
      await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/articles/incrementViews/${articleId}`
      );
    } catch (error) {
      console.error('Error incrementing views:', error);
    }
  };

  const handleViewClick = async (articleId) => {
    await incrementViews(articleId);
    navigate(`/articles/${articleId}`);
  };

  const loadImages = async () => {
    const articleImages = {};
    for (let article of articles) {
      const articleImagesData = await fetchImages(article.id);
      articleImages[article.id] = articleImagesData;
    }
    setImages(articleImages);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  useEffect(() => {
    if (articles.length > 0) {
      loadImages();
    }
  }, [articles]);

  return (
    <Grid container spacing={3}>
      {/* Cột danh sách bài viết */}
      <Grid item xs={12} md={7} sx={{ padding: '10px' }}>
        <Typography
          variant="h4"
          sx={{ fontSize: '23px', marginBottom: '20px', marginTop: '30px' }}
        >
          <strong>Danh sách bài viết</strong>
        </Typography>
        {error && <Typography color="error">{error}</Typography>}

        <Grid container spacing={4}>
          {articles.map((article) => (
            <Grid item xs={12} sm={6} key={article.id}>
              <Card>
                {images[article.id] && images[article.id].length > 0 ? (
                  <CardMedia
                    component="img"
                    height="150"
                    image={images[article.id][0].fullImageUrl}
                    alt={article.title}
                    sx={{
                      objectFit: 'cover', // Phóng to ảnh để lấp đầy khung
                      objectPosition: 'center', // Đặt vị trí trung tâm
                    }}
                  />
                ) : (
                  <CardMedia
                    component="img"
                    height="150"
                    image="/default-image.jpg"
                    alt="Hình mặc định"
                  />
                )}
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      marginBottom: '10px',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      color: 'black',
                      '&:hover': {
                        color: '#1976d2',
                      },
                    }}
                    onClick={() => handleViewClick(article.id)}
                  >
                    {article.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Grid>

      {/* Cột bài viết nổi bật */}
      <Grid item xs={12} md={4}>
        <Box sx={{ position: 'sticky', left: '20px', top: '27px' }}>
          <MostViews />
        </Box>
      </Grid>
    </Grid>
  );
};

export default UserHomePage;
