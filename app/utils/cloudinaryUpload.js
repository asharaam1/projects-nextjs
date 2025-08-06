const uploadToCloudinary = async (file) => {
  try {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "react-native");
    data.append("cloud_name", "do8y0zgci");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/do8y0zgci/image/upload",
      {
        method: "POST",
        body: data,
      }
    );

    const result = await res.json();
    if (result.secure_url) {
      console.log("Image uploaded:", result.secure_url);
      return result.secure_url;
    } else {
      console.error("Cloudinary error:", result);
      return null;
    }
  } catch (err) {
    console.error("Upload failed:", err);
    return null;
  }
};

export default uploadToCloudinary;