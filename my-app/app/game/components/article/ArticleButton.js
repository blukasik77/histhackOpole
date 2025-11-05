"use client";

import "./article.css"

{/* <ArticleButton
article={}
onSelect={setSelectedArticle}
/> */}

export default function ArticleButton({ article, onSelect }) {
  return (
    <div
      onClick={() => onSelect(article)}
      className="articleButton"

      onMouseEnter={(e) => (e.currentTarget.style.background = "#252525")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "#111")}
    >
      <h3 style={{ margin: 0, }}>{article.title}</h3>
    </div>
  );
}
