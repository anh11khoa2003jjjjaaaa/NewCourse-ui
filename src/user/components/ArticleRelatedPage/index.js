import React, { useEffect, useState } from "react";
import { Grid, Typography, Box, Card, CardContent, CardMedia } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ArticleRelatedPage = ({ articleId }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Hàm fetch ảnh cho bài viết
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
      console.error(`Lỗi khi tải ảnh cho bài viết ${articleId}:`, error);
      return [];
    }
  };

  // Fetch bài viết liên quan
  const fetchRelatedArticles = async () => {
    try {
      setLoading(true);
      setError(null);

      // Lấy thông tin bài viết để tìm categoryId
      const articleResponse = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/articles/getById/${articleId}`
      );
      const categoryId = articleResponse.data.categoryId;

      // Lấy danh sách bài viết theo categoryId
      const response = await axios.get(
        `${process.env.REACT_APP_API_BASE_URL}/articles/getArticleByCategoryID/${categoryId}`
      );
      const fetchedArticles = response.data || [];

      // Lấy ảnh cho từng bài viết
      const articlesWithImages = await Promise.all(
        fetchedArticles.map(async (article) => {
          const images = await fetchImages(article.id);
          return { ...article, images };
        })
      );

      setArticles(articlesWithImages);
      setLoading(false);
    } catch (err) {
      console.error("Lỗi khi tải bài viết liên quan:", err);
      setError("Không thể tải bài viết liên quan.");
      setLoading(false);
    }
  };

  // Tăng lượt xem
  const incrementViews = async (articleId) => {
    try {
      await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/articles/incrementViews/${articleId}`
      );
    } catch (error) {
      console.error("Error incrementing views:", error);
    }
  };

  // Xử lý click vào bài viết
  const handleViewClick = async (articleId) => {
    await incrementViews(articleId);
    navigate(`/articles/${articleId}`);
  };

  // Fetch dữ liệu khi component mount hoặc articleId thay đổi
  useEffect(() => {
    if (articleId) {
      fetchRelatedArticles();
    }
  }, [articleId]);

  return (
    <Box sx={{ padding: "20px" }}>
      <Typography variant="h4" sx={{ marginBottom: "20px" }}>
        Bài viết liên quan
      </Typography>

      {loading ? (
        <Typography>Đang tải...</Typography>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : articles.length > 0 ? (
        <Grid container spacing={3}>
          {articles.map((article) => (
            <Grid item xs={12} sm={6} md={4} key={article.id}>
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  boxShadow: 3,
                }}
              >
                {/* Hình ảnh bài viết */}
                {article.images && article.images.length > 0 ? (
                  <CardMedia
                    component="img"
                    height="140"
                    image={article.images[0].fullImageUrl}
                    alt={article.title}
                    sx={{
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                ) : (
                  <CardMedia
                    component="img"
                    height="140"
                    image="/default-image.jpg"
                    alt="Hình mặc định"
                  />
                )}
                {/* Nội dung bài viết */}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      cursor: "pointer",
                      textDecoration: "none",
                      "&:hover": { color: "#1976d2" },
                    }}
                    onClick={() => handleViewClick(article.id)}
                  >
                    {article.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                    {article.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography>Không có bài viết liên quan nào.</Typography>
      )}
    </Box>
  );
};

export default ArticleRelatedPage;
