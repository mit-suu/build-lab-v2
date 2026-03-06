const ACCESS_KEY = "z7gNJm5yIGlXRKlHcKU76OUdBgfUcy4yrF4MmxhuqK4";

export const fetchImageFromUnsplash = async (keyword) => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&per_page=1`,
      {
        headers: {
          Authorization: `Client-ID ${ACCESS_KEY}`,
        },
      }
    );

    const data = await res.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].urls.regular;
    }

    return null;
  } catch (error) {
    console.error("Error fetching image:", error);
    return null;
  }
};