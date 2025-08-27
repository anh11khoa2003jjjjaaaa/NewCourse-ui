
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Grid, Card, CardContent, Typography, Button, CircularProgress } from '@mui/material';
import { Link, useParams, useNavigate  } from 'react-router-dom';

const ArticleByCategoriesPage = () => {
  const [articles, setArticles] = useState([]); // Lưu danh sách bài viết
  const [loading, setLoading] = useState(true); // Trạng thái loading
  const [error, setError] = useState(null); // Trạng thái lỗi
  const [images, setImages] = useState({}); // Lưu hình ảnh theo bài viết
  const { id } = useParams(); // Lấy categoryId từ URL
  const navigate = useNavigate();
  // Hàm gọi API để lấy hình ảnh của bài viết
  const fetchImages = async (articleId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/image/getImagesByArticleId/${articleId}`
      );
      return response.data;
    } catch (error) {
      setError('Error fetching images');
      return [];
    }
  };


  const incrementViews = async (articleId) => {
    try {
      await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/articles/incrementViews/${articleId}`
      );
      console.log(articleId);
    } catch (error) {
      console.error('Error incrementing views:', error);
    }
  };
  const handleViewClick = async (articleId) => {
    // Gọi API để tăng lượt xem
    console.log(articles.id);
    await incrementViews(articleId);

    // Điều hướng đến trang chi tiết bài viết
    navigate(`/articles/${articleId}`);
  };
  // Hàm fetchArticles sẽ được gọi mỗi khi categoryId thay đổi
  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/articles/getArticleByCategoryID/${id}`
        );
        const fetchedArticles = response.data;
        if (!fetchedArticles || fetchedArticles.length === 0) {
          navigate("/404"); // Chuyển hướng đến trang 404 nếu không tìm thấy bài viết
          return;
        }
  
        // Fetch images for each article
        const articleImages = {};
        for (let article of fetchedArticles) {
          const articleImagesData = await fetchImages(article.id); // Lấy hình ảnh của bài viết
          articleImages[article.id] = articleImagesData.map((image) => ({
            ...image,
            fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`, // Sử dụng biến môi trường để tạo URL hoàn chỉnh
          })); // Lưu hình ảnh với URL hoàn chỉnh
        }

        setArticles(fetchedArticles);
        setImages(articleImages); // Cập nhật state chứa hình ảnh
        setLoading(false);
      } catch (error) {
        if (error.response && error.response.status === 404||error.response.status === 400) {
          navigate("/404"); // Chuyển hướng đến trang 404 nếu API trả về lỗi 404
        } else {
          setError("Error fetching articles");
        }
        setLoading(false);
      }
    };

    fetchArticles(); // Gọi hàm khi component render
  }, [id]); // Chạy lại khi categoryId thay đổi

  // Hàm render nội dung ngắn (khoảng 100 từ)
  const getExcerpt = (content) => {
    const words = content.split(' ');
    return words.slice(0, 100).join(' ') + (words.length > 100 ? '...' : ''); // Trả về khoảng 100 từ
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return <div style={{ textAlign: 'center', color: 'red' }}>{error}</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <Grid container spacing={4} direction="column" alignItems="center">
      <Typography sx={{fontSize:'23px',position:'relative',top:'20px',left:'-32%'}}><strong>Tin tức hấp dẫn</strong></Typography>
        {articles.length === 0 ? (
          <Typography
            variant="h6"
            color="text.secondary"
            style={{ width: '100%', textAlign: 'center', fontSize: '1.5rem' }}
          >
            Không có bài viết nào trong danh mục này.
          </Typography>
         
        ) : (
          
          articles.map((article) => (

            <Grid item key={article.id} style={{ width: '100%', maxWidth: '800px' }}>
                
              <Card
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  padding: '20px',
                  alignItems: 'center',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                }}
              >
                {/* Phần hình ảnh */}
                {images[article.id] && images[article.id][0] && (
                  <img
                    src={images[article.id][0].fullImageUrl}
                    alt="Article"
                    style={{
                      width: '40%',
                      height: '42vh',
                      borderRadius: '10px',
                      marginRight: '20px',
                      marginTop:'-43px'
                    }}
                  />
                )}

                {/* Phần tiêu đề và nội dung */}
                <CardContent sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      fontSize: '1.5rem',
                      marginBottom: '10px',
                    }}
                  >
                    {article.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ marginBottom: '20px' }}
                  >
                    {getExcerpt(article.content)}
                  </Typography>

                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleViewClick(article.id)} // Gọi hàm tăng lượt xem và chuyển hướng
                  >
                    Xem thêm
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </div>
  );
};

export default ArticleByCategoriesPage;
