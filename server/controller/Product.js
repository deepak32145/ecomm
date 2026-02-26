import { Product } from "../models/Product.js";
import TryCatch from "../utills/TryCatch.js";
import { bufferToDataUri } from "../utills/bufferGenerator.js";
import cloudinary from "cloudinary";

export const createProduct = TryCatch(async (req, res) => {
  if (req.user.role != "admin") {
    return res.status(403).json({
      message: "Only admins can create product",
    });
  }
  const { title, about, category, price, stock } = req.body;
  const files = req.files;
  if (!files || files.length == 0) {
    return res.status(400).json({
      message: "no files to upload",
    });
  }
  const imageUploadPromises = files.map(async (file) => {
    const fileBuffer = bufferToDataUri(file);
    const result = await cloudinary.v2.uploader.upload(fileBuffer.content);
    return {
      id: result.public_id,
      url: result.secure_url,
    };
  });
  const uploadImage = await Promise.all(imageUploadPromises);

  const product = await Product.create({
    title,
    about,
    category,
    price,
    stock,
    images: uploadImage,
  });

  res.status(201).json({
    message: "product created",
    product,
  });
});

export const getAllProducts = TryCatch(async (req, res) => {
  const { search, category, page, sortByPrice } = req.query;
  const filter = {};
  if (search) {
    filter.title = {
      $regex: search,
      $options: "i",
    };
  }
  if (category) {
    filter.category = category;
  }

  const limit = 8;
  const skip = (page - 1) * limit;
  let sortOptions = { createdAt: -1 };
  if (sortByPrice) {
    if (sortByPrice == "lowToHigh") {
      sortOptions = { price: 1 };
    } else if (sortByPrice == "highToLow") {
      sortOptions = { price: -1 };
    }
  }
  const products = await Product.find(filter)
    .sort(sortOptions)
    .limit(limit)
    .skip(skip);
  const categories = await Product.distinct("category");
  const newProduct = await Product.find().sort("-createdAt").limit(4);
  const countProduct = await Product.countDocuments();
  const totalPages = Math.ceil(countProduct / limit);

  res.json({ products, categories, totalPages, newProduct });
});

export const getSingleProduct = TryCatch(async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json({ product });
});

export const updateProduct = TryCatch(async (req, res) => {
  if (req.user.role != "admin") {
    return res.status(403).json({
      message: "You are not admin",
    });
  }
  const { title, about, category, price, stock } = req.body;
  const updatedFields = {};
  if (title) updatedFields.title = title;
  if (about) updatedFields.about = about;
  if (category) updatedFields.category = category;
  if (price) updatedFields.price = price;
  if (stock) updatedFields.stock = stock;
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    updatedFields,
    { new: true, runValidators: true },
  );
  if (!updatedProduct) {
    return res.status(404).json({
      message: "product not found",
    });
  }
  res.json({
    message: "product is updated",
    updatedProduct,
  });
});

export const deleteProduct = TryCatch(async (req, res) => {
  if (req.user.role != "admin") {
    return res.status(403).json({ message: "Only admins can delete products" });
  }
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  for (const img of product.images || []) {
    if (img.id) {
      await cloudinary.v2.uploader.destroy(img.id);
    }
  }
  await product.deleteOne();
  res.json({ message: "Product deleted" });
});

export const updateProductImage = TryCatch(async (req, res) => {
  if (req.user.role != "admin") {
    return res.status(403).json({
      message: "please login as an admin",
    });
  }
  const { id } = req.params;
  const files = req.files;
  if (!files || files.length == 0) {
    return res.status(400).json({
      message: "no files to upload",
    });
  }
  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({
      message: "product not found",
    });
  }
  const oldImages = product.images || [];

  for (const img of oldImages) {
    if (img.id) {
      await cloudinary.v2.uploader.destroy(img.id);
    }
  }

  const imageUploadPromises = files.map(async (data) => {
    const fileBuffer = bufferToDataUri(data);
    const result = await cloudinary.v2.uploader.upload(fileBuffer.content);
    return {
      id: result.public_id,
      url: result.secure_url,
    };
  });
  const uploadImage = await Promise.all(imageUploadPromises);
  product.images = uploadImage;
  await product.save();
  res.status(200).json({
    message: "product updated",
    product,
  });
});
