// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Grid, Card, CardContent, Typography, CircularProgress } from "@mui/material";
// import { Link } from "react-router-dom";


// const MostViews = () => {
//   const [articles, setArticles] = useState([]);
//   const [images, setImages] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Hàm gọi API để lấy hình ảnh của bài viết
//   const fetchImages = async (articleId) => {
//     try {
//       const response = await axios.get(
//         `${process.env.REACT_APP_API_BASE_URL}/image/getImagesByArticleId/${articleId}`
//       );
//       return response.data.map((image) => ({
//         ...image,
//         fullImageUrl: `${process.env.REACT_APP_API_BASE_URL}${image.url}`,
//       }));
//     } catch (error) {
//       console.error(`Error fetching images for article ${articleId}:`, error);
//       return [];
//     }
//   };


//   // Fetch top-viewed articles và hình ảnh
//   useEffect(() => {
//     const fetchTopViewedArticles = async () => {
//       setLoading(true);
//       setError(null);

//       try {
//         const response = await axios.get(
//           `${process.env.REACT_APP_API_BASE_URL}/articles/getTopViewed?top=5`
//         );
//         const fetchedArticles = response.data;

//         const articleImages = {};
//         for (let article of fetchedArticles) {
//           const images = await fetchImages(article.id);
//           articleImages[article.id] = images;
//         }

//         setArticles(fetchedArticles);
//         setImages(articleImages);
//       } catch (err) {
//         setError("Lỗi khi tải dữ liệu bài viết.");
//         console.error("Error fetching top viewed articles:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTopViewedArticles();
//   }, []);

//   // Render loading state
//   if (loading) {
//     return (
//       <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
//         <CircularProgress />
//       </div>
//     );
//   }

//   // Render error state
//   if (error) {
//     return (
//       <Typography
//         variant="h6"
//         color="error"
//         sx={{ textAlign: "center", marginTop: "50px" }}
//       >
//         {error}
//       </Typography>
//     );
//   }

//   // Render no articles state
//   if (articles.length === 0) {
//     return (
//       <Typography
//         variant="h6"
//         color="text.secondary"
//         sx={{ textAlign: "center", marginTop: "50px" }}
//       >
//         Không có bài viết nào.
//       </Typography>
//     );
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <Grid container spacing={2}>
//       <Typography sx={{fontSize:'23px',position:'relative',left:'15px'}}><strong>Tin tức hot nhất</strong></Typography>
//         {articles.map((article) => (
//           <Grid item xs={12} key={article.id}>
//             <Card sx={{ display: "flex", flexDirection: "row", padding: "10px", height: "230px", width: "70vh" }}>
//               {/* Article Image */}
//               {images[article.id] && images[article.id][0] && (
//                 <img
//                   src={images[article.id][1]?.fullImageUrl || images[article.id][0].fullImageUrl}
//                   alt={article.title}
//                   style={{
//                     width: "200px",
//                     height: "150px",
//                     marginRight: "10px",
//                     borderRadius: "5px",
//                     objectFit: "cover",
//                   }}
//                 />
//               )}

//               {/* Article Content */}
//               <CardContent sx={{ flex: 1 }}>
//                 {/* Link tiêu đề đến chi tiết bài viết */}
//                 <Typography
//                   variant="h6"
//                   sx={{ fontWeight: "bold", marginBottom: "10px", cursor: "pointer",listStyleType:"none",textDecoration:"none",color:"black" }}
//                   component={Link}
//                   to={`/articles/${article.id}`}
//                   color="primary"
//                   underline="none"
//                 >
//                   {article.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ marginBottom: "5px" }}>
//                   <strong>Lượt xem:</strong> {article.views}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" sx={{ marginBottom: "15px" }}>
//                   <strong>Danh mục:</strong> {article.category || "Không rõ"}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </div>
//   );
// };

// export default MostViews;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Card, CardContent, Typography, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";

const MostViews = () => {
  const [articles, setArticles] = useState([]);
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Hàm gọi API để lấy hình ảnh của bài viết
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
      console.error(`Error fetching images for article ${articleId}:`, error);
      return [];
    }
  };

  // Hàm tăng lượt xem
  const incrementViews = async (articleId) => {
    try {
      await axios.post(
        `${process.env.REACT_APP_API_BASE_URL}/articles/incrementViews/${articleId}`
      );
    } catch (error) {
      console.error("Error incrementing views:", error);
    }
  };

  // Hàm xử lý khi nhấp vào tiêu đề bài viết
  const handleViewClick = async (articleId) => {
    await incrementViews(articleId); // Tăng lượt xem
    navigate(`/articles/${articleId}`); // Điều hướng đến trang chi tiết bài viết
  };

  // Fetch top-viewed articles và hình ảnh
  useEffect(() => {
    const fetchTopViewedArticles = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/articles/getTopViewed?top=7`
        );
        const fetchedArticles = response.data;

        const articleImages = {};
        for (let article of fetchedArticles) {
          const images = await fetchImages(article.id);
          articleImages[article.id] = images;
        }

        setArticles(fetchedArticles);
        setImages(articleImages);
      } catch (err) {
        setError("Lỗi khi tải dữ liệu bài viết.");
        console.error("Error fetching top viewed articles:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopViewedArticles();
  }, []);

  // Render loading state
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
        <CircularProgress />
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <Typography
        variant="h6"
        color="error"
        sx={{ textAlign: "center", marginTop: "50px" }}
      >
        {error}
      </Typography>
    );
  }

  // Render no articles state
  if (articles.length === 0) {
    return (
      <Typography
        variant="h6"
        color="text.secondary"
        sx={{ textAlign: "center", marginTop: "50px" }}
      >
        Không có bài viết nào.
      </Typography>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Grid container spacing={2}>
        <Typography
          sx={{ fontSize: "23px", position: "relative", left: "15px" }}
        >
          <strong>Tin tức hot nhất</strong>
        </Typography>
        {articles.map((article) => (
          <Grid item xs={12} key={article.id}>
            <Card
              sx={{
                display: "flex",
                flexDirection: "row",
                padding: "10px",
                height: "230px",
                width: "70vh",
              }}
            >
              {/* Article Image */}
              {images[article.id] && images[article.id][0] && (
                <img
                  src={images[article.id][1]?.fullImageUrl || images[article.id][0].fullImageUrl}
                  alt={article.title}
                  style={{
                    width: "200px",
                    height: "150px",
                    marginRight: "10px",
                    borderRadius: "5px",
                    objectFit: "cover",
                  }}
                />
              )}

              {/* Article Content */}
              <CardContent sx={{ flex: 1 }}>
                {/* Link tiêu đề đến chi tiết bài viết */}
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    marginBottom: "10px",
                    cursor: "pointer",
                    textDecoration: "none",
                    color: "black",
                    "&:hover": {
                      color: "#1976d2", // Thay đổi màu khi hover
                    },
                  }}
                  onClick={() => handleViewClick(article.id)}
                >
                  {article.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ marginBottom: "5px" }}
                >
                  <strong>Lượt xem:</strong> {article.views}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ marginBottom: "15px" }}
                >
                  <strong>Danh mục:</strong> {article.category || "Không rõ"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default MostViews;
