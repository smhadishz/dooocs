import React, { useEffect } from 'react';

const Blog = () => {
  useEffect(() => {
    // Redirect to the WordPress blog on port 8080
    window.location.href = 'http://localhost:8080/';
  }, []);
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-lg text-muted-foreground">در حال انتقال به بلاگ...</p>
      </div>
    </div>
  );
};

export default Blog;