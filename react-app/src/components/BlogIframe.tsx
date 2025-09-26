import React, { useEffect } from 'react';

const BlogIframe: React.FC = () => {
  useEffect(() => {
    // Redirect to the WordPress blog directory
    window.location.href = '/blog/';
  }, []);
  
  return <div>در حال انتقال به بلاگ...</div>;
};

export default BlogIframe;
