
// import React, { Fragment, useEffect, useState } from "react";
// import { Typography, List, ListItem, ListItemText, Divider, TextField, Button, IconButton } from "@mui/material";
// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import DeleteIcon from "@mui/icons-material/Delete";
// import EditIcon from "@mui/icons-material/Edit";
// import SaveIcon from "@mui/icons-material/Save";
// import { ToastContainer, toast } from "react-toastify";

// const CommentsSection = ({ articleId }) => {
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState("");
//   const [error, setError] = useState(null);
//   const [userNames, setUserNames] = useState({});
//   const [userId, setUserId] = useState(null);
//   const [role, setRole] = useState();

//   const [editCommentId, setEditCommentId] = useState(null);
//   const [editContent, setEditContent] = useState("");

//   // Lấy thông tin người dùng từ token
//   const getUserIdFromToken = () => {
//     const token = localStorage.getItem("authToken");
//     if (token) {
//       const decodedToken = jwtDecode(token);
//       setRole(decodedToken["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]);
//       //setUserId(decodedToken.UserId);
//       axios
//                   .get(`${process.env.REACT_APP_API_BASE_URL}/accounts/getById/${decodedToken.UserId}`)
//                   .then((accountResponse) => {
//                       const accountData = accountResponse.data;
//                       setUserId(accountData.userId); // Lưu userId vào state
//                   })
//                   .catch((err) => {
//                       setError("Cần phải đăng nhập để có thể bình luận!");
//                   });
//     } else {
//       setError("Bạn chưa đăng nhập.");
//     }
//   };

//   // Lấy bình luận
//   const fetchComments = async () => {
//     try {
//       const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/comments/article/${articleId}`);
//       setComments(response.data);
//       const userIds = [...new Set(response.data.map((comment) => comment.userId))];
//       userIds.forEach(fetchUserName);
//     } catch (err) {
//       console.error("Error fetching comments:", err);
//       setError("Không thể tải bình luận.");
     
//     }
//   };

//   // Lấy tên người dùng
//   const fetchUserName = async (userId) => {
//     if (userNames[userId]) return;

//     try {
//       const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/users/getById/${userId}`);
//       setUserNames((prev) => ({ ...prev, [userId]: response.data.name }));
//     } catch {
//       setUserNames((prev) => ({ ...prev, [userId]: "Ẩn danh" }));
//     }
//   };

//   // Gửi bình luận mới
//   const handleCommentSubmit = async (e) => {
//     e.preventDefault();
//     if (!newComment.trim()) return setError("Bình luận không được để trống.");
//     const content = newComment;
//     const createdAt = new Date().toISOString();
//     const formDataToSend = { articleId, userId, content, createdAt };

//     try {
//       const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/comments/create`, formDataToSend);
//       setComments([response.data, ...comments]);
//       setNewComment("");
//       fetchComments();
//     } catch (err) {
//       console.error("Error submitting comment:", err.response || err);
//       toast.warning("Không thể gửi bình luận khi chưa đăng nhập!")
      
//     }
//   };

//   // Xóa bình luận
//   const handleDeleteComment = async (commentId) => {
//     try {
//       await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/comments/${commentId}`);
//       toast.success("Bình luận đã được xóa!");
//       setComments((prevComments) => prevComments.filter((comment) => comment.id !== commentId));
//     } catch (err) {
//       console.error("Error deleting comment:", err);
//       toast.error("Không thể xóa bình luận.");
//     }
//   };

//   // Chỉnh sửa bình luận
// const handleEditComment = (commentId, currentContent) => {
//   setEditCommentId(commentId); 
//   setEditContent(currentContent); 
// };


// const handleSaveEditComment = async () => {
//   // Kiểm tra giá trị trước khi cập nhật
//   if (!editCommentId || !editContent.trim()) {
//     toast.error("Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.");
//     return;
//   }

//   if (!articleId || !userId) {
//     toast.error("Thông tin bài viết hoặc người dùng không chính xác.");
//     return;
//   }

//   try {
//     // Gửi yêu cầu cập nhật
//     await axios.put(`${process.env.REACT_APP_API_BASE_URL}/comments/${editCommentId}`, {
//       articleId, // Mã bài viết cần kiểm tra
//       userId,    // ID người dùng hiện tại
//       content: editContent,
//       createdAt:new Date().toISOString() // Nội dung bình luận đã chỉnh sửa
//     });

//     // Hiển thị thông báo thành công
//     toast.success("Bình luận đã được chỉnh sửa!");

//     // Cập nhật giao diện
//     setComments((prevComments) =>
//       prevComments.map((comment) =>
//         comment.id === editCommentId ? { ...comment, content: editContent } : comment
//       )
//     );

//     // Reset trạng thái chỉnh sửa
//     setEditCommentId(null);
//     setEditContent("");
//   } catch (err) {
//     console.error("Error updating comment:", err);
//     toast.error("Không thể chỉnh sửa bình luận. Vui lòng thử lại.");
//   }
// };


//   useEffect(() => {
//     getUserIdFromToken();
//     fetchComments();
//   }, [articleId]);

//   return (
//     <div>
//       <Typography variant="h6" style={{ fontWeight: "bold" }}>
//         Bình luận
//       </Typography>
//       {error && <Typography color="error">{error}</Typography>}
//       <List>
//         {comments.map((comment) => (
//           <div key={comment.id}>
//             <ListItem
//               secondaryAction={
//                 <Fragment>
//                   {(comment.userId === userId && (
//                     <Fragment>
//                       <IconButton
//                         edge="end"
//                         aria-label="edit"
//                         onClick={() => handleEditComment(comment.id, comment.content)}
//                       >
//                         <EditIcon />
//                       </IconButton>
//                       <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteComment(comment.id)}>
//                         <DeleteIcon />
//                       </IconButton>
//                     </Fragment>
//                   )) ||
//                     (role === "Admin" && (
//                       <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteComment(comment.id)}>
//                         <DeleteIcon />
//                       </IconButton>
//                     ))}
//                 </Fragment>
//               }
//             >
//               <ListItemText
//                 primary={<strong>{userNames[comment.userId] || "Đang tải..."}</strong>}
//                 secondary={
//                   editCommentId === comment.id ? (
//                     <Fragment>
//                       <TextField
//                         fullWidth
//                         value={editContent}
//                         onChange={(e) => setEditContent(e.target.value)}
//                         multiline
//                         rows={2}
//                         variant="outlined"
//                       />
//                       <Button onClick={handleSaveEditComment} startIcon={<SaveIcon />} color="primary">
//                         Lưu
//                       </Button>
//                     </Fragment>
//                   ) : (
//                     <Typography variant="body2">{comment.content}</Typography>
//                   )
//                 }
//               />
//             </ListItem>
//             <Divider />
//           </div>
//         ))}
//       </List>
//       <form onSubmit={handleCommentSubmit} style={{ marginTop: "20px" }}>
//         <TextField
//           fullWidth
//           variant="outlined"
//           label="Viết bình luận"
//           value={newComment}
//           onChange={(e) => setNewComment(e.target.value)}
//           multiline
//           rows={4}
//           style={{ marginBottom: "20px" }}
//         />
//         <Button type="submit" variant="contained" color="primary">
//           Gửi bình luận
//         </Button>
//       </form>
//       <ToastContainer />
//     </div>
//   );
// };

// export default CommentsSection;
import React, { Fragment, useEffect, useState } from "react";
import { Typography, List, ListItem, ListItemText, Divider, TextField, Button, IconButton } from "@mui/material";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import { ToastContainer, toast } from "react-toastify";

const CommentsSection = ({ articleId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState(null);
  const [userNames, setUserNames] = useState({});
  const [userId, setUserId] = useState(null);
  const [role, setRole] = useState();
  const [editCommentId, setEditCommentId] = useState(null);
  const [editContent, setEditContent] = useState("");

  // Lấy thông tin người dùng từ token
  const getUserIdFromToken = () => {
    const token = localStorage.getItem("authToken");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setRole(decodedToken["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]);
        axios
          .get(`${process.env.REACT_APP_API_BASE_URL}/accounts/getById/${decodedToken.UserId}`)
          .then((accountResponse) => {
            const accountData = accountResponse.data;
            setUserId(accountData.userId); // Lưu userId vào state
          })
          .catch(() => {
            setError("Cần phải đăng nhập để có thể bình luận!");
          });
      } catch {
        setError("Token không hợp lệ. Vui lòng đăng nhập lại.");
      }
    } else {
      setError("Bạn chưa đăng nhập! Hãy đăng nhập để có thể bình luận!");
    }
  };

  // Lấy bình luận
  const fetchComments = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/comments/article/${articleId}`);
      setComments(response.data);
      const userIds = [...new Set(response.data.map((comment) => comment.userId))];
      userIds.forEach(fetchUserName);
    } catch (err) {
      console.error("Error fetching comments:", err);
      setError("Không thể tải bình luận.");
    }
  };

  // Lấy tên người dùng
  const fetchUserName = async (userId) => {
    if (userNames[userId]) return;

    try {
      const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/users/getById/${userId}`);
      setUserNames((prev) => ({ ...prev, [userId]: response.data.name }));
    } catch {
      setUserNames((prev) => ({ ...prev, [userId]: "Ẩn danh" }));
    }
  };

  // Gửi bình luận mới
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return setError("Bình luận không được để trống.");
    const content = newComment;
    const createdAt = new Date().toISOString();
    const formDataToSend = { articleId, userId, content, createdAt };

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/comments/create`, formDataToSend);
      setComments([response.data, ...comments]);
      setNewComment("");
      fetchComments();
    } catch (err) {
      console.error("Error submitting comment:", err.response || err);
      toast.warning("Không thể gửi bình luận khi chưa đăng nhập!");
    }
  };

  // Xóa bình luận
  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/comments/${commentId}`);
      toast.success("Bình luận đã được xóa!");
      setComments((prevComments) => prevComments.filter((comment) => comment.id !== commentId));
    } catch (err) {
      console.error("Error deleting comment:", err);
      toast.error("Không thể xóa bình luận.");
    }
  };

  // Chỉnh sửa bình luận
  const handleEditComment = (commentId, currentContent) => {
    setEditCommentId(commentId);
    setEditContent(currentContent);
  };

  const handleSaveEditComment = async () => {
    if (!editCommentId || !editContent.trim()) {
      toast.error("Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.");
      return;
    }

    try {
      await axios.put(`${process.env.REACT_APP_API_BASE_URL}/comments/${editCommentId}`, {
        articleId,
        userId,
        content: editContent,
        createdAt: new Date().toISOString(),
      });

      toast.success("Bình luận đã được chỉnh sửa!");
      setComments((prevComments) =>
        prevComments.map((comment) =>
          comment.id === editCommentId ? { ...comment, content: editContent } : comment
        )
      );
      setEditCommentId(null);
      setEditContent("");
    } catch (err) {
      console.error("Error updating comment:", err);
      toast.error("Không thể chỉnh sửa bình luận. Vui lòng thử lại.");
    }
  };

  useEffect(() => {
    getUserIdFromToken();
    fetchComments();
  }, [articleId]);

  return (
    <div>
      <Typography variant="h6" style={{ fontWeight: "bold" }}>
        Bình luận
      </Typography>
      {error && <Typography color="error">{error}</Typography>}
      <List>
        {comments.map((comment) => (
          <div key={comment.id}>
            <ListItem
              secondaryAction={
                <Fragment>
                  {(comment.userId === userId && (
                    <Fragment>
                      <IconButton
                        edge="end"
                        aria-label="edit"
                        onClick={() => handleEditComment(comment.id, comment.content)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteComment(comment.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Fragment>
                  )) ||
                    (role === "Admin" && (
                      <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteComment(comment.id)}>
                        <DeleteIcon />
                      </IconButton>
                    ))}
                </Fragment>
              }
            >
              <ListItemText
                primary={<strong>{userNames[comment.userId] || "Đang tải..."}</strong>}
                secondary={
                  editCommentId === comment.id ? (
                    <Fragment>
                      <TextField
                        fullWidth
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        multiline
                        rows={2}
                        variant="outlined"
                      />
                      <Button onClick={handleSaveEditComment} startIcon={<SaveIcon />} color="primary">
                        Lưu
                      </Button>
                    </Fragment>
                  ) : (
                    <Typography variant="body2">{comment.content}</Typography>
                  )
                }
              />
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
      <form onSubmit={handleCommentSubmit} style={{ marginTop: "20px" }}>
        <TextField
          fullWidth
          variant="outlined"
          label="Viết bình luận"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          multiline
          rows={4}
          style={{ marginBottom: "20px" }}
          disabled={!userId}
        />
        <Button type="submit" variant="contained" color="primary" disabled={!userId}>
          Gửi bình luận
        </Button>
      </form>
      <ToastContainer />
    </div>
  );
};

export default CommentsSection;
