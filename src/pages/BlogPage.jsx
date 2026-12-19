import React from 'react';
import PageWrapper from '../components/common/PageWrapper';
import BlogSection from '../components/sections/BlogSection';

export default function BlogPage() {
  return (
    <PageWrapper>
      <div className="pt-28">
        <BlogSection />
      </div>
    </PageWrapper>
  );
}
