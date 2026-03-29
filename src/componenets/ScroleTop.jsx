import React, { useState, useEffect } from "react";

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // تابع حركة scroll
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) { // ملي الصفحة كتكون متحركة بزاف
        setIsVisible(true); // يظهر الزر
      } else {
        setIsVisible(false); // يختفي الزر
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    // نحي listener ملي المكون يتحيد
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // function باش ترجع الصفحة للأعلى
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // حركة سلسة
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",    // يبقى ثابت فزاوية الصفحة
            bottom: "50px",       // بعيد شوية من الأسفل
            right: "50px",        // بعيد شوية من اليمين
            padding: "10px 10px",
            fontSize: "20px",
            borderRadius: "50%",  // شكل دائري
            border: "none",
            backgroundColor: "#0f0ff3",
            color: "#fff",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          <i class="fa-solid fa-arrow-up"></i>
        </button>
      )}
    </>
  );
}

export default ScrollToTop;