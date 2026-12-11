import { useEffect } from "react";

function usePageMeta(title, description = "") {
  useEffect(() => {
    document.title = `${title} | SMK Muhammadiyah Delanggu`;

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;
  }, [title, description]);
}

export default usePageMeta;
