import { Box, Grid } from "@mui/material";
import React from "react";
import ArticleByCategoriesPage from '~/user/components/ArticleByCategoriesPage';
import MostViews from "~/user/components/MostViewsPage";

const UserArticleByCategories = () => {
  return (
    <Box sx={{padding:"40px"}} >
      <Grid sx={{width:"80%"}} container spacing={2}>
        {/* Bên trái: ArticleByCategoriesPage */}
        <Grid item xs={12} md={8}>
          <ArticleByCategoriesPage />
        </Grid>

        {/* Bên phải: MostViews */}
        <Grid item xs={12} md={4}>
          <MostViews />
        </Grid>
      </Grid>
    </Box>
  );
};

export default UserArticleByCategories;
